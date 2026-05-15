import {Trash2} from 'lucide-react'
import {useState, useEffect} from 'react'

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

import {Button} from './button'

type DeleteConfirmationProps = {
  message?: string
  descriptions?: string
  loading?: boolean
  trigger: () => void
  disabled?: boolean
  isSuccess?: boolean
}

export function DeleteConfirmation({
  message,
  descriptions,
  loading,
  trigger,
  disabled,
  isSuccess,
}: DeleteConfirmationProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (isSuccess) {
      setOpen(false)
    }
  }, [isSuccess])

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger disabled={disabled} asChild>
        <Button disabled={disabled} variant='ghost' size='icon'>
          <Trash2 className='text-destructive' />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{message ? message : 'Are you absolutely sure?'}</AlertDialogTitle>
          <AlertDialogDescription>
            {descriptions
              ? descriptions
              : 'This action cannot be undone. This will permanently delete data from our servers.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            className='bg-destructive cursor-pointer hover:bg-destructive hover:opacity-90'
            onClick={trigger}
            loading={loading}
          >
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
