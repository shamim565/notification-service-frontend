import React from 'react'
import {useQuery} from '@tanstack/react-query'

import api from '@/api'
import {Scopes} from '@/config/scope'

import useProfile from './useProfile'
import useAuthToken from './useAuthToken'

type Actions = 'can_create' | 'can_delete' | 'can_view' | 'can_edit'

export const usePermission = (scope: Scopes) => {
  const {profile} = useProfile()
  const {authToken, role} = useAuthToken()

  const {data} = useQuery({
    queryKey: ['permission', profile?.id],
    queryFn: () => api.permission.getPermissionByUser({user: profile?.id}),
    enabled: !!authToken || !!profile,
    // refetchInterval: 3000,
    initialData: [],
  })

  const isAllowed = React.useCallback(
    (action: Actions) =>
      role === 'SUPER_ADMIN' || data.some(perm => perm.scope === scope && perm[`${action}`]),
    [role, data, scope],
  )

  return {isAllowed}
}
