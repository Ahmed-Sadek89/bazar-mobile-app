import { View, KeyboardTypeOptions, TextInputProps } from 'react-native'
import { Input } from '../../input'
import { Label } from '../../label'
import { LucideIcon } from 'lucide-react-native'

interface IBaseInput extends Pick<TextInputProps, 'value' | 'onBlur' | 'onChangeText' | 'autoCapitalize' | 'autoComplete'> {
    label?: string
    id: string
    placeholder: string
    keyboardType: KeyboardTypeOptions
    editable?: boolean
    Icon?: LucideIcon | null
}

const BaseInput = ({
    label = "",
    id,
    placeholder,
    keyboardType,
    editable = true,
    Icon = null,
    ...inputProps
}: IBaseInput) => {
    return (
        <View className="gap-1.5">
            <Label htmlFor={id} className="body-14-Medium text-gray-900">
                {label}
            </Label>

            <View className="relative justify-center">
                <Input
                    id={id}
                    placeholder={placeholder}
                    keyboardType={keyboardType}
                    editable={editable}
                    className={Icon ? 'pl-11' : ''}
                    {...inputProps}
                />

                {Icon && (
                    <View className="absolute left-3">
                        <Icon size={20} color="#9CA3AF" />
                    </View>
                )}
            </View>
        </View>
    )
}

export default BaseInput