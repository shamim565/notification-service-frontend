import {z} from 'zod'
import {createFileRoute, useNavigate, redirect} from '@tanstack/react-router'
import {useMutation} from '@tanstack/react-query'
import {CheckCircle} from 'lucide-react'
import {useEffect} from 'react'

import api from '@/api'
import useZodForm from '@/hooks/useZodForm'
import {Form} from '@/components/ui/form'
import FormInput from '@/components/ui/form-input'
import RichTextEditor from '@/components/ui/rich-text-editor'
import FormCheckbox from '@/components/ui/form-checkbox'
import {Button} from '@/components/ui/button'
import FormSelect from '@/components/ui/form-select'
import FileInput from '@/components/ui/form-file-input'
import FormDatetimePicker from '@/components/ui/form-datetime-picker'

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
  template: z.string().min(1, {message: 'Required'}),
  template_type: z.enum(['FILE', 'TEXT'], {
    message: 'Required',
  }),
  dispatch_mode: z.enum(['BULK', 'SINGLE'], {
    message: 'Required',
  }),
  dispatched_at: z.date().optional(),
  channel: z.enum(['EMAIL', 'SMS', 'APP'], {
    message: 'Required',
  }),
  trigger_event: z.string().min(1, {message: 'Required'}),
  is_active: z.boolean().default(false).optional(),
  html_file: z.instanceof(File).optional(),
})

export const Route = createFileRoute(
  '/_authenticated/notification/manual-notification/create-template',
)({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('notifications')) throw redirect({to: '/unauthorized'})
  },
  component: CreateTemplate,
})

function CreateTemplate() {
  const navigate = useNavigate()
  // const [htmlFileContent, setHtmlFileContent] = useState<string | null>(null)
  const {setApiError, ...form} = useZodForm({
    mode: 'onChange',
    zodSchema: templateSchema,
  })

  const {mutate, isPending} = useMutation({
    mutationFn: api.notification.create,
    onSuccess: () => {
      form.reset()
      navigate({to: '..'})
    },
    onError: setApiError,
  })

  const parseHtmlFile = async (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = event => {
        const content = event.target?.result as string
        resolve(content)
      }
      reader.onerror = error => {
        reject(error)
      }
      reader.readAsText(file)
    })

  const selectedChannel = form.watch('channel')
  const selectedType = form.watch('template_type')
  const htmlFile = form.watch('html_file')

  useEffect(() => {
    const handleFileUpload = async () => {
      if (selectedChannel === 'SMS') {
        form.setValue('template_type', 'TEXT')
      }
      if (htmlFile) {
        try {
          const content = await parseHtmlFile(htmlFile)
          // setHtmlFileContent(content)

          form.setValue('template', content)
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('Error parsing HTML file:', error)
        }
      }
    }

    handleFileUpload()
  }, [htmlFile, form, selectedChannel])

  const handleSubmit = (data: z.infer<typeof templateSchema>) => {
    const {...submitData} = data
    mutate({...submitData, triggered_by: 'ADMIN'})
  }

  return (
    <div className='pb-10'>
      <Form formMethods={form} onSubmit={handleSubmit}>
        <div className='space-y-6'>
          <FormInput name='title' label='Title' placeholder='Title' />

          <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            <div className='col-span'>
              <FormSelect
                name='channel'
                label='Channel'
                placeholder='Select a channel'
                options={channelOptions}
              />
            </div>
            <div className='col-span'>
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
                disabled={selectedChannel === 'SMS'}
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
            <FileInput name='html_file' label='HTML Template File' accept='.html' />
          )}

          <div className='flex flex-col md:flex-row items-end justify-between gap-5'>
            <div className='w-full md:flex-1'>
              <FormCheckbox label='Is Active ?' name='is_active' />
            </div>
          </div>

          <div className='flex justify-end'>
            <Button type='submit' loading={isPending} className='px-10'>
              <CheckCircle className='mr-2' /> Create
            </Button>
          </div>
        </div>
      </Form>
    </div>
  )
}

export default CreateTemplate
