import { Pressable, Text, View } from 'react-native'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react-native'
import BazarView from '../layout/BazarView'
import { Button } from '../ui/button'
import { Text as BazarText } from '@/components/ui/text'
import PhoneInput from '../ui/form-inputs/phone-input'
import { PhoneFormValues, phoneSchema } from '@/schema/phone-form'

interface IPhoneForm {
    title: string,
    description: string,
    valueTarget?: string,
    returnMethon: () => void
    onSubmit: ({ phone, country }: {
        phone: string;
        country: string;
    }) => Promise<void>
}

const PhoneForm = ({
    title,
    description,
    valueTarget = "",
    returnMethon,
    onSubmit
}: IPhoneForm) => {
    const {
        control,
        handleSubmit,
        setValue,
        trigger,
        formState: { isSubmitting },
    } = useForm<PhoneFormValues>({
        resolver: zodResolver(phoneSchema),
        defaultValues: { phone: '', country: 'EG' },
    })

    return (
        <BazarView additionalContentStyle={{ height: '100%' }}>
            <View className="w-full mt-10">
                <Pressable onPress={returnMethon}>
                    <ArrowLeft size={30} />
                </Pressable>
            </View>

            <View className="flex-1 justify-center items-center">
                <View className="items-center justify-center">
                    <Text className="heading-h3 mb-2 text-gray-900">{title}</Text>
                    <Text className="text-gray-500 body-16-Regular text-center">
                        {description}
                    </Text>
                    {
                        valueTarget &&
                        <Text className="text-gray-900 body-16-Regular text-center">
                            {valueTarget}
                        </Text>
                    }
                </View>

                <View className="gap-y-10 w-full mt-5">
                    <View className="w-full gap-y-2">
                        <PhoneInput
                            control={control}
                            setValue={setValue}
                            trigger={trigger}
                            phoneName="phone"
                            editable={!isSubmitting}
                            countryName="country"
                        />
                    </View>

                    <Button
                        className="w-full rounded-full"
                        size="lg"
                        disabled={isSubmitting}
                        onPress={handleSubmit(onSubmit)}
                    >
                        <BazarText>
                            {isSubmitting ? 'Loading...' : 'Continue'}
                        </BazarText>
                    </Button>
                </View>
            </View>
        </BazarView>
    )
}

export default PhoneForm
