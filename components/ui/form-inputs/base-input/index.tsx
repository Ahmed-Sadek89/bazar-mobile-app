import { View, Text, KeyboardTypeOptions } from 'react-native'
import React from 'react'
import { Input } from '../../input'
import { Label } from '../../label'

interface IBaseInput {
    label: string,
    id: string,
    placeholder: string,
    keyboardType: KeyboardTypeOptions,
}
const BaseInput = ({
    label,
    id,
    placeholder,
    keyboardType,
}: IBaseInput) => {
    return (
        <View className="gap-1.5">
            <Label htmlFor={id} className='body-14-Medium text-gray-900'>{label}</Label>
            <Input
                id={id}
                placeholder={placeholder}
                keyboardType={keyboardType}
            />
        </View>
    )
}

export default BaseInput