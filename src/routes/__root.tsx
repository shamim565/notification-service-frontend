import * as React from 'react'
import {QueryClient} from '@tanstack/react-query'
import {Outlet, createRootRouteWithContext} from '@tanstack/react-router'

import {Scopes} from '@/config/scope'
import {ProfileUser} from '@/api/auth.api'
import {AuthTokenProps} from '@/hooks/useAuthToken'
import {Loading} from '@/components/Loader/loading'
import {NotFound} from '@/components/Not-found/not-found'

type RouterContext = {
  authentication: AuthTokenProps
  canAccessPage: (scope: Scopes) => boolean
  queryClient: QueryClient
  profile: ProfileUser
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => (
    <React.Fragment>
      <Outlet />
    </React.Fragment>
  ),
  notFoundComponent: () => <NotFound />,
  pendingComponent: () => <Loading />,
})
