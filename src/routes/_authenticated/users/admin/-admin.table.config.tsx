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
      return (
        <Link to={`/users/admin/${user.id}`}>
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
    accessorKey: 'phone_number',
    header: 'Number',
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({row}) => {
      const role = row.getValue('role')
      const roleMapping: Record<number, [string, 'yellow' | 'green' | 'blue']> = {
        1: ['SUPPORT ADMIN', 'yellow'],
        2: ['EDITOR ADMIN', 'green'],
        3: ['SUPER ADMIN', 'blue'],
      }

      return (
        <div className='min-w-[120px]'>
          <Badge className='text-[11px]' variant={roleMapping[role][1]}>
            {roleMapping[role][0]}
          </Badge>
        </div>
      )
    },
  },
  {
    accessorKey: 'last_login',
    header: 'Recent Login',
    cell: ({row}) => {
      const lastLogin = row.getValue('last_login') as User['last_login']
      return lastLogin ? <div className='min-w-[120px]'>{formatDate(lastLogin)}</div> : '-'
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Joined Date',
    cell: ({row}) => {
      const createAt = row.getValue('created_at') as User['created_at']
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
