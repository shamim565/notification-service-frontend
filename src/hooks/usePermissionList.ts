import {useQuery} from '@tanstack/react-query'

import api from '@/api'

import useProfile from './useProfile'
import useAuthToken from './useAuthToken'

export const usePermissionList = () => {
  const {profile} = useProfile()
  const {authToken} = useAuthToken()

  const {data, isLoading} = useQuery({
    queryKey: ['user-permission', profile?.id],
    queryFn: () => api.permission.getPermissionByUser({user: profile?.id}),
    enabled: !!authToken || !!profile,
    // refetchInterval: 3000,
    initialData: [],
  })

  return {data, isLoading: isLoading}
}
