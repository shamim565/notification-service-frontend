export const scopes = [
  'dashboard',
  'users',
  'instructors',
  'admins',
  'notifications',
  'reports',
] as const

export type Scopes = (typeof scopes)[number] | 'permission'
