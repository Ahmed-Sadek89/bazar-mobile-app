import { View, Text } from 'react-native';
import { Check, X } from 'lucide-react-native';

interface PasswordRequirementsProps {
    password: string;
    showPasswordRequirements?: boolean;
};

export function PasswordRequirements({
    password,
    showPasswordRequirements = false,
}: PasswordRequirementsProps) {
    if (!showPasswordRequirements) return null;

    const requirements = [
        {
            label: 'Minimum 8 characters',
            valid: password.length >= 8,
        },
        {
            label: 'At least 1 number (0-9)',
            valid: /[0-9]/.test(password),
        },
        {
            label: 'At least 1 lowercase or uppercase letter',
            valid: /[a-zA-Z]/.test(password),
        },
    ];

    return (
        <View className="gap-2">
            {requirements.map((requirement) => (
                <View
                    key={requirement.label}
                    className="flex-row items-center gap-2"
                >
                    {requirement.valid ? (
                        <Check size={16} color="#7D64C3" />
                    ) : (
                        <X size={16} color='#EF5A56' />
                    )}

                    <Text
                        className={`text-md  text-gray-500`}
                    >
                        {requirement.label}
                    </Text>
                </View>
            ))}
        </View>
    );
}