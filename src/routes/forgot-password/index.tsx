import z from 'zod'
import {createFileRoute, redirect} from '@tanstack/react-router'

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

const schema = z.object({
  email: z.string().min(1, {
    message: 'Email is required',
  }),
})

export type LoginFields = z.infer<typeof schema>

const ForgotPasswordForm = () => {
  const {setApiError, ...form} = useZodForm<LoginFields>({
    mode: 'onChange',
    zodSchema: schema,
  })
  return (
    <div className='flex justify-center min-h-screen items-center'>
      <Form
        formMethods={form}
        onSubmit={() => {
          setApiError({
            password: ['set backend error'],
          } as unknown as ApiErrorType)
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
            <CardTitle>Forgot Password?</CardTitle>
            <CardDescription>
              Enter your email so that we can send a verification code
            </CardDescription>
          </CardHeader>
          <CardContent className='pt-6'>
            <div className='grid w-full items-center gap-4'>
              <div className='flex flex-col space-y-4'>
                <FormInput name='email' label='Email' className='bg-white shadow-none' />
              </div>
            </div>
          </CardContent>
          <CardFooter className='flex justify-center pb-16'>
            <Button className='w-full'>Submit</Button>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}

export const Route = createFileRoute('/forgot-password/')({
  beforeLoad: async ({context}) => {
    const {authToken} = context.authentication
    if (authToken) throw redirect({to: '/dashboard'})
  },
  component: ForgotPasswordForm,
})
