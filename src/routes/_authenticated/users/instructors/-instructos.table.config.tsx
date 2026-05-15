import {ColumnDef} from '@tanstack/react-table'
import {Link} from '@tanstack/react-router'

import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'
import {Instructor} from '@/api/users.api'

export const columns: ColumnDef<Instructor>[] = [
  {
    accessorKey: 'name',
    header: 'Instructor',
    cell: ({row}) => {
      const instructor = row.original
      const id = instructor.user
      return (
        <Link to={`/users/instructors/${id}`}>
          <div className='flex items-center min-w-[120px]'>
            <Avatar className='mr-2 w-8 h-8'>
              <AvatarImage src={instructor.picture} />
              <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
                {instructor.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h6 className='text-gray-900 text-sm font-semibold'>{instructor.name}</h6>
              <p className='text-gray-500 text-sm'>{instructor.email}</p>
            </div>
          </div>
        </Link>
      )
    },
  },
  // {
  //   accessorKey: 'about',
  //   header: 'About',
  //   cell: ({row}) => {
  //     const about = row.getValue<Instructor['about']>('about')
  //     return <div className='min-w-[200px] text-gray-700'>{about || '-'}</div>
  //   },
  // },
  {
    accessorKey: 'current_workplace',
    header: 'Workplace',
    cell: ({row}) => {
      const workplace = row.getValue('current_workplace')
      return <div className='min-w-[120px]'>{workplace || '-'}</div>
    },
  },
  {
    accessorKey: 'current_designation',
    header: 'Designation',
    cell: ({row}) => {
      const designation = row.getValue('current_designation')
      return <div className='min-w-[120px]'>{designation || '-'}</div>
    },
  },
]
