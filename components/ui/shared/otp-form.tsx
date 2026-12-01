import { View, Text, Pressable } from 'react-native'
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';
import { OTPFormValues, CELL_COUNT, OTPSchema } from '@/schema/otp';
import { cn } from '@/lib/utils';
import { Button } from '../button';
import { Text as BazarText } from '@/components/ui/text'

interface IOPPFORM {
    onSubmit: ({ otp }: {
        otp: string;
    }) => Promise<void>,
    otpResend: () => void
}

const OTPForm = ({ onSubmit, otpResend }: IOPPFORM) => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<OTPFormValues>({
        mode: "onBlur",
        resolver: zodResolver(OTPSchema),
        defaultValues: { otp: '' },
    });
    const otpValue = useWatch({
        control,
        name: "otp"
    })
    return (
        <View className='gap-y-10 w-full mt-5'>
            <View className='w-full gap-y-5'>
                <Controller
                    control={control}
                    name="otp"
                    render={({ field: { value, onChange, onBlur } }) => (
                        <CodeField
                            value={value}
                            onBlur={onBlur}
                            onChangeText={(text) => {
                                const digits = text.replace(/\D/g, '');
                                onChange(digits);
                                if (digits.length === CELL_COUNT) handleSubmit(onSubmit)(); // auto-submit
                            }}
                            cellCount={CELL_COUNT}
                            keyboardType="number-pad"
                            textContentType="oneTimeCode"
                            rootStyle={{ gap: 8 }}
                            renderCell={({ index, symbol, isFocused }) => (
                                <View
                                    key={index}
                                    className={cn(
                                        "flex-1 size-[52px] items-center bg-gray-50 justify-center rounded-lg border",
                                        isFocused ? 'border-primary-500 ' : 'border-gray-50 '
                                    )}
                                >
                                    <Text className="heading-h3 text-gray-900">
                                        {symbol || (isFocused ? <Cursor /> : null)}
                                    </Text>
                                </View>
                            )}
                        />
                    )}
                />
                <View className="justify-center items-center flex-row">
                    <Text className='body-16-Medium text-gray-500'>
                        If you didn’t receive a code? {' '}
                    </Text>
                    <Pressable
                        onPress={otpResend}>
                        <Text className='body-16-Medium text-primary-500 underline'>
                            Resend
                        </Text>
                    </Pressable>
                </View>
            </View>

            <Button
                className="w-full rounded-full" size="lg"
                disabled={otpValue.length < CELL_COUNT}
                onPress={handleSubmit(onSubmit)}>
                <BazarText>Continue </BazarText>
            </Button>
        </View>
    )
}

export default OTPForm