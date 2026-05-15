import {ColumnDef} from '@tanstack/react-table'
import {Link} from '@tanstack/react-router'

import {User} from '@/api/users.api'
import {formatDate} from '@/lib/helper'
import {Badge} from '@/components/ui/badge'
import CopyButton from '@/components/ui/copy-button'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'

export const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'id',
    header: 'UID',
    cell: ({row}) => {
      const uid = row.getValue('id')
      return (
        <div className='flex items-center gap-3 min-w-[40px]'>
          <div>{uid}</div>
          <CopyButton value={uid} className='[&_svg]:!h-4 [&_svg]:!w-4' />
        </div>
      )
    },
  },
  {
    accessorKey: 'name',
    header: 'Member',
    cell: ({row}) => {
      const user = row.original
      const id = user.id
      return (
        <Link to={`/users/${id}`}>
          <div className='flex items-center min-w-[120px]'>
            <Avatar className='mr-2 w-8 h-8'>
              <AvatarImage src={user.picture} />
              <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h6 className='text-gray-900 text-sm font-semibold'>{user.name}</h6>
              <p className='text-gray-500 text-sm'>{user.email}</p>
            </div>
          </div>
        </Link>
      )
    },
  },
  {
    accessorKey: 'email_confirmed_at',
    header: 'Email Status',
    cell: ({row}) => {
      const isActiveMail = row.getValue('email_confirmed_at')

      return (
        <div className='min-w-[120px]'>
          <Badge variant={isActiveMail ? 'green' : 'red'}>
            {isActiveMail ? 'Verified' : 'Unverified'}
          </Badge>
        </div>
      )
    },
  },
  {
    accessorKey: 'phone_number',
    header: 'Number',
  },
  {
    accessorKey: 'last_login',
    header: 'Recent Login',
    cell: ({row}) => {
      const lastLogin = row.getValue('last_login')
      return lastLogin ? <div className='min-w-[120px]'>{formatDate(lastLogin)}</div> : '-'
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Joined Date',
    cell: ({row}) => {
      const createAt = row.getValue('created_at')
      return <div className='min-w-[120px]'>{formatDate(createAt)}</div>
    },
  },
  {
    accessorKey: 'is_active',
    header: () => <div className='text-center'>Status</div>,
    cell: ({row}) => {
      const status = row.getValue('is_active')

      return (
        <div className='text-center'>
          <Badge isIndicator variant='dark' status>
            {status ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      )
    },
  },
]
