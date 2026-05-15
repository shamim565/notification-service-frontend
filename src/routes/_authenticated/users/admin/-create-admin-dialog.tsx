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
import FromSelect from '@/components/ui/form-select'
import FormRadioGroup from '@/components/ui/form-radio-group'
import FileInput from '@/components/ui/form-file-input'

const schema = z.object({
  name: z.string().min(1, {message: 'Name is required'}),
  email: z.string().email({message: 'Invalid email format'}),
  phone_number: z.string().optional(),
  address: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE']).optional(),
  password: z.string().min(6, {message: 'Password must be at least 6 characters'}),
  picture: z.instanceof(File).optional(),
  role: z.enum(['SUPPORT_ADMIN', 'EDITOR_ADMIN'], {
    required_error: 'Select a role',
  }),
})

export type NewUserField = z.infer<typeof schema>

const CreateAdminDialog = ({disabled}: {disabled: boolean}) => {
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

  const options = [
    {
      value: 'SUPPORT_ADMIN',
      title: 'SUPPORT ADMIN',
    },
    {
      value: 'EDITOR_ADMIN',
      title: 'EDITOR ADMIN',
    },
  ]

  const roleMapping: Record<string, string> = {
    SUPPORT_ADMIN: '1',
    EDITOR_ADMIN: '2',
  }

  const handleFormSubmit = (data: NewUserField) => {
    const transformedData = {
      ...data,
      role: roleMapping[data.role],
    }

    mutate(transformedData)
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
        <Button>Create Admin</Button>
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
              <DialogTitle>Create New Admin</DialogTitle>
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
                <FormInput name='address' label='Address' placeholder='Address' />
                <FormRadioGroup name='gender' label='Gender' options={radioOptions} />
                <FileInput name='picture' label='Picture' type='file' />

                <FromSelect name='role' label='Role' options={options} placeholder='Select Role' />

                <FormInput
                  name='password'
                  label='Password'
                  placeholder='Password'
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

export default CreateAdminDialog
