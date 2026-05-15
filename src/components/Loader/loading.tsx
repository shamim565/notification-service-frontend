import {LoaderIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

export const Loading = ({className}: {className?: string}) => (
  <div className='fixed inset-0 flex items-center justify-center bg-white/80 z-50'>
    <LoaderIcon className={cn('h-10 w-10 text-gray-500 animate-spin', className)} />
  </div>
)
