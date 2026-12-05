
import { useState } from 'react';
import { View, Pressable, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Label } from '../../label';
import { Input } from '../../input';
import { PasswordRequirements } from './password-requirements';

type PasswordInputProps = {
    id?: string,
    label?: string,
    placeholder?: string,
    password?: string,
    showPasswordRequirements?: boolean
    editable?: boolean
}
    &
    Pick<TextInputProps, 'value' | 'onBlur' | 'onChangeText' | 'autoComplete'>;

const PasswordInput = ({
    id = "password",
    label = "Password",
    placeholder = "Your password",
    password = "",
    showPasswordRequirements = false,
    editable = true,
    ...inputProps
}: PasswordInputProps) => {

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <View className="gap-1.5">
            <Label htmlFor={id} className='body-14-Medium text-gray-900'>{label}</Label>

            <View className="relative justify-center">
                <Input
                    id={id}
                    secureTextEntry={!isPasswordVisible}
                    returnKeyType="send"
                    className="pr-12"
                    editable={editable}
                    placeholder={placeholder}
                    {...inputProps}
                />

                <Pressable
                    onPress={() => setIsPasswordVisible((prev) => !prev)}
                    disabled={!editable}
                    className="absolute right-4 items-center justify-center"
                    hitSlop={10}
                >
                    <Ionicons
                        name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                        size={22}
                        color="#9CA3AF"
                    />
                </Pressable>
            </View>
            <PasswordRequirements password={password} showPasswordRequirements={showPasswordRequirements} />

        </View>
    );
};

export default PasswordInput;
