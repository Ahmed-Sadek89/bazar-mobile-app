import CategoryTabs from '@/components/ui/shared/category-taps'
import useFetchData from '@/hook/use-fetch-data'
import useCategoryAuthorContext from '@/hook/context-hooks/use-category-author-context'

const CategoryTaps = () => {
  const { getCategoryAuthors } = useCategoryAuthorContext()
  const { error, loading, result } = useFetchData({
    fetchFn: getCategoryAuthors,
    params: {
      page: 1,
      pageSize: 30
    }
  })

  return (
    <CategoryTabs
      pathname='/(protected-groups)/authors'
      error={error}
      loading={loading}
      result={result}
    />
  )
}

export default CategoryTaps