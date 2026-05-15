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
import {Education} from '@/api/users.api'

const schema = z.object({
  name: z.string().min(1, {message: 'Name is required'}),
  education_level: z.string().min(1, {message: 'Education level is required'}),
  subject: z.string().min(1, {message: 'Subject is required'}),
  start_date: z.date().optional(),
  end_date: z.date().optional(),
  grade: z.string().min(1, {message: 'Grade is required'}),
  activities: z.string().min(1, {message: 'Activities is required'}),
  description: z.string().min(1, {message: 'Description is required'}),
})

export type NewUserField = z.infer<typeof schema>

type EditEducationProps = {
  disabled: boolean
  education: Education
}

const EditEducation = ({education, disabled}: EditEducationProps) => {
  const router = useRouter()

  const {setApiError, ...form} = useZodForm({
    mode: 'onChange',
    zodSchema: schema,
    defaultValues: {
      name: education.name,
      education_level: education.education_level,
      subject: education.subject,
      start_date: education.start_date ? new Date(education.start_date) : undefined,
      end_date: education.end_date ? new Date(education.end_date) : undefined,
      grade: education.grade,
      activities: education.activities,
      description: education.description,
    },
  })

  const {mutate, isPending, reset, data} = useMutation({
    mutationFn: api.users.editEducation,
    onSuccess: () => {
      router.invalidate()
    },
    onError: setApiError,
  })

  const handleFormSubmit = (data: NewUserField) => {
    const updatedData = {
      ...data,
      id: education.id,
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
            <p className='text-lg'>Education Updated Successfully!</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Edit Education</DialogTitle>
            </DialogHeader>
            <Form formMethods={form} onSubmit={handleFormSubmit}>
              <div className='flex flex-col gap-4'>
                <FormInput name='name' label='Name' placeholder='Name' />
                <FormInput
                  name='education_level'
                  label='Education Level'
                  placeholder='Education Level'
                />
                <FormInput name='subject' label='Subject' placeholder='Subject' />
                <div className='flex justify-between gap-4'>
                  <div className='w-full'>
                    <FormDatetimePicker name='start_date' label='Start Date' granularity='day' />
                  </div>
                  <div className='w-full'>
                    <FormDatetimePicker name='end_date' label='End Date' granularity='day' />
                  </div>
                </div>
                <FormInput name='grade' label='Grade' placeholder='Grade' />
                <FormInput name='activities' label='Activities' placeholder='Activities' />
                <FormTextarea name='description' label='Description' placeholder='Description' />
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

export default EditEducation
