import { ReactNode, useCallback, useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';

type AppBottomSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  snapPoints?: Array<number | string>;
};

/** A controlled, reusable @gorhom bottom-sheet modal. */
const AppBottomSheet = ({
  open,
  onOpenChange,
  children,
  snapPoints: providedSnapPoints,
}: AppBottomSheetProps) => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => providedSnapPoints ?? ['75%'], [providedSnapPoints]);

  useEffect(() => {
    if (open) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [open]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    []
  );

  return (
    <BottomSheetModal
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onDismiss={() => onOpenChange(false)}>
      <View className="flex-1">{children}</View>
    </BottomSheetModal>
  );
};

export default AppBottomSheet;
