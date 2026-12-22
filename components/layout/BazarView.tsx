import { cn } from "@/lib/utils";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IBazarView {
    className?: string;
    children: React.ReactNode;
    safe?: boolean
}

const BazarView = ({
    children,
    safe = true
}: IBazarView) => {
    const insets = useSafeAreaInsets();

    if (!safe) {
        return (
            <View
                style={{
                    paddingTop: insets.top,
                    paddingBottom: insets.bottom,
                }}
                className={cn('px-6 flex-1  bg-white')}
            >
                {children}
            </View>
        )
    }

    return (
        <View
            className={cn('px-6 flex-1 pt-5  bg-white')}
        >
            {children}
        </View>
    );
};

export default BazarView