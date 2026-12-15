import { ReactNode, useCallback, useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet'

interface BazarBottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  snapPoints?: Array<number | string>
}

const BazarBottomSheet = ({
  open,
  onOpenChange,
  children,
  snapPoints: providedSnapPoints
}: BazarBottomSheetProps) => {
  const sheetRef = useRef<BottomSheetModal>(null)
  useEffect(() => {
    if (open) {
      sheetRef.current?.present()
    } else {
      sheetRef.current?.dismiss()
    }
  }, [open])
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
      <View className="flex-1 px-8 py-4">
        {children}
      </View>
    </BottomSheetModal>
  )
}

export default BazarBottomSheet