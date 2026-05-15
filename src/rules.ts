import {useCallback} from 'react'

export const rules = {
  dashboard: {
    view: 'canView',
    create: 'canCreate',
    edit: 'canEdit',
  },
  users: {
    view: 'canView',
    create: 'canCreate',
    edit: 'canEdit',
    delete: 'canDelete',
  },
  notifications: {
    view: 'canView',
    create: 'canCreate',
    edit: 'canEdit',
    delete: 'canDelete',
  },
  reports: {
    view: 'canView',
    create: 'canCreate',
    edit: 'canEdit',
    delete: 'canDelete',
  },
}

export const permission = [
  {actions: ['canView', 'canCreate', 'canEdit', 'canDelete'], scope: 'users'},
  {actions: ['canView', 'canCreate', 'canEdit', 'canDelete'], scope: 'notifications'},
  {actions: ['canView', 'canCreate', 'canEdit', 'canDelete'], scope: 'reports'},
  {actions: ['canView', 'canEdit'], scope: 'dashboard'},
]

export const role = {
  support: [
    {actions: ['canView'], scope: 'users'},
    {actions: ['canView'], scope: 'notifications'},
    {actions: ['canView'], scope: 'dashboard'},
  ],
  editor: [
    {actions: ['canView', 'canEdit'], scope: 'users'},
    {actions: ['canView', 'canEdit'], scope: 'notifications'},
    {actions: ['canView', 'canEdit'], scope: 'reports'},
    {actions: ['canView', 'canEdit'], scope: 'dashboard'},
  ],
}

export const useTestPermission = ({scope}: {scope: keyof typeof rules}) => {
  const isAllowed = useCallback(
    (action: string) =>
      permission.some(perm => perm.scope === scope && perm.actions.includes(action)),
    [scope],
  )

  return isAllowed
}
