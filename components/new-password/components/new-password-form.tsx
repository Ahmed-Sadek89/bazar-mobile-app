import { View } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import ErrorText from '@/components/ui/form-inputs/error-text'
import { newPasswordSchema, NewPasswordValues } from '@/schema/new-password'
import useAuthContext from '@/hook/use-auth-context'
import useToastShow from '@/hook/use-toast-show'

const NewPasswordForm = () => {
    const router = useRouter()
    const { changePassword } = useAuthContext();
    const toast = useToastShow()
    const { email, userId, secret } = useLocalSearchParams<{
        email: string
        userId: string
        secret: string
    }>();

    const {
        control, handleSubmit, formState: { errors, isSubmitting }
    } = useForm<NewPasswordValues>({
        resolver: zodResolver(newPasswordSchema),
        defaultValues: { password: '', confirmPassword: '' },
    })

    const onSubmit = async ({ password }: NewPasswordValues) => {
        try {
            await changePassword({
                password,
                secret,
                userId
            })

            router.push({
                pathname: "/(auth)/forget-password/verified",
                params: {
                    email,
                    userId,
                    secret
                },
            })
            toast(`Your password has been changed successfully for ${email}.`, "success")
        } catch (error) {
            // const errorPayload = error instanceof Error ? error.message : 'Failed to resend verification email recovery'
            toast(
                "Failed to change password. The OTP may be invalid or expired, or the email may not be registered.",
                "danger"
            )
            console.log(error)
        }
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
                            editable={!isSubmitting}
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
                            label='Confirm password'
                            placeholder='Confirm your password'
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                            editable={!isSubmitting}
                        />
                        {errors.confirmPassword && <ErrorText error={errors.confirmPassword.message} />}
                    </View>
                )}
            />
            <Button
                className="w-full rounded-full"
                size="lg"
                onPress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
            >
                <BazarText>{isSubmitting ? "Loading..." : "Confirm"}</BazarText>
            </Button>
        </View>
    )
}

export default NewPasswordForm
