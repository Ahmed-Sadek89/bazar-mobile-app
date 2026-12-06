import { View } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { useRouter } from 'expo-router'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SignInSchema, SignInValues } from '@/schema/signin'
import ErrorText from '@/components/ui/form-inputs/error-text'
import useAuthContext from '@/hook/use-auth-context'
import useToastShow from '@/hook/use-toast-show'


const SigninForm = () => {
    const router = useRouter()
    const toast = useToastShow()
    const { handleSignIn } = useAuthContext()
    const {
        control, handleSubmit, formState: { errors, isSubmitting }
    } = useForm<SignInValues>({
        resolver: zodResolver(SignInSchema),
        defaultValues: { email: '', password: '' },
    })

    const onSubmit = async (values: SignInValues) => {
        try {
            const user = await handleSignIn(values);

            if (!user) {
                throw new Error("Unable to retrieve user information");
            }
            console.log({ email: user.emailVerification, phone: user.phoneVerification })
            if (!user.emailVerification) {
                toast("Please verify your email", "normal");
                router.replace("/(auth)/verify-email");
                return;
            }

            if (!user.phoneVerification) {
                toast("Please verify your phone", "normal");
                router.replace("/(auth)/verify-phone");
                return;
            }

            toast("Welcome back!", "success");
            router.replace("/(home)/homepage");

        } catch (error) {
            toast(
                error instanceof Error ? error.message : "Sign in failed",
                "danger"
            );
        }
    };
    return (
        <View className="gap-6 w-full">
            <Controller
                control={control}
                name="email"
                render={({ field: { onBlur, onChange, value } }) => (
                    <View className="gap-1.5">
                        <BaseInput
                            editable={!isSubmitting}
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
                            editable={!isSubmitting}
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
                disabled={isSubmitting}
            >
                <BazarText>Forget Password?</BazarText>
            </Button>
            <Button
                disabled={isSubmitting}
                className="w-full rounded-full" size="lg" onPress={handleSubmit(onSubmit)}>
                <BazarText>{isSubmitting ? "Loading..." : "Login"} </BazarText>
            </Button>
        </View>
    )
}

export default SigninForm
