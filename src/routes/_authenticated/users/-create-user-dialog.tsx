import z from 'zod'
import {useMutation} from '@tanstack/react-query'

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
import FormRadioGroup from '@/components/ui/form-radio-group'
import FileInput from '@/components/ui/form-file-input'
import FormDatetimePicker from '@/components/ui/form-datetime-picker'
import {formatDate} from '@/lib/helper'

const schema = z
  .object({
    name: z.string().min(1, {message: 'Name is required'}),
    email: z.string().email({message: 'Invalid email format'}),
    phone_number: z.string().min(1, {message: 'Phone number is required'}),
    address: z.string().optional(),
    gender: z.enum(['MALE', 'FEMALE']).optional(),
    date_of_birth: z.date().optional(),
    password: z.string().min(6, {message: 'Password must be at least 6 characters'}),
    confirm_password: z.string().min(6, {message: 'Confirm Password is required'}),
    picture: z.instanceof(File).optional(),
  })
  .refine(data => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ['confirm_password'],
  })

export type NewUserField = z.infer<typeof schema>

const CreateUserDialog = ({disabled}: {disabled: boolean}) => {
  const {setApiError, ...form} = useZodForm<NewUserField>({
    mode: 'onChange',
    zodSchema: schema,
  })

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: api.users.create,
    onSuccess: () => {
      form.reset()
    },
    onError: setApiError,
  })

  const handleFormSubmit = (data: NewUserField) => {
    const updatedData = {
      ...data,
      date_of_birth: data.date_of_birth ? formatDate(data.date_of_birth, 'YYYY-MM-DD') : undefined,
    }
    mutate(updatedData)
  }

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
        <Button>Create User</Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md overflow-auto max-h-screen'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>
              User <b>{data.email}</b> Created Successfully!
            </p>
            <Button onClick={() => reset()} variant={'outline'} className='mt-4'>
              Create Another User
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Create New User</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={handleFormSubmit}>
              <div className='flex flex-col gap-4'>
                <FormInput name='name' label='Name' placeholder='Name' />
                <div className='flex justify-between gap-4'>
                  <div className='w-full'>
                    <FormInput name='email' label='Email' placeholder='Email' className='' />
                  </div>
                  <div className='w-full'>
                    <FormInput name='phone_number' label='Phone' placeholder='Phone' className='' />
                  </div>
                </div>

                <FormRadioGroup name='gender' label='Gender' options={radioOptions} />
                <FormDatetimePicker name='date_of_birth' label='Date Of Birth' granularity='day' />

                <FileInput name='picture' label='Picture' />

                <FormInput
                  name='password'
                  label='Password'
                  placeholder='Password'
                  type='password'
                />
                <FormInput
                  name='confirm_password'
                  label='Confirm Password'
                  placeholder='Confirm Password'
                  type='password'
                />

                <Button type='submit' loading={isPending} className='w-full mt-4'>
                  Save
                </Button>
              </div>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default CreateUserDialog
