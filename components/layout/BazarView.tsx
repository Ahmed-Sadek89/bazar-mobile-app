import { cn } from "@/lib/utils";
import { LayoutChangeEvent, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IBazarView {
    className?: string;
    children: React.ReactNode;
    onLayout?: (event: LayoutChangeEvent) => void;
    extraTopPadding?: number;
}

const BazarView = ({
    className = '',
    onLayout,
    children,
    extraTopPadding = 22,
}: IBazarView) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            style={{
                paddingTop: insets.top + extraTopPadding,
                paddingBottom: insets.bottom,
            }}
            className={cn('px-6 flex-1 bg-white', className)}
            onLayout={onLayout}
        >
            {children}
        </View>
    );
};

export default BazarView