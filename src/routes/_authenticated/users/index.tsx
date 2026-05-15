import {createFileRoute, redirect} from '@tanstack/react-router'

import api from '@/api'
import {DataTable} from '@/components/ui/table/data-table'
import {usePermission} from '@/hooks/usePermission'

import CreateUserDialog from './-create-user-dialog'
import {columns} from './-user.table.config'

export const Route = createFileRoute('/_authenticated/users/')({
  beforeLoad: ({context}) => {
    if (!context.canAccessPage('users')) throw redirect({to: '/unauthorized'})
  },
  component: Users,
})

function Users() {
  const {isAllowed} = usePermission('users')
  return (
    <div className=''>
      {/* <div className='flex justify-end'>
        <CreateUserDialog disabled={!isAllowed('can_create')} />
      </div> */}
      {isAllowed('can_view') && (
        <div className='mt-5'>
          <DataTable
            columns={columns}
            cacheKey='users-list'
            apiMethod={api.users.getUsers}
            hasSearch
            widget={<CreateUserDialog disabled={!isAllowed('can_create')} />}
          />
        </div>
      )}
    </div>
  )
}
