import { Text } from 'react-native'
import BazarBottomSheet from '../bottom-sheet'

interface IBookBottomSheet {
    handleOpen: () => void,
    openValue: string
}

const BookBottomSheet = ({
    handleOpen,
    openValue
}: IBookBottomSheet) => {
    return (
        <BazarBottomSheet
            onOpenChange={(open) => {
                if (!open) handleOpen()
            }}
            open={!!openValue}
            snapPoints={["90%"]}
        >
            <Text>ahmed sadeks {openValue}</Text>
        </BazarBottomSheet>
    )
}

export default BookBottomSheet