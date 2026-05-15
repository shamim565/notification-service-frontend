import {ColumnDef} from '@tanstack/react-table'

import {Badge} from '@/components/ui/badge'
import {formatDate} from '@/lib/helper'
import {AppLog, EmailLog, SmsLog} from '@/api/notification.api'

export const emailColumns: ColumnDef<EmailLog>[] = [
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({row}) => {
      const email = row.getValue('email')
      return <div className='min-w-[120px]'>{email ?? '-'}</div>
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({row}) => {
      const status = row.getValue('status')
      return (
        <Badge variant={status === 'PENDING' ? 'yellow' : status === 'SUCCESS' ? 'green' : 'red'}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: 'status_reason',
    header: 'Status Reason',
    cell: ({row}) => {
      const reason = row.getValue('status_reason')
      return <div className='min-w-[120px]'>{reason ?? '-'}</div>
    },
  },
  {
    accessorKey: 'track_status',
    header: 'Track Status',
    cell: ({row}) => {
      const status = row.getValue('track_status')
      return <div className='min-w-[120px]'>{status ?? '-'}</div>
    },
  },
  {
    accessorKey: 'retry',
    header: 'Retry',
    cell: ({row}) => {
      const count = row.getValue('retry')
      return <div className='min-w-[120px]'>{count ?? '-'}</div>
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
    cell: ({row}) => {
      const createAt = row.getValue('created_at')
      return <div className='min-w-[120px]'>{formatDate(createAt)}</div>
    },
  },
]

export const smsColumns: ColumnDef<SmsLog>[] = [
  {
    accessorKey: 'phone_number',
    header: 'Phone Number',
    cell: ({row}) => {
      const phone = row.getValue('phone_number')
      return <div className='min-w-[120px]'>{phone ?? '-'}</div>
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({row}) => {
      const status = row.getValue('status')
      return (
        <Badge variant={status === 'PENDING' ? 'yellow' : status === 'SUCCESS' ? 'green' : 'red'}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: 'status_reason',
    header: 'Status Reason',
    cell: ({row}) => {
      const reason = row.getValue('status_reason')
      return <div className='min-w-[120px]'>{reason ?? '-'}</div>
    },
  },
  {
    accessorKey: 'retry',
    header: 'Retry',
    cell: ({row}) => {
      const count = row.getValue('retry')
      return <div className='min-w-[120px]'>{count ?? '-'}</div>
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
    cell: ({row}) => {
      const createAt = row.getValue('created_at')
      return <div className='min-w-[120px]'>{formatDate(createAt)}</div>
    },
  },
]

export const appColumns: ColumnDef<AppLog>[] = [
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({row}) => {
      const status = row.getValue('status')
      return (
        <Badge variant={status === 'PENDING' ? 'yellow' : status === 'SUCCESS' ? 'green' : 'red'}>
          {status}
        </Badge>
      )
    },
  },
]
