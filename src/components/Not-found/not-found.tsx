import {Link} from '@tanstack/react-router'

import {Button} from '@/components/ui/button'
import notFound from '@/assets/not-found.svg'

export const NotFound = () => (
  <div className='fixed inset-0 flex items-center justify-center'>
    <div className='text-center'>
      <img src={notFound} alt='NotFound' width={200} className='mx-auto mb-8' />
      <p className='text-xl font-semibold'>Not found</p>
      <p className='text-lg text-gray-500'>This page is not available</p>
      <Button className='mt-6' asChild>
        <Link to='/'>Go to Dashboard</Link>
      </Button>
    </div>
  </div>
)
