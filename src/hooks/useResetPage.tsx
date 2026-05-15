import {useEffect, useRef} from 'react'

export function useResetPage({
  search,
  selectedValue,
  setPage,
}: {
  search?: string
  selectedValue?: string | number | null
  setPage: (page: number) => void
}) {
  const prevSearchRef = useRef(search)
  const prevFilterRef = useRef(selectedValue)

  useEffect(() => {
    const searchChanged = search !== undefined && search !== prevSearchRef.current
    const filterChanged = selectedValue !== undefined && selectedValue !== prevFilterRef.current

    if (searchChanged || filterChanged) {
      setPage(1)
    }

    prevSearchRef.current = search
    prevFilterRef.current = selectedValue
  }, [search, selectedValue, setPage])
}
