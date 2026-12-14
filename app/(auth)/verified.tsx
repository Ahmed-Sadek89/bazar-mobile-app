import { useRouter } from 'expo-router'
import VerifiedScreen from '@/components/verified-screen';

const Verified = () => {
    const router = useRouter()
    return (
        <VerifiedScreen
            title='Congratulation!'
            description='your account is complete, please enjoy the best menu from us.'
            routeAction={() => router.push("/(protected-groups)/home-screen")}
        />
    )
}

export default Verified