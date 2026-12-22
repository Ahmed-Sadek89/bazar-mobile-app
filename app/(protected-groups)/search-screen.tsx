import BazarView from '@/components/layout/BazarView'
import BaseInput from '@/components/ui/form-inputs/base-input'
import { FlatList, View } from 'react-native'
import { Text as BazarText } from '@/components/ui/text'

const SearchScreen = () => {
    return (
        <BazarView safe={false}>
            <FlatList
                data={[1, 2, 3, 4, 5]}
                keyExtractor={(item) => item.toString()}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View className="gap-y-5 mb-5">
                        <BaseInput
                            id="search"
                            keyboardType="web-search"
                            placeholder="Search..."
                            label=""
                        />

                        <BazarText>Recent searches</BazarText>
                    </View>
                }
                renderItem={({ item }) => (
                    <View>
                        <BazarText>Elem number {item}</BazarText>
                    </View>
                )}
            />
        </BazarView>
    )
}

export default SearchScreen