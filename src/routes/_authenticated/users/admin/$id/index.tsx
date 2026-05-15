import {createFileRoute} from '@tanstack/react-router'

import api from '@/api'
import {Badge} from '@/components/ui/badge'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'

export const Route = createFileRoute('/_authenticated/users/admin/$id/')({
  component: RouteComponent,
  loader: async ({params}) => {
    const admin = await api.users.getById(Number(params.id))

    return admin
  },
})

const roleMapping: Record<number, [string, 'yellow' | 'green' | 'blue']> = {
  1: ['SUPPORT ADMIN', 'yellow'],
  2: ['EDITOR ADMIN', 'green'],
  3: ['SUPER ADMIN', 'blue'],
}

function RouteComponent() {
  const admin = Route.useLoaderData()
  return (
    <div className='mb-16 bg-white rounded-lg'>
      <div className='flex justify-between gap-3'>
        <div className='flex gap-4 items-center'>
          <Avatar className='h-12 w-12 rounded-lg'>
            <AvatarImage src={admin?.picture} alt={admin.name} />
            <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
              {String(admin?.name)?.slice(0, 2)?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-col gap-1'>
            <span className='font-bold'>{admin.name}</span>
            <span className='text-gray-500'>{admin.email}</span>
          </div>
        </div>
        {/* <EditInstructor instructor={instructor} id={instructor.user} disabled={false} /> */}
      </div>

      <div className='flex gap-10 mt-10'>
        <div className='flex items-center  gap-3'>
          <span className='text-sm text-gray-500'>Role</span>

          <div className='min-w-[120px]'>
            <Badge className='text-[11px]' variant={roleMapping[admin.role][1]}>
              {roleMapping[admin.role][0]}
            </Badge>
          </div>
        </div>
        <div className='flex items-center gap-3'>
          <span className='text-sm text-gray-500'>Address</span>
          <span>{admin.address}</span>
        </div>
      </div>
    </div>
  )
}
