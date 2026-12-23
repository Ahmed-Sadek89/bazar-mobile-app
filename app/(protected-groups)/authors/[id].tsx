import BazarView from '@/components/layout/BazarView'
import { useLocalSearchParams } from 'expo-router'
import AuthorIdWrapper from '@/components/author_id'

const AuthorDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>()

    return (
        <BazarView>
            <AuthorIdWrapper id={id} />
        </BazarView>
    )
}

export default AuthorDetails