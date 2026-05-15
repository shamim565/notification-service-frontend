import ApiBase from './ApiBase'
import {Pagination, TableParams} from './Response'

const api = new ApiBase()

export type NotificationTemplate = {
  id: number
  title: string
  template: string
  template_type: 'FILE' | 'TEXT'
  channel: 'EMAIL' | 'SMS' | 'APP'
  triggered_by: 'ADMIN' | 'SYSTEM'
  trigger_event: string
  dispatch_mode: 'BULK' | 'SINGLE'
  dispatch_state?: 'SCHEDULED' | 'RUNNING' | 'SUCCESS'
  dispatched_at?: Date | null
  is_active?: boolean
  created_at: string
  updated_at: string
}

export type SmsLog = {
  id: number
  content: NotificationTemplate
  phone_number: string
  payload: string
  status: string
  status_reason?: string
  retry: number
  created_at: Date
  updated_at: Date
  user: number
}

export type EmailLog = {
  id: number
  content: NotificationTemplate
  email: string
  payload: string
  status: string
  status_reason?: string
  track_status?: string
  retry: number
  created_at: Date
  updated_at: Date
  user: number
}

export type AppLog = {
  id: number
  content: NotificationTemplate
  payload: string
  status: string
  status_reason?: string
  created_at: Date
  updated_at: Date
  user: number
}

export type Stat = {
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | 'OPENED' | 'COMPLAINED' | 'CLICKED' | 'BOUNCED'
  count: number
}

export type SesQouta = {
  Max24HourSend: number
  MaxSendRate: number
  SentLast24Hours: number
}

export type NotificationProps = Omit<
  NotificationTemplate,
  'id' | 'created_at' | 'updated_at' | 'dispatch_state'
>

export const create = async (data: NotificationProps): Promise<NotificationTemplate> =>
  await api.post('/notifier/notifications-templates/', data)

export const deleteTemplate = async (id: number) =>
  api.delete(`notifier/notifications-templates/${id}/`)

export const getAll =
  (params: {triggered_by: string}) =>
  async (tableParams: TableParams): Promise<Pagination<NotificationTemplate>> => {
    const queryParams = {
      ...tableParams,
      ...params,
    }

    const response: Pagination<NotificationTemplate> = await api.get(
      '/notifier/notifications-templates/',
      queryParams,
    )

    return response
  }

export const getById = async (id: number): Promise<NotificationTemplate> =>
  await api.get(`/notifier/notifications-templates/${id}/`)

export const getSesQouta = async (): Promise<SesQouta> => await api.get('/notifier/ses-quota/')

export const getStatsById = async (id: number): Promise<Stat[]> =>
  await api.get<Stat[]>(`/notifier/notifications-templates/${id}/stats/`)

export const update = async ({
  id,
  ...data
}: NotificationProps & {id: number}): Promise<NotificationTemplate> =>
  await api.put(`/notifier/notifications-templates/${id}/`, data)

export const getEmailLogs = async (
  params: {content: number} & TableParams,
): Promise<Pagination<EmailLog>> => await api.get('/notifier/email-notifications/', params)

export const getSmsLogs = async (
  params: {content: number} & TableParams,
): Promise<Pagination<SmsLog>> => await api.get('/notifier/sms-notifications/', params)

export const getAppLogs = async (
  params: {content: number} & TableParams,
): Promise<Pagination<AppLog>> => await api.get('/notifier/notifications/', params)

export const uploadCsv = async (data: {
  csv: File
  id: number
  payloads: string[]
}): Promise<undefined> =>
  await api.post(`/notifier/notifications-templates/${data.id}/upload-csv/`, data, {
    formSerializer: {
      indexes: true,
    },
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

export const createFromEvent = async (data: {id: number; event: number}): Promise<undefined> =>
  await api.post(`/notifier/notifications-templates/${data.id}/create-from-event/`, data)

export const SendBulk = async (id: number): Promise<undefined> =>
  await api.post(`/notifier/notifications-templates/${id}/send_bulk/`)

export const emailNotificationReport = async (params: {
  id: number
  status?: string
  track_status?: string
}): Promise<BlobPart> =>
  await api.get(`/reports/email-notification/${params.id}`, {
    status: params.status,
    track_status: params.track_status,
  })
