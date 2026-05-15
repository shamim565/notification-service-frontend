import {z} from 'zod'
import {CheckCircle} from 'lucide-react'
import {useMutation} from '@tanstack/react-query'
import {createFileRoute, useNavigate} from '@tanstack/react-router'

import api from '@/api'
import useZodForm from '@/hooks/useZodForm'
import {Form} from '@/components/ui/form'
import FormInput from '@/components/ui/form-input'
import RichTextEditor from '@/components/ui/rich-text-editor'
import FormCheckbox from '@/components/ui/form-checkbox'
import {Button} from '@/components/ui/button'
import FormSelect from '@/components/ui/form-select'
import {NotificationProps} from '@/api/notification.api'
import {NotFound} from '@/components/Not-found/not-found'
import FormDatetimePicker from '@/components/ui/form-datetime-picker'
import FileInput from '@/components/ui/form-file-input'

export const Route = createFileRoute('/_authenticated/notification/$templateId/edit')({
  component: EditTemplateComponent,
  loader: async ({params}) => {
    const templateId = Number(params.templateId)

    const templateData = await api.notification.getById(templateId)

    return {templateData}
  },
  errorComponent: NotFound,
})

const channelOptions = [
  {title: 'SMS', value: 'SMS'},
  {title: 'APP', value: 'APP'},
  {title: 'EMAIL', value: 'EMAIL'},
]

const triggerEvents = [
  {title: 'ANNOUNCEMENT', value: 'ANNOUNCEMENT'},
  {title: 'PROMOTIONAL', value: 'PROMOTIONAL'},
]

const templateTypes = [
  {title: 'FILE', value: 'FILE'},
  {title: 'TEXT', value: 'TEXT'},
]

const dispatchModes = [
  {title: 'BULK', value: 'BULK'},
  {title: 'SINGLE', value: 'SINGLE'},
]

const templateSchema = z.object({
  title: z.string().min(1, {message: 'Required'}),
  triggered_by: z.enum(['ADMIN', 'SYSTEM'], {
    message: 'Required',
  }),
  template: z.string().min(1, {message: 'Required'}),
  template_type: z.enum(['FILE', 'TEXT'], {
    message: 'Required',
  }),
  dispatch_mode: z.enum(['BULK', 'SINGLE'], {
    message: 'Required',
  }),
  dispatched_at: z.date().nullish(),
  channel: z.enum(['EMAIL', 'SMS', 'APP'], {
    message: 'Select channel',
  }),
  trigger_event: z.string(),
  is_active: z.boolean().default(false).optional(),
  html_file: z.instanceof(File).optional(),
})

function EditTemplateComponent() {
  const {templateId: id} = Route.useParams()
  const {templateData} = Route.useLoaderData()

  const navigate = useNavigate()

  const {setApiError, ...form} = useZodForm({
    mode: 'onChange',
    zodSchema: templateSchema,
    defaultValues: {
      title: templateData.title,
      triggered_by: templateData.triggered_by,
      template: templateData.template,
      template_type: templateData.template_type,
      dispatch_mode: templateData.dispatch_mode,
      dispatched_at: templateData.dispatched_at && new Date(templateData.dispatched_at),
      channel: templateData.channel,
      trigger_event: templateData.trigger_event,
      is_active: templateData.is_active,
    },
  })

  const {mutate, isPending} = useMutation({
    mutationFn: (data: NotificationProps) => api.notification.update({id: Number(id), ...data}),
    onSuccess: () => {
      navigate({to: '..'})
    },
    onError: setApiError,
  })

  const selectedChannel = form.watch('channel')
  const selectedType = form.watch('template_type')

  return (
    <div className='pb-10'>
      <Form formMethods={form} onSubmit={data => mutate(data)}>
        <div className='space-y-6'>
          <FormInput name='title' label='Title' placeholder='Title' />

          <div className='flex items-center gap-5'>
            <div className='flex-1'>
              <FormSelect
                name='channel'
                label='Channel'
                placeholder='Select a channel'
                options={channelOptions}
              />
            </div>
            <div className='flex-1'>
              <FormSelect
                name='trigger_event'
                label='Trigger Event'
                placeholder='Select an event'
                options={triggerEvents}
              />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='col-span'>
              <FormSelect
                name='template_type'
                label='Template Type'
                placeholder='Select a type'
                options={templateTypes}
              />
            </div>
            <div className='col-span'>
              <FormSelect
                name='dispatch_mode'
                label='Dispatch Mode'
                placeholder='Select a mode'
                options={dispatchModes}
              />
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='col-span'>
              <FormDatetimePicker name='dispatched_at' label='Shedule' />
            </div>
            <div className='col-span'></div>
          </div>

          {selectedChannel === 'SMS' ? (
            <FormInput name='template' label='SMS Template' placeholder='Enter your Message' />
          ) : selectedType === 'TEXT' ? (
            <RichTextEditor name='template' label='Template' placeholder='Enter your message' />
          ) : (
            <FileInput name='html_file' label='New HTML Template File' accept='.html' />
          )}

          <div className='flex flex-col md:flex-row items-end justify-between gap-5'>
            <div className='w-full md:flex-1'>
              <FormCheckbox label='Is Active ?' name='is_active' />
            </div>
          </div>

          <div className='flex justify-end'>
            <Button type='submit' loading={isPending} className='px-10'>
              <CheckCircle className='mr-2' /> Update
            </Button>
          </div>
        </div>
      </Form>
    </div>
  )
}
