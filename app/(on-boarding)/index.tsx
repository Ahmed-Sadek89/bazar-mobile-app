import Screen1 from "@/assets/images/on-boarding-screens/screen1.png";
import OnBoardingLayout from "@/components/layout/onboarding";

const Index = () => {
  return (
    <OnBoardingLayout
      imageSrc={Screen1}
      skipHref="/(on-boarding)/on-boarding-2"
      title="Now reading books will be easier"
      description=" Discover new worlds, join a vibrant reading community. Start your reading adventure effortlessly with us."
      activeLinkHref="/(on-boarding)/on-boarding-2"
      activeLinkText="Continue"
    />
  )
}

export default Index
