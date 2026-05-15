import {createFileRoute, redirect} from '@tanstack/react-router'

import {NotFound} from '@/components/Not-found/not-found'

export const Route = createFileRoute('/_authenticated/reports/')({
  beforeLoad: async ({context}) => {
    if (!context.canAccessPage('reports')) throw redirect({to: '/unauthorized'})
  },
  component: Reports,
  errorComponent: NotFound,
})

function Reports() {
  return (
    <div className='pb-10'>
      <div className='flex flex-col gap-3'>
        <div className='my-4'>
          <h5 className='my-2'>Reports</h5>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'></div>
        </div>
      </div>
    </div>
  )
}
