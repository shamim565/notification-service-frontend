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
import {Form, FormControl, FormField, FormItem, FormLabel} from '@/components/ui/form'
import FormInput from '@/components/ui/form-input'
import useZodForm from '@/hooks/useZodForm'
import {Instructor} from '@/api/users.api'
import {Input} from '@/components/ui/input'
import FormTextarea from '@/components/ui/form-textarea'

const schema = z.object({
  picture: z.instanceof(File).optional(),
  linkedin_link: z
    .string()
    .url({message: 'Invalid link URL'})
    .or(z.literal(''))
    .transform(v => (v === '' ? null : v))
    .nullable(),
  signature: z
    .instanceof(File)
    .optional()
    .nullable()
    .refine(
      file => {
        if (!file) return true
        const validExtensions = ['image/png', 'image/jpeg', 'image/webp', 'image/jpg']
        return validExtensions.includes(file.type)
      },
      {
        message: 'File must be a PNG, JPG, or WEBP image',
      },
    )
    .refine(
      file => {
        if (!file) return true

        return new Promise<boolean>(resolve => {
          const img = new Image()
          img.onload = () => {
            resolve(img.width === 180 && img.height === 60)
          }
          img.onerror = () => resolve(false)
          img.src = URL.createObjectURL(file)
        })
      },
      {
        message: 'Image must be exactly 180x60 pixels',
      },
    ),
  about: z.string(),
  current_workplace: z.string(),
  current_designation: z.string(),
  user: z.coerce.number(),
})

export type UpdatedUserField = z.infer<typeof schema>

type EditInstructorProps = {
  instructor: Instructor
  id: number
  disabled: boolean
}

const EditInstructor = ({instructor, id, disabled}: EditInstructorProps) => {
  const router = useRouter()
  const {setApiError, ...form} = useZodForm({
    mode: 'onChange',
    zodSchema: schema,
    defaultValues: {
      about: instructor.about,
      current_workplace: instructor.current_workplace,
      current_designation: instructor.current_designation,
      user: instructor.user,
    },
  })

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: (props: UpdatedUserField) =>
      api.users.updateInstructor({
        id: id,
        ...props,
      }),
    onSuccess: () => {
      router.invalidate()
    },
    onError: setApiError,
  })

  return (
    <Dialog>
      <DialogTrigger disabled={disabled} asChild>
        <Button disabled={disabled} onClick={() => reset()}>
          Edit Instructor
        </Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md overflow-auto max-h-screen'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>Instructor Updated Successfully!</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Update Instructor</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={data => mutate(data)}>
              <div className='flex flex-col gap-4'>
                <FormField
                  control={form.control}
                  name='picture'
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Picture</FormLabel>
                      <FormControl>
                        <Input
                          type='file'
                          ref={field.ref}
                          onChange={event => {
                            const file = event.target.files && event.target.files[0]
                            field.onChange(file)
                          }}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                {instructor?.picture && (
                  <div className='flex items-center gap-2 text-gray-500'>
                    <span>Currently:</span>
                    <Link
                      className='text-blue-500 text-[14px]'
                      target='_blank'
                      to={instructor.picture}
                      title={instructor.picture}
                    >
                      {`...${instructor?.picture?.slice(-15)}`}
                    </Link>
                  </div>
                )}
                <FormField
                  control={form.control}
                  name='signature'
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Signature</FormLabel>
                      <FormControl>
                        <Input
                          type='file'
                          ref={field.ref}
                          onChange={event => {
                            const file = event.target.files && event.target.files[0]
                            field.onChange(file)
                          }}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <p className='text-xs text-gray-400 -mt-2'>
                  Signature must be exactly 180x60 pixels
                </p>
                {instructor.signature && (
                  <div className='flex items-center gap-2 text-gray-500 -mt-2'>
                    <span>Currently:</span>
                    <Link
                      className='text-blue-500 text-[14px]'
                      target='_blank'
                      to={instructor.signature}
                      title={instructor.signature}
                    >
                      {`...${instructor.signature?.slice(-15)}`}
                    </Link>
                  </div>
                )}
                <FormTextarea name='about' placeholder='About' label='About' />
                <FormInput
                  name='linkedin_link'
                  label='Linkedin Link'
                  placeholder='Enter Linkedin Profile URL'
                />
                <FormInput name='current_workplace' label='Workplace' placeholder='Workplace' />
                <FormInput
                  name='current_designation'
                  label='Designation'
                  placeholder='Designation'
                />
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

export default EditInstructor
