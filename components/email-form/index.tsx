import { Pressable, Text, View } from 'react-native'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react-native'
import BazarView from '../layout/BazarView'
import { Button } from '../ui/button'
import { Text as BazarText } from '@/components/ui/text'
import BaseInput from '../ui/form-inputs/base-input'
import { EmailSchema, EmailValues } from '@/schema/email'
import ErrorText from '../ui/form-inputs/error-text'

interface IEmailForm {
    title: string,
    description: string,
    returnMethon: () => void
    onSubmit: ({ email }: {
        email: string;
    }) => Promise<void>
}

const EmailForm = ({
    title,
    description,
    returnMethon,
    onSubmit
}: IEmailForm) => {
    const {
        control,
        handleSubmit,
        formState: { isSubmitting, errors },
    } = useForm<EmailValues>({
        resolver: zodResolver(EmailSchema),
        defaultValues: { email: '' },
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

                </View>

                <View className="gap-y-10 w-full mt-5">
                    <View className="w-full gap-y-2">
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onBlur, onChange, value } }) => (
                                <View className="gap-1.5">
                                    <BaseInput
                                        id="email"
                                        keyboardType="email-address"
                                        label="Email"
                                        placeholder="Your email"
                                        autoCapitalize="none"
                                        autoComplete="email"
                                        onBlur={onBlur}
                                        editable={!isSubmitting}
                                        onChangeText={onChange}
                                        value={value}
                                    />
                                    {errors.email && <ErrorText error={errors.email.message} />}
                                </View>
                            )}
                        />
                    </View>

                    <Button
                        className="w-full rounded-full"
                        size="lg"
                        disabled={isSubmitting}
                        onPress={handleSubmit(onSubmit)}
                    >
                        <BazarText>{isSubmitting ? "Loading..." : "Continue"}</BazarText>
                    </Button>
                </View>
            </View>
        </BazarView>
    )
}

export default EmailForm
