import { useRouter } from 'expo-router'
import VerifiedScreen from '@/components/verified-screen'

const NewPassword = () => {
    const router = useRouter()
    return (
        <VerifiedScreen
            title='Password Changed!'
            description='Password changed successfully, you can login again with a new password'
            routeAction={() => router.push("/(auth)/signin")}
        />
    )
}

export default NewPassword