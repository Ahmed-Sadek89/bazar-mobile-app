import { cn } from "@/lib/utils";
import { LayoutChangeEvent, ScrollView, StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IBazarView {
    className?: string;
    children: React.ReactNode;
    onLayout?: (event: LayoutChangeEvent) => void;
    extraTopPadding?: number;
    additionalContentStyle?: StyleProp<ViewStyle>
}

const BazarView = ({
    additionalContentStyle = {},
    onLayout,
    children,
    extraTopPadding = 22,
}: IBazarView) => {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            contentContainerStyle={{
                paddingTop: insets.top + extraTopPadding,
                paddingBottom: insets.bottom,
                ...additionalContentStyle
            }}
            style={{ flex: 1 }}
            onLayout={onLayout}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            className={cn('px-6 flex-1  bg-white')}
        >
            {children}
        </ScrollView>
    );
};

export default BazarView