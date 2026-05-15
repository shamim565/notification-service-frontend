import ApiBase from './ApiBase'

const api = new ApiBase()

export type ProfileUser = {
  id: number
  email: string
  email_confirmed: boolean
  name: string
  phone_number: string
  phone_number_confirmed_at: boolean
  date_of_birth: Date
  gender: string
  address: string
  picture: string
  role: number
  created_at: Date
  updated_at: Date
}

export type LoginProps = {
  username: string
  password: string
}

export type LoginResponse = {
  user: ProfileUser
  access: string
  refresh: string
}

export const login = async (data: LoginProps) => {
  const users = await api.post<LoginResponse>('/auth/admin/login/', data)
  return users
}

export const profile = async () => await api.get<ProfileUser>('/auth/profile/')

export const testTableApi = async ({id, ...params}: {id: number}) => {
  // eslint-disable-next-line no-console
  console.log(id, params, 'this id and params')

  const test = {
    results: [
      {
        id: '728ed52f',
        name: 'Shakil Hasan',
        amount: 100,
        status: 'pending',
        email: 'm@example.com',
      },
      {
        id: '728e352f',
        name: 'Ahil Hasan',
        amount: 134,
        status: 'processing',
        email: 'm@example.com',
      },
      {
        id: '728ed312f',
        name: 'Ahnaf Hasan',
        amount: 100,
        status: 'success',
        email: 'm@example.com',
      },
      {
        id: '728ed52f',
        name: 'Shakil Hasan',
        amount: 100,
        status: 'pending',
        email: 'm@example.com',
      },
    ],
    count: 300,
  }

  return test
}
