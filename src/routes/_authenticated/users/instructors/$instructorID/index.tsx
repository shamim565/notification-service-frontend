import {createFileRoute} from '@tanstack/react-router'

import api from '@/api'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'

import EditInstructor from './-edit-instructor'

export const Route = createFileRoute('/_authenticated/users/instructors/$instructorID/')({
  component: RouteComponent,
  loader: async ({params}) => {
    const id = Number(params.instructorID)
    const instructor = await api.users.getInstructorById(id)
    return instructor
  },
})

function RouteComponent() {
  const instructor = Route.useLoaderData()
  return (
    <div className='mb-16 bg-white rounded-lg'>
      <div className='flex justify-between gap-3'>
        <div className='flex gap-4 items-center'>
          <Avatar className='h-12 w-12 rounded-lg'>
            <AvatarImage src={instructor?.picture} alt={instructor.name} />
            <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
              {String(instructor?.name)?.slice(0, 2)?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className='flex flex-col gap-1'>
            <span className='font-bold'>{instructor.name}</span>
            <span className='text-gray-500'>{instructor.email}</span>
          </div>
        </div>
        <EditInstructor instructor={instructor} id={instructor.user} disabled={false} />
      </div>
      <div className='mt-4'>
        {instructor.current_designation}, {instructor.current_workplace}
      </div>
      <p className='mt-2 text-sm text-gray-600'>{instructor.about}</p>
    </div>
  )
}
