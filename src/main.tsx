import React from 'react'
import ReactDOM from 'react-dom/client'
import {NuqsAdapter} from 'nuqs/adapters/react'
import {createRouter, RouterProvider} from '@tanstack/react-router'
import {QueryCache, QueryClient, QueryClientProvider, useQueries} from '@tanstack/react-query'

import './index.css'
import api from './api'
import {Scopes} from './config/scope'
import {routeTree} from './routeTree.gen'
import useAuthToken from './hooks/useAuthToken'
import {Loading} from './components/Loader/loading'

const queryCache = new QueryCache()
const queryClient = new QueryClient({
  queryCache,
  defaultOptions: {
    queries: {
      refetchOnMount: true,
      refetchOnWindowFocus: false,
    },
  },
})
const rootElement = document.getElementById('root')!

const router = createRouter({
  routeTree,
  context: {
    queryClient,
    authentication: undefined!,
    canAccessPage: undefined!,
    profile: undefined!,
  },
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// eslint-disable-next-line react-refresh/only-export-components
function App() {
  const authentication = useAuthToken()

  React.useEffect(() => {
    if (!authentication.authToken) {
      router.invalidate()
    }
  }, [authentication])

  const {profile, permissions, isPending} = useQueries({
    queries: [
      {
        queryKey: ['profile'],
        queryFn: api.auth.profile,
        enabled: !!authentication.authToken,
      },
      {
        queryKey: ['permission'],
        queryFn: () => api.permission.getPermissionByUser({user: authentication.userId!}),
        enabled: !!authentication.authToken,
      },
    ],
    combine: results => {
      const [profile, permission] = results
      return {
        profile: profile.data,
        permissions: permission.data,
        isPending: results.some(query => query.isPending),
      }
    },
  })

  if (authentication.authToken && isPending) return <Loading />

  // can access page
  const canAccessPage = (scope: Scopes) => {
    if (!profile || !permissions) return false
    return Boolean(
      authentication.role === 'SUPER_ADMIN' ||
      permissions.some(perm => perm.scope === scope && perm.can_view),
    )
  }

  return <RouterProvider router={router} context={{authentication, canAccessPage, profile}} />
}

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <App />
      </NuqsAdapter>
    </QueryClientProvider>,
  )
}
