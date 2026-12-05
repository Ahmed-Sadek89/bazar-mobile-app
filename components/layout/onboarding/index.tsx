import BazarView from "@/components/layout/BazarView";
import { Button } from "@/components/ui/button";
import { Text as BazarText } from "@/components/ui/text";
import { useRouter } from "expo-router";
import { Image, ImageSourcePropType, Text, View } from "react-native";

interface IOnBoardingLayout {
    skipHref: string,
    imageSrc: ImageSourcePropType | undefined,
    title: string,
    description: string,
    activeLinkHref: string,
    activeLinkText: string,
}

const OnBoardingLayout = ({
    skipHref,
    imageSrc,
    title,
    description,
    activeLinkHref,
    activeLinkText
}: IOnBoardingLayout) => {
    const router = useRouter();

    return (
        <BazarView additionalContentStyle={{ height: "100%" }}>
            <View className=" items-start">
                <Button
                    onPress={() => router.push(skipHref as any)}
                    variant="link"
                    size="md"
                >
                    <BazarText>Skip</BazarText>
                </Button>
            </View>
            <View className="flex-1 items-center justify-center">
                <Image
                    source={imageSrc}
                    className="w-full h-[320px]"
                    resizeMode="contain"
                />
                <View className="flex flex-col gap-y-3 my-5">
                    <Text className="text-center heading-h3 text-gray-900">
                        {title}
                    </Text>
                    <Text className="text-center text-gray-500 body-16-Regular">
                        {description}
                    </Text>
                </View>
                <View className="w-full gap-y-3">
                    <Button
                        onPress={() => router.push(activeLinkHref as any)}
                        size="lg"
                        className="rounded-xl"
                    >
                        <BazarText>{activeLinkText}</BazarText>
                    </Button>

                    <Button
                        onPress={() => router.push("/(auth)/signin")}
                        variant="secondary"
                        size="lg"
                        className="rounded-xl"
                    >
                        <BazarText>Sign in</BazarText>
                    </Button>
                </View>
            </View>
        </BazarView>
    )
}

export default OnBoardingLayout
