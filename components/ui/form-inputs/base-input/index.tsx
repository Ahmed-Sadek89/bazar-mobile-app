import { View, KeyboardTypeOptions, TextInputProps } from 'react-native'
import React from 'react'
import { Input } from '../../input'
import { Label } from '../../label'

interface IBaseInput extends Pick<TextInputProps, 'value' | 'onBlur' | 'onChangeText' | 'autoCapitalize' | 'autoComplete'> {
    label: string,
    id: string,
    placeholder: string,
    keyboardType: KeyboardTypeOptions,
    editable?: boolean,

}
const BaseInput = ({
    label,
    id,
    placeholder,
    keyboardType,
    editable = true,
    ...inputProps
}: IBaseInput) => {
    return (
        <View className="gap-1.5">
            <Label htmlFor={id} className='body-14-Medium text-gray-900'>{label}</Label>
            <Input
                id={id}
                placeholder={placeholder}
                keyboardType={keyboardType}
                editable={editable}
                {...inputProps}
            />
        </View>
    )
}

export default BaseInput
