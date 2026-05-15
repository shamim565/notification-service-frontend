import {useState} from 'react'
import {useMutation} from '@tanstack/react-query'
import {Send} from 'lucide-react'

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

export const BulkSendModal = ({
  templateId,
  onSuccess,
}: {
  templateId: number
  onSuccess?: () => void
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const {isAllowed} = usePermission('notifications')

  const {mutate, isPending, reset, error, data} = useMutation({
    mutationFn: api.notification.SendBulk,
    onSuccess: () => {
      onSuccess?.()
    },
  })

  const handleCancel = () => {
    setIsOpen(false)
    reset()
  }

  const handleBulkSend = () => {
    mutate(templateId)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger disabled={!isAllowed('can_edit')} asChild>
        <Button variant='default'>
          <Send className='h-4 w-4' />
          Bulk Send
        </Button>
      </DialogTrigger>
      <DialogContent className='w-11/12 sm:max-w-md'>
        {data ? (
          <div className='flex text-center items-center flex-col'>
            <img src={'/checked.png'} alt='Checked' width={60} className='mb-6' />
            <p className='text-lg'>Bulk Send Initiated Successfully!</p>
            <Button onClick={handleCancel} variant={'outline'} className='mt-4'>
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Bulk Send Notification</DialogTitle>
            </DialogHeader>
            <div className='flex flex-col gap-4'>
              {error ? (
                <p className='text-destructive text-sm'>{error.message}</p>
              ) : (
                <div className='space-y-2'>
                  <p>Are you sure you want to send this notification to all recipients?</p>
                  <p className='text-sm text-muted-foreground'>
                    This action will trigger notifications for all users in the list.
                  </p>
                </div>
              )}
              <div className='flex gap-2 justify-end'>
                <Button variant='outline' onClick={handleCancel} disabled={isPending}>
                  Cancel
                </Button>
                <Button variant='default' loading={isPending} onClick={handleBulkSend}>
                  Confirm Send
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
