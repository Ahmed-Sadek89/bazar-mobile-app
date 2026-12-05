
import { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';
import { OTPFormValues, CELL_COUNT, OTPSchema } from '@/schema/otp';
import { cn } from '@/lib/utils';
import { Button } from '../button';
import { Text as BazarText } from '@/components/ui/text';

interface IOPPFORM {
    onSubmit: ({ otp }: OTPFormValues) => Promise<void>;
    otpResend: () => Promise<void>;
}

const COUNTDOWN_DURATION = 60;

const OTPForm = ({ onSubmit, otpResend }: IOPPFORM) => {
    const [remainingTime, setRemainingTime] = useState(COUNTDOWN_DURATION);
    const [isResending, setIsResending] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<OTPFormValues>({
        mode: 'onBlur',
        resolver: zodResolver(OTPSchema),
        defaultValues: { otp: '' },
    });

    const otpValue = useWatch({
        control,
        name: 'otp',
    });

    // Countdown timer
    useEffect(() => {
        if (remainingTime <= 0) return;

        const timer = setInterval(() => {
            setRemainingTime((prev) => Math.max(prev - 1, 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [remainingTime]);

    // Format seconds to MM:SS
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    const handleResend = async () => {
        if (remainingTime > 0 || isResending) return;

        try {
            setIsResending(true);

            await otpResend();

            // Restart countdown after successful resend
            setRemainingTime(COUNTDOWN_DURATION);
        } finally {
            setIsResending(false);
        }
    };

    return (
        <View className="gap-y-10 w-full mt-5">
            <View className="w-full gap-y-5">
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

                                if (digits.length === CELL_COUNT) {
                                    handleSubmit(onSubmit)();
                                }
                            }}
                            cellCount={CELL_COUNT}
                            keyboardType="number-pad"
                            textContentType="oneTimeCode"
                            rootStyle={{ gap: 8 }}
                            editable={!isSubmitting}
                            renderCell={({ index, symbol, isFocused }) => (
                                <View
                                    key={index}
                                    className={cn(
                                        'flex-1 size-[52px] items-center bg-gray-50 justify-center rounded-lg border',
                                        isFocused
                                            ? 'border-primary-500'
                                            : 'border-gray-50'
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
                    <Text className="body-16-Medium text-gray-500">
                        Didn't receive a code?{' '}
                    </Text>

                    <Pressable
                        onPress={handleResend}
                        disabled={remainingTime > 0 || isResending}
                    >
                        <Text
                            className={cn(
                                'body-16-Medium underline',
                                remainingTime > 0 || isResending
                                    ? 'text-gray-400'
                                    : 'text-primary-500'
                            )}
                        >
                            {isResending
                                ? 'Sending code...'
                                : remainingTime > 0
                                    ? `Resend code (${formatTime(remainingTime)})`
                                    : 'Resend code'}
                        </Text>
                    </Pressable>
                </View>
            </View>

            <Button
                className="w-full rounded-full"
                size="lg"
                disabled={otpValue.length < CELL_COUNT || isSubmitting}
                onPress={handleSubmit(onSubmit)}
            >
                <BazarText>
                    {isSubmitting ? 'Loading...' : 'Continue'}
                </BazarText>
            </Button>
        </View>
    );
};

export default OTPForm;
