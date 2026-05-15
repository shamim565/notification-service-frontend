import {createFileRoute, Link} from '@tanstack/react-router'

import {Button} from '@/components/ui/button'

export const Route = createFileRoute('/_authenticated/unauthorized')({
  component: Unauthorized,
})

function Unauthorized() {
  return (
    <div className='flex items-center justify-center h-full'>
      <div className='text-center'>
        <img src='/unauthorized.png' alt='unauthorized' width={100} className='mx-auto' />
        <p className='text-xl font-semibold'>Unauthorized</p>
        <p className='text-lg text-gray-500'>Access Denied</p>
        <Button className='mt-6' asChild>
          <Link to='/dashboard'>Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  )
}
