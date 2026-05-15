import z from 'zod'
import {useMutation} from '@tanstack/react-query'
import {createFileRoute, redirect, Link, useRouter} from '@tanstack/react-router'

import api from '@/api'
import {Form} from '@/components/ui/form'
import {Button} from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import useZodForm, {ApiErrorType} from '@/hooks/useZodForm'
import FormInput from '@/components/ui/form-input'
import useAuthToken from '@/hooks/useAuthToken'
import useProfile from '@/hooks/useProfile'
import {LoginResponse} from '@/api/auth.api'

const schema = z.object({
  username: z.string().min(1, {
    message: 'Username is required',
  }),
  password: z.string().min(1, {
    message: 'Password is required',
  }),
})

export const Route = createFileRoute('/login/')({
  beforeLoad: async ({context}) => {
    const {authToken} = context.authentication
    if (authToken) throw redirect({to: '/dashboard'})
  },
  component: LoginForm,
})

export type LoginFields = z.infer<typeof schema>

function LoginForm() {
  const {setApiError, ...form} = useZodForm<LoginFields>({
    mode: 'onChange',
    zodSchema: schema,
  })

  const router = useRouter()
  const {setAuthToken} = useAuthToken()
  const {setProfile} = useProfile()

  const {mutate, isPending, error} = useMutation<LoginResponse, ApiErrorType, LoginFields>({
    mutationFn: api.auth.login,
    onSuccess: ({user, access}) => {
      setProfile(user)
      setAuthToken(access)
      router.invalidate()
    },
    onError: err => {
      setApiError(err as unknown as ApiErrorType)
    },
  })

  return (
    <div className='flex justify-center min-h-screen items-center'>
      <Form
        formMethods={form}
        onSubmit={(data: LoginFields) => {
          mutate(data)
        }}
      >
        <Card className='w-[350px] md:w-[400px] bg-secondary md:px-8'>
          <CardHeader className='text-center'>
            <div className='flex justify-center'>
              <img
                src={'/app-logo.png'}
                alt='Deadline Digital'
                className='w-[140px] h-auto object-contain mb-4'
              />
            </div>
            <CardTitle>Deadline Digital Admin</CardTitle>
            <CardDescription>Login with your username & password</CardDescription>
          </CardHeader>
          <CardContent className='pt-6'>
            <div className='grid w-full items-center gap-4'>
              <div className='flex flex-col space-y-3'>
                <FormInput name='username' label='Username' className='bg-white shadow-none' />
                <FormInput
                  name='password'
                  label='Password'
                  type='password'
                  className='bg-white shadow-none'
                />
              </div>
            </div>
            {error && <div className='text-red-500 text-sm pt-2'>{error.message}</div>}
          </CardContent>
          <CardFooter className='flex flex-col justify-between pb-12 gap-2'>
            <Button loading={isPending} className='w-full'>
              Login
            </Button>
            <Link
              to='/forgot-password'
              params={{somewhereId: 'baz'}}
              className='text-sm text-primary underline'
            >
              Forgot Password?
            </Link>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}
