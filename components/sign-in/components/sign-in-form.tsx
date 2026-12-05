import { View, Text } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { useRouter } from 'expo-router'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SignInSchema, SignInValues } from '@/schema/signin'
import ErrorText from '@/components/ui/form-inputs/error-text'


const SigninForm = () => {
    const router = useRouter()
    const { control, handleSubmit, formState: { errors } } = useForm<SignInValues>({
        resolver: zodResolver(SignInSchema),
        defaultValues: { email: '', password: '' },
    })

    const onSubmit = (values: SignInValues) => {
        console.log('submit', values)
        router.push("/verified")
    }

    return (
        <View className="gap-6 w-full">
            <Controller
                control={control}
                name="email"
                render={({ field: { onBlur, onChange, value } }) => (
                    <View className="gap-1.5">
                        <BaseInput
                            id="email"
                            keyboardType="email-address"
                            label="Email"
                            placeholder="Your email"
                            autoCapitalize="none"
                            autoComplete="email"
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                        {errors.email && <ErrorText error={errors.email.message} />}
                    </View>
                )}
            />
            <Controller
                control={control}
                name="password"
                render={({ field: { onBlur, onChange, value } }) => (
                    <View className="gap-1.5">
                        <PasswordInput
                            autoComplete="password"
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                        {errors.password && <ErrorText error={errors.password.message} />}
                    </View>
                )}
            />
            <Button
                variant="link"
                size="sm"
                className="justify-start"
                onPress={() => router.push('/forget-password')}
            >
                <BazarText>Forget Password?</BazarText>
            </Button>
            <Button className="w-full rounded-full" size="lg" onPress={handleSubmit(onSubmit)}>
                <BazarText>Login </BazarText>
            </Button>
        </View>
    )
}

export default SigninForm
