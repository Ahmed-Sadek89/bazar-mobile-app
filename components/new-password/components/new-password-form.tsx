import { View } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import { useRouter } from 'expo-router'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import ErrorText from '@/components/ui/form-inputs/error-text'
import { newPasswordSchema, NewPasswordValues } from '@/schema/new-password'

const NewPasswordForm = () => {
    const router = useRouter()
    const { control, handleSubmit, formState: { errors } } = useForm<NewPasswordValues>({
        resolver: zodResolver(newPasswordSchema),
        defaultValues: { password: '', confirmPassword: '' },
    })

    const onSubmit = (values: NewPasswordValues) => {
        console.log('submit', values)
        router.push("/(auth)/forget-password/verified")
    }

    return (
        <View className="gap-6">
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
            <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onBlur, onChange, value } }) => (
                    <View className="gap-1.5">
                        <PasswordInput
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                        {errors.confirmPassword && <ErrorText error={errors.confirmPassword.message} />}
                    </View>
                )}
            />
            <Button className="w-full rounded-full" size="lg" onPress={handleSubmit(onSubmit)}>
                <BazarText>Confirm</BazarText>
            </Button>
        </View>
    )
}

export default NewPasswordForm
