import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import {JwtPayload as JP, jwtDecode} from 'jwt-decode'

type State = {
  authToken?: string
  role?: 'SUPER_ADMIN' | 'SUPPORT_ADMIN' | 'EDITOR_ADMIN'
  userId?: number
  expirationTime?: number
}

type Action = {
  setAuthToken: (token: string) => void
  removeAuthToken: () => void
}

export type AuthTokenProps = State & Action

type JwtPayload = {
  role?: 'SUPER_ADMIN' | 'SUPPORT_ADMIN' | 'EDITOR_ADMIN'
  user_id?: number
} & JP

const initialState: State = {
  authToken: undefined,
  role: undefined,
  userId: undefined,
  expirationTime: undefined,
}

const jwtExtractor = (token: string) => {
  const decoded = jwtDecode<JwtPayload>(token)
  const expirationTime = decoded.exp && decoded.exp * 1000
  return {
    role: decoded.role,
    userId: decoded.user_id,
    expirationTime,
  }
}

const useAuthToken = create<AuthTokenProps>()(
  persist(
    set => ({
      ...initialState,
      setAuthToken: token => {
        const decoded = jwtExtractor(token)
        set({authToken: token, ...decoded})
      },
      removeAuthToken: () => {
        set(initialState)
      },
    }),
    {
      name: 'auth',
      partialize: state => ({
        authToken: state.authToken,
      }),
      merge: (persistedState, currentState) => {
        const {authToken} = persistedState as {authToken: string}
        const mergedState = {...currentState, authToken}

        if (!authToken) return mergedState

        const decoded = jwtExtractor(authToken)
        return {...mergedState, ...decoded}
      },
    },
  ),
)

export default useAuthToken
