import CategoryTabs from '@/components/ui/shared/category-taps'
import useFetchData from '@/hook/use-fetch-data'
import useCategoryBookContext from '@/hook/context-hooks/use-category-book-context'

const CategoryTaps = () => {
  const { getCategoryBooks } = useCategoryBookContext()
  const { error, loading, result } = useFetchData({
    fetchFn: getCategoryBooks,
    params: {
      page: 1,
      pageSize: 30
    }
  })

  return (
    <CategoryTabs
      pathname='/(protected-groups)/categories'
      error={error}
      loading={loading}
      result={result}
    />
  )
}

export default CategoryTaps