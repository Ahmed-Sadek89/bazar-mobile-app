import { Pressable, View } from 'react-native'
import { Text as BazarText } from "@/components/ui/text";
import { Href, useRouter } from 'expo-router';

const SectionHeader = ({ title, href }: { title: string, href: Href }) => {
    const router = useRouter()
    return (
        <View className='items-center justify-between w-full flex-row'>
            <BazarText className='heading-h5 text-gray-900'>{title}</BazarText>
            <Pressable
                onPress={() => router.push({
                    pathname: href as any,
                    params: {
                        category_id: "",
                        page: 1
                    }
                })}
            >
                <BazarText className='body-14-Bold text-primary-500'>See all</BazarText>
            </Pressable>
        </View>
    )
}

export default SectionHeader