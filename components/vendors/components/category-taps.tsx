import CategoryTabs from '@/components/ui/shared/category-taps'
import useFetchData from '@/hook/use-fetch-data'
import useCategoryVendorContext from '@/hook/context-hooks/use-category-vendor-context'

const CategoryTaps = () => {
  const { getCategoryVendors } = useCategoryVendorContext()
  const { error, loading, result } = useFetchData({
    fetchFn: getCategoryVendors,
    params: {
      page: 1,
      pageSize: 30
    }
  })
  
  return (
    <CategoryTabs
      pathname='/(protected-groups)/vendors'
      error={error}
      loading={loading}
      result={result}
    />
  )
}

export default CategoryTaps