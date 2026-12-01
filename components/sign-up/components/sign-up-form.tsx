import { View } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { Text as BazarText } from '@/components/ui/text'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import ErrorText from '@/components/ui/form-inputs/error-text'
import { SignUpSchema, SignUpValues } from '@/schema/signup'
import { useRoute, useRouter } from 'expo-router'


const SignUpForm = () => {
    const router = useRouter()
    const { control, handleSubmit, formState: { errors } } = useForm<SignUpValues>({
        mode: "onBlur",
        resolver: zodResolver(SignUpSchema),
        defaultValues: { name: "", email: '', password: '' },
    })

    const password = useWatch({
        control,
        name: 'password',
    });

    const onSubmit = (values: SignUpValues) => {
        console.log('submit', values)
        router.push("/verify-email")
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
                            showPasswordRequirements
                            password={password}
                        />
                    </View>
                )}
            />
            <Button className="w-full rounded-full" size="lg" onPress={handleSubmit(onSubmit)}>
                <BazarText>Register </BazarText>
            </Button>
        </View>
    )
}

export default SignUpForm
