import React from 'react'
import {createFileRoute, Link, redirect, useNavigate, useSearch} from '@tanstack/react-router'
import {useMutation, useQuery} from '@tanstack/react-query'

import api from '@/api'
import type {Stat} from '@/api/notification.api'
import {NotFound} from '@/components/Not-found/not-found'
import {CardContent} from '@/components/ui/card'
import {formatDate} from '@/lib/helper'
import {DataTable, TableRef} from '@/components/ui/table/data-table'
import {usePermission} from '@/hooks/usePermission'
import {Button} from '@/components/ui/button'
import FileInput from '@/components/ui/file-input'
import {TagsInput} from '@/components/ui/tags-input'
import {DeleteConfirmation} from '@/components/ui/delete-confirmation'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {appColumns, emailColumns, smsColumns} from './-logs.table.config'
import {ContentDialog} from './-content-dialog'
import {BulkSendModal} from './-confirm-bulk-send'
import {ExportCSVModal} from './-export-csv-confirm'

export const Route = createFileRoute('/_authenticated/notification/$templateId/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('notifications')) throw redirect({to: '/unauthorized'})
  },
  component: NotificationDetails,
  loader: async ({params}) => {
    const templateId = Number(params.templateId)
    const template = await api.notification.getById(templateId)

    return {template}
  },
  errorComponent: NotFound,
})

function NotificationDetails() {
  const {isAllowed} = usePermission('notifications')
  const {template} = Route.useLoaderData()
  const tableRef: TableRef = React.useRef(null)
  const [statusFilter, setStatusFilter] = React.useState<string | undefined>()
  const [trackStatusFilter, setTrackStatusFilter] = React.useState<string | undefined>()
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [payloads, setPayloads] = React.useState<string[]>([])
  const navigate = useNavigate()

  const search = useSearch({from: '/_authenticated/notification/$templateId/'})
  const type = (search as {type?: string}).type

  const stats = useQuery({
    queryKey: ['stats', template.id],
    queryFn: () => api.notification.getStatsById(template.id),
  })

  const uploadCsv = useMutation({
    mutationFn: api.notification.uploadCsv,
    onSuccess: () => {
      tableRef.current?.refetch()
      setSelectedFile(null)
    },
  })

  const deleteTemplate = useMutation({
    mutationFn: api.notification.deleteTemplate,
    onSuccess: () => {
      navigate({to: '/notification/manual-notification'})
    },
  })

  return (
    <div className='py-4 '>
      <div className='flex flex-col md:flex-row gap-4'>
        <div className='flex-1 overflow-hidden border rounded-md'>
          <div className='bg-gray-50/70 px-5 py-4'>
            <div className='flex flex-col'>
              <span className='text-base font-semibold text-gray-700 text-wrap mb-2'>
                {template.title}
              </span>
              <span className='text-sm text-gray-400'>{formatDate(template.updated_at)}</span>
            </div>
            <div className='flex items-center justify-end space-x-2'>
              <div className='flex gap-2'>
                <Link
                  className={`flex items-center ${isAllowed('can_edit') ? 'bg-primary hover:bg-primary/90' : 'bg-gray-400'} text-sm text-primary-foreground rounded-md shadow  h-9 px-4 py-2`}
                  disabled={!isAllowed('can_edit')}
                  to={`/notification/${template.id}/edit`}
                >
                  Edit
                </Link>
                {template.triggered_by === 'ADMIN' &&
                  template.dispatch_state !== 'SUCCESS' &&
                  template.dispatch_state !== 'RUNNING' && (
                    <DeleteConfirmation
                      disabled={!isAllowed('can_delete')}
                      trigger={() => deleteTemplate.mutate(Number(template.id))}
                      loading={deleteTemplate.isPending}
                    />
                  )}
              </div>
            </div>
          </div>

          <CardContent className='p-5 space-y-3'>
            <div className='flex justify-between my-2'>
              <span className='text-sm'>Status</span>
              <span className=' text-gray-500 text-sm'>
                {template.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <hr />
            <div className='flex justify-between my-2'>
              <span className='text-sm'>Channel</span>
              <span className=' text-gray-500 text-sm'>{template.channel}</span>
            </div>
            <hr />
            <div className='flex justify-between my-2'>
              <span className='text-sm'>Trigger Event</span>
              <span className=' text-gray-500 text-sm'>{template.trigger_event}</span>
            </div>
            <hr />
            {template.dispatch_state && (
              <>
                <div className='flex justify-between my-2'>
                  <span className='text-sm'>Dispatch State</span>
                  <span className=' text-gray-500 text-sm'>{template.dispatch_state}</span>
                </div>
                <hr />
              </>
            )}
            {template.dispatched_at && (
              <>
                <div className='flex justify-between my-2'>
                  <span className='text-sm'>Dispatched At</span>
                  <span className=' text-gray-500 text-sm'>
                    {formatDate(template.dispatched_at)}
                  </span>
                </div>
                <hr />
              </>
            )}

            <ContentDialog content={template.template} type={template.template_type} />
          </CardContent>
        </div>
        {template.triggered_by === 'ADMIN' && template.channel !== 'APP' && (
          <div className='flex-1 border rounded-md p-4'>
            <h3 className='text-sm font-semibold mb-4'>Upload CSV</h3>
            <div className='w-full md:flex-1 mb-4'>
              <FileInput name='thumbnail' label='CSV' onFileChange={setSelectedFile} />
            </div>
            <TagsInput
              value={payloads}
              onValueChange={setPayloads}
              placeholder='Add Column Name'
              className='mt-1'
              label='Payloads (Column headings of the CSV)'
            />
            <span className='text-red-500'>{uploadCsv.error?.message}</span>
            <div className='pt-8 flex justify-end'>
              <Button
                disabled={!isAllowed('can_edit')}
                onClick={() => {
                  uploadCsv.mutate({csv: selectedFile!, id: template.id, payloads: payloads})
                }}
                loading={uploadCsv.isPending}
              >
                Upload CSV
              </Button>
            </div>
          </div>
        )}
      </div>
      {stats.data && stats.data.length > 0 && (
        <div className='mb-4 mt-8'>
          <span>Log Stats</span>
          <div className='flex flex-wrap gap-3 mt-4'>
            {stats.data.map((item, index) => {
              const colors: Record<Stat['status'], {bg: string; text: string}> = {
                PENDING: {bg: 'bg-yellow-100', text: 'text-yellow-700'},
                SUCCESS: {bg: 'bg-green-100', text: 'text-green-700'},
                FAILED: {bg: 'bg-red-100', text: 'text-red-700'},
                OPENED: {
                  bg: 'bg-purple-100',
                  text: 'text-purple-700',
                },
                COMPLAINED: {
                  bg: 'bg-orange-100',
                  text: 'text-orange-700',
                },
                CLICKED: {
                  bg: 'bg-green-100',
                  text: 'text-green-700',
                },
                BOUNCED: {
                  bg: 'bg-gray-100',
                  text: 'text-gray-700',
                },
              }
              return (
                <div className={`p-4 w-48 rounded-md ${colors[item.status].bg}`} key={index}>
                  <div className={`text-4xl font-bold ${colors[item.status].text}`}>
                    {item.count}
                  </div>
                  <div className={`text-sm ${colors[item.status].text}`}>{item.status}</div>
                </div>
              )
            })}
          </div>
        </div>
      )}
      <div className='mt-10'>
        {template.channel == 'EMAIL' && (
          <DataTable
            columns={emailColumns}
            tableRef={tableRef}
            hasSearch
            widget={
              <div className='flex justify-between'>
                <div className='flex gap-4'>
                  {template.triggered_by === 'ADMIN' && (
                    <BulkSendModal
                      templateId={template.id}
                      onSuccess={() => {
                        stats.refetch()
                        tableRef.current?.refetch()
                      }}
                    />
                  )}
                  <Select
                    onValueChange={value => setStatusFilter(value === 'ALL' ? undefined : value)}
                  >
                    <SelectTrigger className='w-[130px]'>
                      <SelectValue placeholder='Status' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value='ALL'>All</SelectItem>
                        <SelectItem value='SUCCESS'>Success</SelectItem>
                        <SelectItem value='FAILED'>Failed</SelectItem>
                        <SelectItem value='PENDING'>Pending</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {template.channel === 'EMAIL' && template.dispatch_mode === 'BULK' && (
                    <Select
                      onValueChange={value =>
                        setTrackStatusFilter(value === 'ALL' ? undefined : value)
                      }
                    >
                      <SelectTrigger className='w-[130px]'>
                        <SelectValue placeholder='Track' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='ALL'>All</SelectItem>
                          <SelectItem value='opened'>Opened</SelectItem>
                          <SelectItem value='clicked'>Clicked</SelectItem>
                          <SelectItem value='bounced'>Bounced</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}

                  {type === 'manual' && (
                    <ExportCSVModal
                      templateId={template.id}
                      statusFilter={statusFilter}
                      trackStatusFilter={trackStatusFilter}
                    />
                  )}
                </div>
              </div>
            }
            cacheKey={`logs-email-${template.id}-${statusFilter}-${trackStatusFilter}`}
            apiMethod={params =>
              api.notification.getEmailLogs({
                content: template.id,
                status: statusFilter,
                track_status: trackStatusFilter,
                ...params,
              })
            }
          />
        )}
        {template.channel == 'SMS' && (
          <DataTable
            columns={smsColumns}
            tableRef={tableRef}
            cacheKey={`logs-sms-${template.id}-${statusFilter}`}
            apiMethod={params =>
              api.notification.getSmsLogs({
                content: template.id,
                status: statusFilter,
                track_status: trackStatusFilter,
                ...params,
              })
            }
          />
        )}
        {template.channel == 'APP' && (
          <DataTable
            columns={appColumns}
            tableRef={tableRef}
            cacheKey={`logs-app-${template.id}-${statusFilter}`}
            apiMethod={params =>
              api.notification.getAppLogs({
                content: template.id,
                status: statusFilter,
                track_status: trackStatusFilter,
                ...params,
              })
            }
          />
        )}
      </div>
    </div>
  )
}
