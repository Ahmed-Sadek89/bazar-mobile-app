
import { useState } from 'react';
import { View, Pressable, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text as BazarText } from '@/components/ui/text'
import { Label } from '../../label';
import { Input } from '../../input';
import { PasswordRequirements } from './password-requirements';
import { Button } from '../../button';
import { useRouter } from 'expo-router';

type PasswordInputProps = {
    id?: string,
    label?: string,
    placeholder?: string,
    password?: string,
    showPasswordRequirements?: boolean
    showForgetPasswordLink?: boolean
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
    showForgetPasswordLink=false,
    editable = true,
    ...inputProps
}: PasswordInputProps) => {
    const router = useRouter()
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <View className="gap-1.5">
            <View className='flex-row justify-between items-center w-full'>
                <Label htmlFor={id} className='body-14-Medium text-gray-900'>{label}</Label>
                {
                    showForgetPasswordLink &&
                    <Button
                        size="sm"
                        className="justify-start bg-transparent"
                        onPress={() => router.push('/forget-password/email-recieving')}
                        disabled={!editable}
                    >
                        <BazarText className='body-16-SemiBold text-primary-500'>Forget Password?</BazarText>
                    </Button>
                }

            </View>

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
