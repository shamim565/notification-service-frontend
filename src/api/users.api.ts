import ApiBase from './ApiBase'
import {TableParams, Pagination} from './Response'

const api = new ApiBase()

export type User = {
  id: number
  name: string
  email: string
  email_confirmed_at: Date
  phone_number?: string
  phone_number_confirmed_at: Date
  date_of_birth?: Date | null | string
  gender?: 'MALE' | 'FEMALE' | null
  address?: string
  picture: string
  permissions: Permission[]
  is_active: boolean
  role: number
  last_login: Date
  created_at: Date
  updated_at: Date
}

export type Education = {
  id: number
  name: string
  education_level: string
  subject: string
  start_date?: string
  end_date?: string
  grade: string
  activities: string
  description: string
  created_at: Date
  updated_at: Date
  user: number
}

export type Experience = {
  id: number
  company_name: string
  role: string
  start_date?: string
  end_date?: string
  description?: string
  company_website: string
  created_at: Date
  updated_at: Date
  user: number
}

export type ExperienceProps = Omit<Experience, 'id' | 'created_at' | 'updated_at' | 'user'>

export type EducationProps = Omit<Education, 'id' | 'created_at' | 'updated_at' | 'user'>

export type UserEdit = Pick<User, 'name' | 'date_of_birth' | 'gender' | 'address'> & {
  picture?: File
}

export type Instructor = {
  id: number
  user: number
  name: string
  email: string
  picture: string
  signature: string
  linkedin_link: string
  about: string
  current_workplace: string
  current_designation: string
}

export type CreateInstructor = Omit<
  Instructor,
  'id' | 'name' | 'email' | 'picture' | 'signature' | 'linkedin_link'
> & {
  picture: FileList | File
  signature?: File | null
  linkedin_link?: string | null
}

export type EditInstructor = Pick<
  Instructor,
  'about' | 'current_workplace' | 'current_designation' | 'user'
> & {
  picture?: File
  signature?: File | null
  linkedin_link?: string | null
}

export type Permission = {
  actions: string[]
  scope: string
}

export const create = async (data: UserEdit): Promise<User> =>
  await api.post('/users/', data, {
    formSerializer: {
      indexes: true,
    },
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

export const getUsers = async (params: TableParams): Promise<Pagination<User>> =>
  await api.get('/users/', params)

export const getUserByQuery = async (params?: {
  search?: string
}): Promise<{value: number; label: string; subtitle: string; picture: string}[]> => {
  const {results} = await api.get<Pagination<User>>('/users/', params)

  return results.map(user => ({
    value: user.id,
    label: user.name,
    subtitle: user.email,
    ...user,
  }))
}

export const getById = async (id: number): Promise<User> => await api.get(`/users/${id}/`)

export const getInstructorById = async (id: number): Promise<Instructor> =>
  await api.get(`/users/instructors/${id}/`)

export const getInstructorsListTable = async (
  params: TableParams,
): Promise<Pagination<Instructor>> => await api.get('/users/instructors/', params)

export const createInstructors = async (data: CreateInstructor) =>
  await api.post('/users/instructors/', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

export const getExperiencesById = async (id: number): Promise<Pagination<Experience>> =>
  await api.get('/users/experiences/', {user: id})

export const editExperience = async ({id, ...data}: ExperienceProps & {id: number}) =>
  await api.patch(`/users/experiences/${id}/`, data)

export const deleteExperience = async (id: number) => await api.delete(`/users/experiences/${id}/`)

export const getEducationsById = async (id: number): Promise<Pagination<Education>> =>
  await api.get('/users/educations/', {user: id})

export const editEducation = async ({id, ...data}: EducationProps & {id: number}) =>
  await api.patch(`/users/educations/${id}/`, data)

export const deleteEducation = async (id: number) => await api.delete(`/users/educations/${id}/`)

export const getSearchInstructors = async (params: {search?: string; id?: number}) => {
  const {results} = await api.get<Pagination<Instructor>>('/users/instructors/', params)
  const updateResult = results.map(item => ({
    ...item,
    label: item.name,
    value: item.id,
    subtitle: item.email,
  }))

  return updateResult
}

export const updateUser = async ({id, ...data}: UserEdit & {id: number}): Promise<User> =>
  await api.put(`/users/${id}/`, data, {
    formSerializer: {
      indexes: true,
    },
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

export const updateInstructor = async ({
  id,
  ...data
}: EditInstructor & {id: number}): Promise<Instructor> =>
  await api.patch(`/users/instructors/${id}/`, data, {
    formSerializer: {
      indexes: true,
    },
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

export const getSearchAdmin = async (params: {admin: boolean; search?: string}) => {
  const {results} = await api.get<Pagination<User>>('/users/', params)

  const updateResult = results.map(item => ({
    ...item,
    label: item.name,
    value: item.id,
  }))
  return updateResult
}
