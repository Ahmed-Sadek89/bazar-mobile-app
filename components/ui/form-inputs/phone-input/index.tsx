import { Pressable, Text, View } from 'react-native'
import { useState } from 'react'
import {
    Control,
    Controller,
    FieldPathByValue,
    FieldPathValue,
    FieldValues,
    UseFormSetValue,
    UseFormTrigger,
} from 'react-hook-form'
import { CountryPickerDialog, getCountryFlag } from './country-picker-dialog'
import BaseInput from '../base-input'
import { Input } from '../../input'
import { Label } from '../../label'
import ErrorText from '../error-text'

type PhoneInputProps<TFormValues extends FieldValues> = {
    control: Control<TFormValues>
    setValue: UseFormSetValue<TFormValues>
    trigger: UseFormTrigger<TFormValues>
    phoneName: FieldPathByValue<TFormValues, string>
    countryName: FieldPathByValue<TFormValues, string>,
    editable?: boolean
}

const PhoneInput = <TFormValues extends FieldValues>({
    control,
    setValue,
    trigger,
    phoneName,
    editable = true,
    countryName,
}: PhoneInputProps<TFormValues>) => {
    const [showPicker, setShowPicker] = useState(false)
    const [flag, setFlag] = useState(getCountryFlag('EG'))
    const [dialCode, setDialCode] = useState('+20')

    return (

        <View className='gap-1.5'>
            <Controller
                control={control}
                name={phoneName}
                render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                    <>
                        <Label htmlFor={phoneName} className='body-14-Medium text-gray-900'>Phone number</Label>
                        <View
                            className={`flex-row items-center rounded-lg  bg-gray-50 px-3 ${error ? 'border-red-500' : 'border-gray-50'}`}
                        >
                            <Pressable
                                onPress={() => setShowPicker(true)}
                                disabled={!editable}
                                className="flex-row items-center gap-x-2 pr-3 mr-3 border-r border-gray-200"
                            >
                                <Text className="text-xl">{flag}</Text>
                                <Text className="body-16-Regular text-gray-900">{dialCode}</Text>
                            </Pressable>

                            <View className="flex-1">
                                <Input
                                    id={phoneName}
                                    editable={editable}
                                    value={value}
                                    onChangeText={(text) => onChange(text.replace(/[^\d\s]/g, ''))}
                                    onBlur={onBlur}
                                    keyboardType="phone-pad"
                                    placeholder="Phone number"
                                    autoComplete="tel"
                                />
                            </View>
                        </View>

                        {error && <ErrorText error={error.message} />}
                    </>
                )}
            />

            <CountryPickerDialog
                open={showPicker}
                onOpenChange={setShowPicker}
                onSelect={(country) => {
                    setFlag(country.flag)
                    setDialCode(country.dial_code)
                    setValue(countryName, country.code as FieldPathValue<TFormValues, typeof countryName>)
                    trigger(phoneName)
                }}
            />
        </View>
    )
}

export default PhoneInput
