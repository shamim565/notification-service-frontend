import {z} from 'zod'
import {createFileRoute, redirect} from '@tanstack/react-router'

import {Button} from '@/components/ui/button'
import {Form} from '@/components/ui/form'
import FormInput from '@/components/ui/form-input'
import Test from '@/components/Test'
import useZodForm, {ApiErrorType} from '@/hooks/useZodForm'

export const Route = createFileRoute('/')({
  beforeLoad: async ({context}) => {
    const {authToken} = context.authentication
    if (!authToken) {
      throw redirect({to: '/login'})
    }
    if (authToken) throw redirect({to: '/dashboard'})
  },
  component: Index,
})

const schema = z.object({
  username: z.string().min(2, {
    message: 'Username must be at least 2 characters.',
  }),
  password: z.string().min(12, {
    message: 'Password must be at least 12 characters.',
  }),
})

export type RegisterFields = z.infer<typeof schema>

function Index() {
  const {setApiError, ...form} = useZodForm<RegisterFields>({
    mode: 'onChange',
    zodSchema: schema,
  })
  return (
    <div className='p-2'>
      <h3 className='text-fuchsia-500'>Welcome Home!</h3>

      <Test />
      <Button className='mt-3 bg-sky-500 hover:bg-sky-600' size='lg'>
        Clicked me
      </Button>
      <br />

      <div>
        <Form
          formMethods={form}
          onSubmit={() =>
            setApiError({
              username: ['set backend error'],
            } as unknown as ApiErrorType)
          }
        >
          <FormInput name='username' label='name' />
          <FormInput name='password' label='Password' type='password' />
          <Button className='mt-3 ' size='lg' type='submit'>
            submit
          </Button>
        </Form>
      </div>
    </div>
  )
}
