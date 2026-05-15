import {useState} from 'react'
import {useMutation} from '@tanstack/react-query'
import {Download} from 'lucide-react'

import {Button} from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import api from '@/api'
import {usePermission} from '@/hooks/usePermission'

export const ExportCSVModal = ({
  templateId,
  statusFilter,
  trackStatusFilter,
}: {
  templateId: number
  statusFilter?: string
  trackStatusFilter?: string
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const {isAllowed} = usePermission('notifications')

  const {mutate, isPending, reset, error, data} = useMutation({
    mutationFn: (params: {id: number; status?: string; track_status?: string}) =>
      api.notification.emailNotificationReport(params),
    onSuccess: response => {
      const url = window.URL.createObjectURL(new Blob([response], {type: 'text/csv'}))
      const a = document.createElement('a')
      a.href = url
      a.download = `email_notification_report_${templateId}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    },
  })

  const handleCancel = () => {
    setIsOpen(false)
    reset()
  }

  const handleExport = () => {
    mutate({
      id: templateId,
      status: statusFilter,
      track_status: trackStatusFilter,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger disabled={!isAllowed('can_create')} asChild>
        <Button variant='default'>
          <Download className='h-4 w-4' />
          Export CSV
        </Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>CSV Exported Successfully!</p>
            <Button onClick={handleCancel} variant={'outline'} className='mt-4'>
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Export Email Notification Report</DialogTitle>
            </DialogHeader>
            <div className='flex flex-col gap-4'>
              {error ? (
                <p className='text-destructive text-sm'>{error.message}</p>
              ) : (
                <div className='space-y-2'>
                  <p>Are you sure you want to export the email notification report?</p>
                  {(statusFilter || trackStatusFilter) && (
                    <div className='text-sm text-muted-foreground bg-muted p-3 rounded-md'>
                      <p className='font-medium mb-1'>Applied Filters:</p>
                      {statusFilter && <p>• Status: {statusFilter}</p>}
                      {trackStatusFilter && <p>• Track Status: {trackStatusFilter}</p>}
                    </div>
                  )}
                </div>
              )}
              <div className='flex gap-2 justify-end'>
                <Button variant='outline' onClick={handleCancel} disabled={isPending}>
                  Cancel
                </Button>
                <Button variant='default' loading={isPending} onClick={handleExport}>
                  Export CSV
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
