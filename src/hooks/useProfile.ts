import React from 'react'
import {useQuery, useQueryClient, UseQueryOptions} from '@tanstack/react-query'

import api from '@/api'
import {ProfileUser} from '@/api/auth.api'

import useAuthToken from './useAuthToken'

type ProfileOptions = Omit<UseQueryOptions<ProfileUser>, 'queryFn' | 'queryKey'>

const useProfile = (params?: ProfileOptions) => {
  const queryClient = useQueryClient()
  const {authToken} = useAuthToken()

  const {data, isLoading, error, refetch, isRefetching, ...rest} = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.auth.profile(),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    enabled: !!authToken,
    ...params,
  })

  const setProfile = React.useCallback(
    (newProfile: ProfileUser) => queryClient.setQueryData(['profile'], newProfile),
    [queryClient],
  )

  return {
    profile: data,
    isLoading,
    refetch,
    error,
    isRefetching,
    setProfile,
    ...rest,
  }
}

export default useProfile
