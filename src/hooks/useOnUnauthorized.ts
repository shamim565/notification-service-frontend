import React from 'react'
import {useQueryClient} from '@tanstack/react-query'

import useAuthToken from './useAuthToken'

export const useOnUnauthorized = () => {
  const queryClient = useQueryClient()
  const {removeAuthToken} = useAuthToken()
  return React.useCallback(() => {
    queryClient.clear()
    removeAuthToken()
  }, [queryClient, removeAuthToken])
}
