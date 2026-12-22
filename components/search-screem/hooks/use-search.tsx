import { useRouter } from 'expo-router';
import { useEffect } from 'react'

const useSearch = (debouncedSearch: string) => {
    const router = useRouter()

    return useEffect(() => {
        router.push({
            pathname: `/(protected-groups)/search-screen`,
            params: {
                search: debouncedSearch
            }
        })
    }, [debouncedSearch, router]);

}

export default useSearch