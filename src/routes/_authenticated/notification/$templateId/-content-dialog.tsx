import {Button} from '@/components/ui/button'
import {Dialog, DialogContent, DialogTitle, DialogTrigger} from '@/components/ui/dialog'

type ContentDialogProps = {
  content: string
  type: 'FILE' | 'TEXT'
}

export function ContentDialog({content, type}: ContentDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant='outline'>View Content</Button>
      </DialogTrigger>
      <DialogContent
        className={`${type === 'FILE' ? 'min-w-full h-screen' : 'w-11/12'} w-11/12 sm:max-w-md overflow-auto max-h-screen`}
      >
        <DialogTitle>Content</DialogTitle>
        <div className='text-xs' dangerouslySetInnerHTML={{__html: content}} />
      </DialogContent>
    </Dialog>
  )
}
