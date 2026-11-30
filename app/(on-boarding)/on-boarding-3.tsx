
import Screen3 from "@/assets/images/on-boarding-screens/screen3.png";
import OnBoardingLayout from "@/components/layout/onboarding";

const OnBoarding3 = () => {
    return (
        <OnBoardingLayout
            imageSrc={Screen3}
            skipHref="/(auth)/signin"
            title="Your Bookish Soulmate Awaits"
            description='Let us be your guide to the perfect read. Discover books tailored to your tastes for a truly rewarding experience.'
            activeLinkHref="/(auth)/signin"
            activeLinkText="Get Started"
        />
    )
}

export default OnBoarding3