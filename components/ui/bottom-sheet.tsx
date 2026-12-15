
import { ReactNode, useCallback, useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet'

interface BazarBottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  footer?: ReactNode
  snapPoints?: Array<number | string>
}

const BazarBottomSheet = ({
  open,
  onOpenChange,
  children,
  footer,
  snapPoints: providedSnapPoints
}: BazarBottomSheetProps) => {
  const sheetRef = useRef<BottomSheetModal>(null)

  const snapPoints = useMemo(
    () => providedSnapPoints ?? ['75%'],
    [providedSnapPoints]
  )

  useEffect(() => {
    if (open) {
      sheetRef.current?.present()
    } else {
      sheetRef.current?.dismiss()
    }
  }, [open])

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
  )

  return (
    <BottomSheetModal
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onDismiss={() => onOpenChange(false)}
    >
      <View className="flex-1 bg-white">
        <BottomSheetScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 24
          }}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </BottomSheetScrollView>

        {footer}
      </View>
    </BottomSheetModal>
  )
}

export default BazarBottomSheet
