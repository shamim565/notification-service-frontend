import z from 'zod'
import {useMutation} from '@tanstack/react-query'
import {Link, useRouter} from '@tanstack/react-router'

import api from '@/api'
import {Button} from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {Form} from '@/components/ui/form'
import FormInput from '@/components/ui/form-input'
import useZodForm from '@/hooks/useZodForm'
import {User} from '@/api/users.api'
import FormRadioGroup from '@/components/ui/form-radio-group'
import FormDatetimePicker from '@/components/ui/form-datetime-picker'
import {formatDate} from '@/lib/helper'
import FormTextarea from '@/components/ui/form-textarea'
import FileInput from '@/components/ui/form-file-input'

const schema = z.object({
  name: z.string().min(1, {message: 'Name is required'}),
  address: z.string(),
  gender: z
    .enum(['MALE', 'FEMALE'], {
      required_error: 'Select a gender',
    })
    .nullable(),
  date_of_birth: z.date().optional(),
  picture: z.instanceof(File).optional(),
})

export type UpdatedUserField = z.infer<typeof schema>

type EditUserProps = {
  user: User
  id: number
  disabled: boolean
}

const EditUser = ({user, id, disabled}: EditUserProps) => {
  const router = useRouter()
  const {setApiError, ...form} = useZodForm({
    mode: 'onChange',
    zodSchema: schema,
    defaultValues: {
      name: user.name,
      address: user.address,
      date_of_birth: user.date_of_birth ? new Date(user.date_of_birth) : undefined,
      gender: user.gender,
    },
  })

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: (props: UpdatedUserField) =>
      api.users.updateUser({
        id: id,
        ...props,
        date_of_birth: props.date_of_birth
          ? formatDate(props.date_of_birth, 'YYYY-MM-DD')
          : undefined,
      }),
    onSuccess: () => {
      router.invalidate()
    },
    onError: setApiError,
  })

  const radioOptions = [
    {
      value: 'MALE',
      title: 'MALE',
    },
    {
      value: 'FEMALE',
      title: 'FEMALE',
    },
  ]

  return (
    <Dialog>
      <DialogTrigger disabled={disabled} asChild>
        <Button
          disabled={disabled}
          onClick={() => reset()}
          className='text-black bg-white hover:bg-primary hover:text-white'
        >
          Edit User
        </Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md overflow-auto max-h-screen'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>User Updated Successfully!</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Update User</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={data => mutate(data)}>
              <div className='flex flex-col gap-4'>
                <FileInput name='picture' label='Picture' />
                {user.picture && (
                  <div className='flex items-center gap-2 text-gray-500'>
                    <span>Currently:</span>
                    <Link
                      className='text-blue-500 text-[14px]'
                      target='_blank'
                      to={user.picture}
                      title={user.picture}
                    >
                      {`...${user.picture.slice(-15)}`}
                    </Link>
                  </div>
                )}
                <FormInput name='name' label='Name' placeholder='Name' />
                <FormTextarea name='address' label='Address' placeholder='Address' />
                <FormRadioGroup name='gender' label='Gender' options={radioOptions} />
                <FormDatetimePicker name='date_of_birth' label='Date Of Birth' granularity='day' />
                {/* {error && <p className='text-sm text-red-500'>{error.message}</p>} */}
                <Button type='submit' loading={isPending}>
                  Submit
                </Button>
              </div>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default EditUser
