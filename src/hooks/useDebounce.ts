import {useCallback, useEffect, useRef} from 'react'

const useDebounce = (callback: (query: string) => void, delay: number) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    },
    [],
  )

  return useCallback(
    (query: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        callback(query)
      }, delay)
    },
    [callback, delay],
  )
}

export default useDebounce
