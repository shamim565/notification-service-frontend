import z from 'zod'
import React from 'react'
import {createFileRoute, redirect, useRouter} from '@tanstack/react-router'
import {useMutation, useQuery} from '@tanstack/react-query'

import api from '@/api'
import {Form} from '@/components/ui/form'
import useZodForm from '@/hooks/useZodForm'
import {scopes} from '@/config/scope'
import {Button} from '@/components/ui/button'
import Combobox from '@/components/ui/combobox'
import FormCheckbox from '@/components/ui/form-checkbox'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'
import {Permissions} from '@/api/permission.api'
import {DeleteConfirmation} from '@/components/ui/delete-confirmation'

const schema = z.object({
  can_view: z.boolean().default(false).optional(),
  can_create: z.boolean().default(false).optional(),
  can_edit: z.boolean().default(false).optional(),
  can_delete: z.boolean().default(false).optional(),
  allowed: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    )
    .optional(),
})

export const Route = createFileRoute('/_authenticated/permission/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('permission')) throw redirect({to: '/unauthorized'})
  },
  component: Permission,
})

const ListOfPermission = ({
  scope,
  userId,
  permissions,
  refetch,
}: {
  scope: string
  userId?: number
  permissions?: Permissions[]
  refetch: () => void
}) => {
  const getPermissionsForScope = React.useCallback(
    (scope: string) => permissions?.find(permission => permission.scope === scope),
    [permissions],
  )

  const router = useRouter()

  const permission = React.useMemo(
    () => getPermissionsForScope(scope),
    [getPermissionsForScope, scope],
  )

  const form = useZodForm({
    mode: 'onBlur',
    zodSchema: schema,
    defaultValues: {
      can_view: permission?.can_view || false,
      can_create: permission?.can_create || false,
      can_edit: permission?.can_edit || false,
      can_delete: permission?.can_delete || false,
      allowed: permission?.allowed || [],
    },
  })

  const create = useMutation({
    mutationFn: api.permission.createPermission,
    onSuccess: () => {
      refetch()
      router.invalidate()
    },
  })

  const edit = useMutation({
    mutationFn: api.permission.editPermission,
    onSuccess: () => {
      refetch()
      router.invalidate()
    },
  })

  const handleCreatePermission = (data: z.infer<typeof schema>, scope: string) => {
    const editPermission = getPermissionsForScope(scope)

    const updateAllowed = data?.allowed?.map(item => item.value) || []

    if (editPermission) {
      edit.mutate({
        ...data,
        id: editPermission.id,
        allowed: updateAllowed,
        scope: scope,
        user: userId as number,
      })
    } else {
      create.mutate({
        ...data,
        scope: scope,
        allowed: updateAllowed,
        user: userId as number,
      })
    }
  }

  const deletePermission = useMutation({
    mutationFn: api.permission.deleteById,
    onSuccess: refetch,
  })

  return (
    <div className='flex flex-col p-4 border rounded-lg mb-3 shadow-sm'>
      <div className='font-semibold capitalize'>{scope}</div>
      <div className='mt-2 flex items-center gap-5'>
        <Form
          className='flex items-center gap-4'
          formMethods={form}
          onSubmit={data => handleCreatePermission(data, scope)}
        >
          <div className='flex flex-col gap-2'>
            <div className='flex items-center flex-row gap-4'>
              <FormCheckbox label='View' name='can_view' />
              <FormCheckbox label='Create' name='can_create' />
              <FormCheckbox label='Edit' name='can_edit' />
              <FormCheckbox label='Delete' name='can_delete' />
            </div>
          </div>
          <Button type='submit' loading={create.isPending || edit.isPending} className='w-[70px] '>
            {permission ? 'Edit' : 'create'}
          </Button>
        </Form>

        {getPermissionsForScope(scope)?.id && (
          <DeleteConfirmation
            // disabled={!isAllowed(rules.actions.delete)}
            trigger={() => deletePermission.mutate(getPermissionsForScope(scope)?.id as number)}
            loading={deletePermission.isPending}
          />
        )}
      </div>
    </div>
  )
}

function Permission() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [userId, setUserId] = React.useState<number>()

  const {data: users, isLoading} = useQuery({
    queryKey: ['users', searchQuery],
    queryFn: () => api.users.getSearchAdmin({admin: true, search: searchQuery}),
  })

  const {
    data: permissions,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['user-permission', userId],
    queryFn: () => api.permission.getPermissionByUser({user: userId}),
    enabled: !!userId,
  })

  const onChange = (data?: number | string) => {
    setUserId(data as number)
  }

  return (
    <div className='mt-4'>
      <div className='my-8'>
        <Combobox
          value={userId}
          onChange={onChange}
          label='Admin'
          items={users}
          isLoading={isLoading}
          placeholder='Select an user'
          setSearchQuery={setSearchQuery}
          customItem={option => (
            <div className='flex items-center gap-2 flex-1'>
              <Avatar className='mr-2 w-6 h-6'>
                <AvatarImage src={option?.picture as string} />
                <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
                  {String(option?.label)?.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className='flex flex-col'>
                <span className='font-medium'> {option.label}</span>
              </div>
            </div>
          )}
        />
      </div>

      {permissions &&
        !isFetching &&
        scopes.map((item, index) => (
          <ListOfPermission
            key={index}
            scope={item}
            userId={userId}
            permissions={permissions}
            refetch={refetch}
          />
        ))}
    </div>
  )
}
