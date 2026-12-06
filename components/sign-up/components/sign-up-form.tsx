import { View } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import ErrorText from '@/components/ui/form-inputs/error-text'
import { SignUpSchema, SignUpValues } from '@/schema/signup'
import { useRouter } from 'expo-router'
import useAuthContext from '@/hook/use-auth-context'
import useToastShow from '@/hook/use-toast-show'
import PhoneInput from '@/components/ui/form-inputs/phone-input'
import parsePhoneNumberFromString, { CountryCode } from 'libphonenumber-js'


const SignUpForm = () => {
    const { handleSignUp } = useAuthContext()
    const toast = useToastShow()
    const router = useRouter()
    const {
        control,
        setValue,
        trigger,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<SignUpValues>({
        mode: "onBlur",
        resolver: zodResolver(SignUpSchema),
        defaultValues: { name: "", email: '', phone: '', country: 'EG', password: '', confirmPassword: "" },
    })

    const password = useWatch({
        control,
        name: 'password',
    });

    const onSubmit = async ({ name, email, phone, country, password }: SignUpValues) => {
        try {
            const phoneWithContryCode =
                parsePhoneNumberFromString(phone, country as CountryCode)!
                    .number

            await handleSignUp({
                name,
                email,
                password,
                phone: phoneWithContryCode
            })
            toast("We sent a verification code to your email", "success")
            router.push("/verify-email")
        } catch (error) {
            const errorPayload = error instanceof Error ? error.message : 'Sign in failed'
            toast(errorPayload, "danger")
        }
    }

    return (
        <View className="gap-6">
            <Controller
                control={control}
                name="name"
                render={({ field: { onBlur, onChange, value } }) => (
                    <View className="gap-1.5">
                        <BaseInput
                            id="name"
                            keyboardType="default"
                            label="Name"
                            placeholder="Your name"
                            editable={!isSubmitting}
                            autoCapitalize="none"
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                        {errors.name && <ErrorText error={errors.name.message} />}
                    </View>
                )}
            />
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
                            editable={!isSubmitting}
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
            <PhoneInput
                control={control}
                setValue={setValue}
                trigger={trigger}
                phoneName="phone"
                editable={!isSubmitting}
                countryName="country"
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
                            editable={!isSubmitting}
                            value={value}
                            showPasswordRequirements
                            password={password}
                        />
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
                            id='confirmPassword'
                            placeholder="confirm your password"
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
                <BazarText>{isSubmitting ? "Loading..." : "Register"} </BazarText>
            </Button>
        </View>
    )
}

export default SignUpForm
