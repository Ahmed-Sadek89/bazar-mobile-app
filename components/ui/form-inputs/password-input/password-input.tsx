
import { useState } from 'react';
import { View, Pressable, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Label } from '../../label';
import { Input } from '../../input';

type PasswordInputProps = Pick<TextInputProps, 'value' | 'onBlur' | 'onChangeText' | 'autoComplete'>;

const PasswordInput = ({ ...inputProps }: PasswordInputProps) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <View className="gap-1.5">
            <Label htmlFor="password" className='body-14-Medium text-gray-900'>Password</Label>

            <View className="relative justify-center">
                <Input
                    id="password"
                    secureTextEntry={!isPasswordVisible}
                    returnKeyType="send"
                    className="pr-12"
                    placeholder="Your password"
                    {...inputProps}
                />

                <Pressable
                    onPress={() => setIsPasswordVisible((prev) => !prev)}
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
        </View>
    );
};

export default PasswordInput;
