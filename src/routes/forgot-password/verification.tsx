import {z} from 'zod'
import {createFileRoute, redirect} from '@tanstack/react-router'

import {Card, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form'
import {InputOTP, InputOTPGroup, InputOTPSlot} from '@/components/ui/input-otp'
import useZodForm from '@/hooks/useZodForm'

const schema = z.object({
  otp: z
    .string({
      message: 'Verification code is required',
    })
    .min(6, {
      message: 'Verification code must be 6 characters',
    }),
})

export type LoginFields = z.infer<typeof schema>

export function EmailVerificationForm() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {setApiError, ...form} = useZodForm<LoginFields>({
    mode: 'onChange',
    zodSchema: schema,
  })
  function onSubmit(data: LoginFields) {
    // eslint-disable-next-line no-console
    console.log('', data)
  }

  return (
    <div className='flex justify-center min-h-screen items-center'>
      <Form formMethods={form} onSubmit={onSubmit}>
        <Card className='w-[350px] md:w-[400px] bg-secondary md:px-8'>
          <CardHeader className='text-center'>
            <div className='flex justify-center'>
              <img
                src={'/app-logo.png'}
                alt='Deadline Digital'
                className='w-[140px] h-auto object-contain mb-4'
              />
            </div>
            <CardTitle>Please check your email</CardTitle>
            <CardDescription>
              We've sent you a verification code to <b>example@gmail.com</b>
            </CardDescription>
          </CardHeader>
          <div className='flex justify-center text-center mb-6'>
            <FormField
              control={form.control}
              name='otp'
              render={({field}) => (
                <FormItem>
                  <FormLabel>Verification code</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <CardFooter className='flex justify-center pb-16'>
            <Button type='submit' className='w-full'>
              Submit
            </Button>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}

export const Route = createFileRoute('/forgot-password/verification')({
  beforeLoad: async ({context}) => {
    const {authToken} = context.authentication
    if (authToken) throw redirect({to: '/dashboard'})
  },
  component: EmailVerificationForm,
})
