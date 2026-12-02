import { Pressable, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react-native';
import { Text as BazarText } from '@/components/ui/text';
import BazarView from '@/components/layout/BazarView';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Controller } from 'react-hook-form';
import { CONTACT_METHODS } from './utils/contact-options';
import { forgetPasswordformSchema, ForgetPasswordFormValues } from '@/schema/forget-password';

const resetPasswordRoutes = {
    email: '/(auth)/forget-password/email',
    phone: '/(auth)/forget-password/phone',
} as const;

const ForgetPasswordWrapper = () => {
    const router = useRouter();
    const { control, handleSubmit } = useForm<ForgetPasswordFormValues>({
        resolver: zodResolver(forgetPasswordformSchema),
        defaultValues: { contactMethod: 'phone' },
    });

    const onSubmit = ({ contactMethod }: ForgetPasswordFormValues) => {
        // Use contactMethod to request the matching password-reset flow.
        console.log({ contactMethod });
        router.push(resetPasswordRoutes[contactMethod] as any);

    };

    return (
        <BazarView additionalContentStyle={{ height: '100%' }}>
            <View className="mt-10 w-full">
                <Pressable onPress={() => router.push('/(auth)/signin')}>
                    <ArrowLeft size={30} />
                </Pressable>
            </View>

            <View className="flex-1 items-center justify-center">
                <View className="items-start">
                    <Text className="mb-2 text-gray-900 heading-h3">Forgot Password</Text>
                    <Text className="text-gray-500 body-16-Regular">
                        Select which contact details should we use to reset your password
                    </Text>
                </View>

                <View className="mt-5 w-full gap-y-10">
                    <Controller
                        control={control}
                        name="contactMethod"
                        render={({ field: { value, onChange } }) => (
                            <View className="flex-row gap-x-3">
                                {CONTACT_METHODS.map((method) => {
                                    const selected = value === method.value;
                                    const Icon = method.icon;
                                    return (
                                        <Pressable
                                            key={method.value}
                                            onPress={() => onChange(method.value)}
                                            accessibilityRole="radio"
                                            accessibilityState={{ selected }}
                                            className={`flex-1 flex-col items-center rounded-xl border px-4 py-6 gap-y-5 
                                                ${selected ? 'border-primary-500 bg-primary-50' : 'border-gray-200 bg-white'
                                                }`}>
                                            <View className='  bg-primary-500 rounded-full size-[44px] items-center justify-center '>
                                                <Icon color={"#fff"} />
                                            </View>
                                            <View className="  gap-y-1  ">
                                                <Text className="text-gray-900 body-16-Medium">{method.title}</Text>
                                                <Text className="text-gray-500 body-14-Regular ">{method.description}</Text>
                                            </View>

                                        </Pressable>
                                    );
                                })}
                            </View>
                        )}
                    />

                    <Button className="w-full rounded-full" size="lg" onPress={handleSubmit(onSubmit)}>
                        <BazarText>Continue</BazarText>
                    </Button>
                </View>
            </View>
        </BazarView>
    );
};

export default ForgetPasswordWrapper;
