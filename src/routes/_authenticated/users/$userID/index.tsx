import {createFileRoute, redirect, useRouter} from '@tanstack/react-router'
import {useMutation} from '@tanstack/react-query'

import api from '@/api'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {formatDate} from '@/lib/helper'
import {usePermission} from '@/hooks/usePermission'
import {DeleteConfirmation} from '@/components/ui/delete-confirmation'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'

import EditUser from './-edit-user'
import EditExperience from './-edit-experience'
import EditEducation from './-edit-education'

export const Route = createFileRoute('/_authenticated/users/$userID/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('users')) throw redirect({to: '/unauthorized'})
  },
  component: RouteComponent,
  loader: async ({params}) => {
    const userId = Number(params.userID)
    const [user, experiences, educations] = await Promise.all([
      api.users.getById(userId),
      api.users.getExperiencesById(userId),
      api.users.getEducationsById(userId),
    ])
    return {user, experiences, educations}
  },
})

function RouteComponent() {
  const {user, experiences, educations} = Route.useLoaderData()
  const {isAllowed} = usePermission('users')
  const router = useRouter()

  const deleteExperience = useMutation({
    mutationFn: api.users.deleteExperience,
    onSuccess: () => router.invalidate(),
  })

  const deleteEducation = useMutation({
    mutationFn: api.users.deleteEducation,
    onSuccess: () => router.invalidate(),
  })

  return (
    <div className='mb-16 bg-white rounded-lg'>
      <div className='mx-auto rounded-lg overflow-hidden bg-white'>
        <div className='relative'>
          <img
            src='https://images.unsplash.com/photo-1730051506940-279b830605ff?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
            alt='background'
            className='w-full h-48 object-cover'
          />
          <div className='flex justify-between absolute bottom-8 left-4 right-4 items-center'>
            <div className='flex gap-4 items-center'>
              <Avatar className='h-16 w-16 rounded-lg'>
                <AvatarImage src={user?.picture} alt={user?.name} />
                <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
                  {String(user?.name)?.slice(0, 2)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className='flex flex-col gap-1'>
                <span className='font-bold text-white'>{user.name}</span>
                <span className='text-gray-200'>{user.email}</span>
              </div>
            </div>
            <EditUser user={user} id={user.id} disabled={false} />
          </div>
        </div>
      </div>

      <Tabs defaultValue='user' className='mt-5'>
        <div className='flex justify-between'>
          <TabsList className=''>
            <TabsTrigger value='user'>User</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value='user'>
          <div className='flex justify-between mt-10 md:w-2/3 lg:w-1/2'>
            <div className='flex flex-col gap-8'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Registration date</span>
                <span>{formatDate(user.created_at)}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Address</span>
                <span>{user.address}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Date of birth</span>
                <span>{user.date_of_birth ? formatDate(user.date_of_birth) : 'N/A'}</span>
              </div>
            </div>
            <div className='flex flex-col gap-8'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Last login</span>
                <span>{user.last_login ? formatDate(user.last_login) : 'N/A'}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Phone</span>
                <span>{user.phone_number}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-gray-500'>Gender</span>
                <span>{user.gender}</span>
              </div>
            </div>
          </div>
          {experiences.results.length > 0 && (
            <>
              <div className='flex justify-between mt-8 mb-3 '>
                <p className='font-bold text-gray-600'>Experiences</p>
              </div>

              {experiences.results.map((item, index) => (
                <div key={index} className='mb-4 bg-gray-100 p-4 rounded md:w-1/2'>
                  <div className='flex justify-between gap-2'>
                    <p className='font-bold flex-1'>{item.role}</p>
                    <EditExperience disabled={!isAllowed('can_edit')} experience={item} />
                    <DeleteConfirmation
                      disabled={!isAllowed('can_delete')}
                      trigger={() => deleteExperience.mutate(item.id)}
                      loading={deleteExperience.isPending}
                    />
                  </div>
                  <p>{item.company_name}</p>
                  <p className='text-sm text-gray-500'>
                    {item.start_date} - {item.end_date}
                  </p>
                </div>
              ))}
            </>
          )}

          {educations.results.length > 0 && (
            <>
              <div className='mt-8 mb-3 font-bold text-gray-600'>Educations</div>

              {educations.results.map((item, index) => (
                <div key={index} className='mb-4 bg-gray-100 p-4 rounded md:w-1/2'>
                  <div className='flex justify-between gap-2'>
                    <p className='font-bold flex-1'>{item.name}</p>
                    <EditEducation disabled={!isAllowed('can_edit')} education={item} />
                    <DeleteConfirmation
                      disabled={!isAllowed('can_delete')}
                      trigger={() => deleteEducation.mutate(item.id)}
                      loading={deleteEducation.isPending}
                    />
                  </div>
                  <p>{item.education_level}</p>
                  <p className='text-sm text-gray-500'>
                    {item.start_date} - {item.end_date}
                  </p>
                </div>
              ))}
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
