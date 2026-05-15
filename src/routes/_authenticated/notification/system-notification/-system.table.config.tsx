import {ColumnDef} from '@tanstack/react-table'
import {Link} from '@tanstack/react-router'

import {NotificationTemplate} from '@/api/notification.api'
import {Badge} from '@/components/ui/badge'
import {formatDate} from '@/lib/helper'

export const columns: ColumnDef<NotificationTemplate>[] = [
  {
    accessorKey: 'title',
    header: 'Title',
    cell: ({row}) => {
      const title = row.getValue('title')
      return (
        <div className='hover:underline'>
          <Link to={`/notification/${row.original.id}/?type=system`}>{title}</Link>
        </div>
      )
    },
  },
  {
    accessorKey: 'channel',
    header: 'Channel',
  },
  {
    accessorKey: 'triggered_by',
    header: 'Triggered By',
  },
  {
    accessorKey: 'trigger_event',
    header: 'Trigger Event',
  },
  {
    accessorKey: 'is_active',
    header: 'Active',
    cell: ({row}) => {
      const isActive = row.getValue('is_active')
      let status: string
      let badgeVariant: 'default' | 'red' | 'yellow' | 'green'
      if (isActive) {
        status = 'Active'
        badgeVariant = 'green'
      } else {
        status = 'Inactive'
        badgeVariant = 'red'
      }
      return <Badge variant={badgeVariant}>{status}</Badge>
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    cell: ({row}) => {
      const createdAt = row.getValue('created_at')
      return <div className='text-sm text-gray-500'>{formatDate(createdAt)}</div>
    },
  },
]
