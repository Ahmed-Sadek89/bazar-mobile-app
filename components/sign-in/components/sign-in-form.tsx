import { View, Text } from 'react-native'
import { Button } from '@/components/ui/button'
import PasswordInput from '@/components/ui/form-inputs/password-input/password-input'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { useRouter } from 'expo-router'
import { Text as BazarText } from '@/components/ui/text'

const SigninForm = () => {
    const router = useRouter()
    const onSubmit = () => {
        console.log('submit')
    }

    return (
        <View className="gap-6">
            <BaseInput
                id='email'
                keyboardType='email-address'
                label='Email'
                placeholder='Your email'
            />
            <PasswordInput />
            <Button
                variant="link"
                size="sm"
                className="justify-start"
                onPress={() => router.push('/forget-password')}
            >
                <Text>Forget Password?</Text>
            </Button>
            <Button className="w-full rounded-full" size="lg" onPress={onSubmit}>
                <BazarText>Login </BazarText>
            </Button>
        </View>
    )
}

export default SigninForm