import {createFileRoute, redirect} from '@tanstack/react-router'

import api from '@/api'
import {DataTable} from '@/components/ui/table/data-table'
import {usePermission} from '@/hooks/usePermission'

import {columns} from './-admin.table.config'
import CreateAdminDialog from './-create-admin-dialog'

export const Route = createFileRoute('/_authenticated/users/admin/')({
  beforeLoad: ({context}) => {
    if (!context.canAccessPage('admins')) throw redirect({to: '/unauthorized'})
  },
  component: Admin,
})

function Admin() {
  const {isAllowed} = usePermission('admins')

  return (
    <div className=''>
      {/* <div className='flex justify-end'>
        <CreateAdminDialog disabled={!isAllowed('can_create')} />
      </div> */}
      {isAllowed('can_view') && (
        <div className='mt-5'>
          <DataTable
            columns={columns}
            cacheKey='admin-users-list'
            apiMethod={params => api.users.getUsers({admin: true, ...params})}
            hasSearch
            widget={<CreateAdminDialog disabled={!isAllowed('can_create')} />}
          />
        </div>
      )}{' '}
    </div>
  )
}
