import {Pen} from 'lucide-react'
import z from 'zod'
import {useMutation} from '@tanstack/react-query'
import {useRouter} from '@tanstack/react-router'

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
import FormTextarea from '@/components/ui/form-textarea'
import FormDatetimePicker from '@/components/ui/form-datetime-picker'
import {formatDate} from '@/lib/helper'
import {Experience} from '@/api/users.api'

const schema = z.object({
  company_name: z.string().min(1, {message: 'Company name is required'}),
  role: z.string().min(1, {message: 'Role is required'}),
  start_date: z.date().optional(),
  end_date: z.date().optional(),
  description: z.string().min(1, {message: 'Description is required'}),
  company_website: z.string().url({message: 'Invalid URL'}),
})

export type NewUserField = z.infer<typeof schema>

type EditExperienceProps = {
  disabled: boolean
  experience: Experience
}

const EditExperience = ({experience, disabled}: EditExperienceProps) => {
  const router = useRouter()

  const {setApiError, ...form} = useZodForm<NewUserField>({
    mode: 'onChange',
    zodSchema: schema,
    defaultValues: {
      company_name: experience.company_name,
      role: experience.role,
      start_date: experience.start_date ? new Date(experience.start_date) : undefined,
      end_date: experience.end_date ? new Date(experience.end_date) : undefined,
      description: experience.description,
      company_website: experience.company_website,
    },
  })

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: api.users.editExperience,
    onSuccess: () => {
      router.invalidate()
    },
    onError: setApiError,
  })

  const handleFormSubmit = (data: NewUserField) => {
    const updatedData = {
      ...data,
      id: experience.id,
      start_date: data.start_date ? formatDate(data.start_date, 'YYYY-MM-DD') : undefined,
      end_date: data.end_date ? formatDate(data.end_date, 'YYYY-MM-DD') : undefined,
    }
    mutate(updatedData)
  }

  return (
    <Dialog>
      <DialogTrigger disabled={disabled} asChild>
        <Button disabled={disabled} variant='ghost' onClick={() => reset()} size='icon'>
          <Pen />
        </Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md overflow-auto max-h-screen'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>Experience Updated Successfully!</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Edit Experience</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={handleFormSubmit}>
              <div className='flex flex-col gap-4'>
                <FormInput name='company_name' label='Company Name' placeholder='Company Name' />
                <FormInput name='role' label='Role' placeholder='Role' />
                <div className='flex justify-between gap-4'>
                  <div className='w-full'>
                    <FormDatetimePicker name='start_date' label='Start Date' granularity='day' />
                  </div>
                  <div className='w-full'>
                    <FormDatetimePicker name='end_date' label='End Date' granularity='day' />
                  </div>
                </div>
                <FormTextarea name='description' label='Description' placeholder='Description' />

                <FormInput
                  name='company_website'
                  label='Company Website'
                  placeholder='Company Website'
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

export default EditExperience
