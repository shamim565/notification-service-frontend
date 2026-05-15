import React from 'react'
import axios, {AxiosError} from 'axios'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import {QueryCache, QueryClient, QueryClientProvider} from '@tanstack/react-query'

import {APP_MODE} from '@/config'

interface ReactQueryProviderProps {
  children: React.ReactElement
}

const ReactQueryProvider: React.FC<ReactQueryProviderProps> = ({children}) => {
  const queryClient = React.useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            refetchOnMount: true,
            retry: (failureCount: number, error: Error | AxiosError) => {
              if (axios.isAxiosError(error)) {
                if (error && error.response && error.response.status < 500) return false
                return failureCount < 2
              } else {
                return false
              }
            },
          },
        },
        queryCache: new QueryCache({}),
      }),
    [],
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {APP_MODE !== 'production' && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  )
}

export default ReactQueryProvider
