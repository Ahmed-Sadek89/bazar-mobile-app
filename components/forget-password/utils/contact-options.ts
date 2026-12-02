import { Mail, Phone } from "lucide-react-native";

export const CONTACT_METHODS = [
    {
        icon: Mail,
        value: 'email' as const,
        title: 'Email address',
        description: 'Receive a reset link by email',
    },
    {
        icon: Phone,
        value: 'phone' as const,
        title: 'Phone number',
        description: 'Receive a reset code by SMS',
    },
]; 