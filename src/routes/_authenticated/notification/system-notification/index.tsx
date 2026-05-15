import {createFileRoute, redirect} from '@tanstack/react-router'

import api from '@/api'
import {usePermission} from '@/hooks/usePermission'
import {DataTable} from '@/components/ui/table/data-table'
import {NotFound} from '@/components/Not-found/not-found'

import {columns} from './-system.table.config'

export const Route = createFileRoute('/_authenticated/notification/system-notification/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('notifications')) throw redirect({to: '/unauthorized'})
  },
  component: SystemNotification,
  errorComponent: NotFound,
})

function SystemNotification() {
  const {isAllowed} = usePermission('notifications')
  return (
    <div className='mt-5'>
      {isAllowed('can_view') && (
        <DataTable
          columns={columns}
          cacheKey='system-notification'
          apiMethod={api.notification.getAll({triggered_by: 'SYSTEM'})}
        />
      )}
    </div>
  )
}
