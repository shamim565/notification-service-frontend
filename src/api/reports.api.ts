import ApiBase from './ApiBase'

const api = new ApiBase()

export type ID = number
export type DateTimeString = string | Date
export type ReportResponse = BlobPart | ArrayBuffer

export type SelectOption<T = ID> = {
  value: T
  label: string
  subtitle?: string
}

export interface DateRangeParams {
  from_date: DateTimeString
  to_date: DateTimeString
}

export const emailNotificationReport = async (params: {
  id: number
  status?: string
  track_status?: string
}): Promise<BlobPart> =>
  await api.get(`/reports/email-notification/${params.id}`, {
    status: params.status,
    track_status: params.track_status,
  })
