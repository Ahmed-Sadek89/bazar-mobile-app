import { Pressable, View } from 'react-native'
import { Text as BazarText } from "@/components/ui/text";
import { usePathname, useRouter } from 'expo-router';
import { Bell, ChevronLeft, Search } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface IProtectedHeader {
    showSearchLeft?: boolean,
    showBackLeft?: boolean,
    showNotficationRight?: boolean,
    showSearchRight?: boolean,
    centerTitle: string,
    secondTitle?: string,
    subTitle?: string,
}

const ProtectedHeader = ({
    showSearchLeft = false,
    showBackLeft = false,
    showNotficationRight = false,
    showSearchRight = false,
    centerTitle,
    secondTitle = "",
    subTitle = ""
}: IProtectedHeader) => {
    const router = useRouter();
    const pathname = usePathname()
    const insets = useSafeAreaInsets()
    const notificationCount = 5

    return (
        <View
            style={{ paddingTop: insets.top + 20 }}
            className='bg-white border-b px-6 border-b-gray-100 gap-y-6 pb-5'>
            <View className='items-center justify-between w-full flex-row'>
                {
                    showBackLeft &&
                    <Pressable onPress={() => router.back()}>
                        <ChevronLeft />
                    </Pressable>
                }
                {
                    showSearchLeft &&
                    <Pressable onPress={() => pathname !== "/search-screen" && router.push("/(protected-groups)/search-screen")}>
                        <Search />
                    </Pressable>
                }
                <BazarText className='heading-h3 text-gray-900'>{centerTitle}</BazarText>
                {
                    showNotficationRight &&
                    <Pressable
                        onPress={() => router.push("/(protected-groups)/notfication")}
                        className='relative'
                    >
                        <Bell />
                        {notificationCount > 0 && (
                            <View className="absolute -top-2 -right-1 size-5 rounded-full bg-rose-500 items-center justify-center px-1">
                                <BazarText className="text-white body-12-Regular font-bold">
                                    {notificationCount > 99 ? "99+" : notificationCount}
                                </BazarText>
                            </View>
                        )}
                    </Pressable>
                }
                {
                    showSearchRight &&
                    <Pressable
                        onPress={() => pathname !== "/search-screen" && router.push("/(protected-groups)/search-screen")}
                    >
                        <Search />
                    </Pressable>

                }
            </View>
            {
                secondTitle && subTitle &&
                <View className='gap-y-1'>
                    <BazarText className='body-16-Regular text-gray-500'>{subTitle}</BazarText>
                    <BazarText className='heading-h4 text-primary-500'>{secondTitle}</BazarText>
                </View>
            }
        </View>
    )
}

export default ProtectedHeader