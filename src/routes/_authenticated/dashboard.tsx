import {createFileRoute} from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className='flex flex-col gap-6 p-6'>
      <div>
        <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
        <p className='text-muted-foreground'>Welcome to the Notification Admin Panel</p>
      </div>
      <div className='grid gap-4 md:grid-cols-3'>
        <div className='rounded-lg border bg-card p-6 shadow-sm'>
          <h3 className='text-sm font-medium text-muted-foreground'>Users</h3>
          <p className='mt-2 text-2xl font-bold'>Manage users, admins, and instructors</p>
        </div>
        <div className='rounded-lg border bg-card p-6 shadow-sm'>
          <h3 className='text-sm font-medium text-muted-foreground'>Notifications</h3>
          <p className='mt-2 text-2xl font-bold'>Send email, SMS, and app notifications</p>
        </div>
        <div className='rounded-lg border bg-card p-6 shadow-sm'>
          <h3 className='text-sm font-medium text-muted-foreground'>Reports</h3>
          <p className='mt-2 text-2xl font-bold'>Generate and export reports</p>
        </div>
      </div>
    </div>
  )
}
