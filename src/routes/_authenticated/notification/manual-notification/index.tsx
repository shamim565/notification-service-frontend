import {createFileRoute, Link, redirect} from '@tanstack/react-router'

import {usePermission} from '@/hooks/usePermission'
import api from '@/api'
import {DataTable} from '@/components/ui/table/data-table'
import {NotFound} from '@/components/Not-found/not-found'
import {Badge} from '@/components/ui/badge'

import {columns} from './-notification.table.config'

export const Route = createFileRoute('/_authenticated/notification/manual-notification/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('notifications')) throw redirect({to: '/unauthorized'})
  },
  loader: async () => {
    const quota = await api.notification.getSesQouta()
    return quota
  },
  component: ManualNotification,
  errorComponent: NotFound,
})

function ManualNotification() {
  const {isAllowed} = usePermission('notifications')
  const quota = Route.useLoaderData()
  return (
    <>
      <div className='flex justify-between items-center'>
        <div className='flex gap-4'>
          <Badge variant={'blue'} className='rounded'>
            Total Limit: {quota.Max24HourSend}
          </Badge>
          <Badge variant={'green'} className='rounded'>
            Sent: {quota.SentLast24Hours}
          </Badge>
          <Badge variant={'yellow'} className='rounded'>
            Available: {quota.Max24HourSend - quota.SentLast24Hours}
          </Badge>
        </div>
      </div>
      <div>
        {isAllowed('can_view') && (
          <DataTable
            hasSearch
            columns={columns}
            widget={
              <Link
                className={`flex items-center ${isAllowed('can_create') ? 'bg-primary hover:bg-primary/90' : 'bg-gray-400'} text-sm text-primary-foreground rounded-md shadow  h-9 px-4 py-2`}
                disabled={!isAllowed('can_create')}
                to='/notification/manual-notification/create-template'
              >
                Create Template
              </Link>
            }
            cacheKey='manual-notification'
            apiMethod={api.notification.getAll({triggered_by: 'ADMIN'})}
          />
        )}
      </div>
    </>
  )
}
