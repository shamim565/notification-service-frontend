import ApiBase from './ApiBase'

const api = new ApiBase()

export type Permissions = {
  id: number
  can_view: boolean
  can_create: boolean
  can_edit: boolean
  can_delete: boolean
  scope: string
  created_at: Date
  updated_at: Date
  allowed: {label: string; value: string}[]
}

type createPermission = {
  can_view?: boolean
  can_create?: boolean
  can_edit?: boolean
  can_delete?: boolean
  scope: string
  user: number
  allowed: string[]
}

export const getPermissionByUser = async (params: {user?: number}): Promise<Permissions[]> => {
  const data: ({allowed: string[]} & Omit<Permissions, 'allowed'>)[] = await api.get(
    '/users/permissions/',
    params,
  )

  return data.map(permission => ({
    ...permission,
    allowed:
      permission?.allowed?.map(item => ({
        label: item,
        value: item,
      })) || [],
  }))
}
export const createPermission = async (data: createPermission): Promise<Permissions> =>
  await api.post('/users/permissions/', data)

export const editPermission = async ({
  id,
  ...data
}: createPermission & {id: number}): Promise<Permissions> =>
  await api.put(`/users/permissions/${id}`, data)

export const deleteById = async (id: number) => await api.delete(`/users/permissions/${id}/`)
