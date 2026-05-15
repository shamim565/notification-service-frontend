import z from 'zod'
import {useMutation, useQuery} from '@tanstack/react-query'
import {useState} from 'react'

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
import FileInput from '@/components/ui/form-file-input'
import GenericCombobox from '@/components/ui/form-combobox'
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar'
import FormTextarea from '@/components/ui/form-textarea'

const schema = z.object({
  user: z.number({
    required_error: 'Please select an User',
  }),
  linkedin_link: z
    .string()
    .url({message: 'Invalid link URL'})
    .or(z.literal(''))
    .transform(v => (v === '' ? null : v))
    .nullable(),

  about: z.string().min(1, 'About is required.'),
  current_workplace: z.string().min(1, 'Current Workplace is required'),
  current_designation: z.string().min(1, 'Current Designation is required'),

  picture: z.instanceof(File).refine(
    files => {
      const validExtensions = ['image/png', 'image/jpeg', 'image/webp', 'image/jpg']
      return validExtensions.includes(files?.type)
    },
    {
      message: 'File must be a PNG, JPG, or WEBP image',
    },
  ),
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
})

export type NewInstructorField = z.infer<typeof schema>

const CreateInstructorDialog = ({disabled}: {disabled: boolean}) => {
  const {setApiError, ...form} = useZodForm<NewInstructorField>({
    mode: 'onChange',
    zodSchema: schema,
  })

  const [searchQuery, setSearchQuery] = useState('')

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: api.users.createInstructors,
    onSuccess: () => {
      form.reset()
    },
    onError: setApiError,
  })

  const {data: users, isLoading} = useQuery({
    queryKey: ['users', searchQuery],
    queryFn: () => api.users.getUserByQuery({search: searchQuery}),
  })

  const handleFormSubmit = (data: z.infer<typeof schema>) => {
    mutate(data)
  }

  return (
    <Dialog>
      <DialogTrigger disabled={disabled} asChild>
        <Button>Create Instructor</Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md overflow-auto max-h-screen'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />

            <Button onClick={() => reset()} variant={'outline'} className='mt-4'>
              Create Another Instructor
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Create New Instructor</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={handleFormSubmit}>
              <div className='flex flex-col gap-4'>
                <div className='w-full md:flex-1'>
                  <GenericCombobox
                    name='user'
                    label='Select User'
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

                        <div className='flex flex-col items-start'>
                          <span className='font-medium'> {option.label}</span>
                          {option.subtitle && (
                            <span className='text-muted-foreground text-sm'>{option.subtitle}</span>
                          )}
                        </div>
                      </div>
                    )}
                  />
                </div>
                <FileInput name='picture' label='Picture' />
                <FileInput name='signature' label='Signature' />
                <p className='text-xs text-gray-400 -mt-2'>
                  Signature must be exactly 180x60 pixels
                </p>
                <FormTextarea name='about' label='About' placeholder='About' />
                <FormInput
                  name='linkedin_link'
                  label='Linkedin Link'
                  placeholder='Enter Linkedin Profile URL'
                />
                <FormInput
                  name='current_workplace'
                  label='Current Workplace'
                  placeholder='Current Workplace'
                />
                <FormInput
                  name='current_designation'
                  label='Current Designation'
                  placeholder='Current Designation'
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

export default CreateInstructorDialog
