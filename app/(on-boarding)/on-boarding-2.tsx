
import Screen2 from "@/assets/images/on-boarding-screens/screen2.png";
import OnBoardingLayout from '@/components/layout/onboarding';


const OnBoarding2 = () => {
    return (
        <OnBoardingLayout
            imageSrc={Screen2}
            skipHref="/(on-boarding)/on-boarding-3"
            title="Your Bookish Soulmate Awaits"
            description='Let us be your guide to the perfect read. Discover books tailored to your tastes for a truly rewarding experience.'
            activeLinkHref="/(on-boarding)/on-boarding-3"
            activeLinkText="Get Started"
        />
    )
}

export default OnBoarding2