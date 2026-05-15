import {createFileRoute, redirect} from '@tanstack/react-router'

import api from '@/api'
import {DataTable} from '@/components/ui/table/data-table'
import {usePermission} from '@/hooks/usePermission'

import {columns} from './-instructos.table.config'
import CreateInstructorDialog from './-create-instructor-dialog'

export const Route = createFileRoute('/_authenticated/users/instructors/')({
  beforeLoad: ({context}) => {
    if (!context.canAccessPage('instructors')) throw redirect({to: '/unauthorized'})
  },
  component: Instructors,
})

function Instructors() {
  const {isAllowed} = usePermission('instructors')

  return (
    <div>
      {/* <div className='flex justify-end'>
        <CreateInstructorDialog disabled={!isAllowed('can_create')} />
      </div> */}
      <div className='mt-5'>
        {isAllowed('can_view') && (
          <DataTable
            columns={columns}
            cacheKey='instructor-list'
            apiMethod={api.users.getInstructorsListTable}
            hasSearch
            widget={<CreateInstructorDialog disabled={!isAllowed('can_create')} />}
          />
        )}
      </div>
    </div>
  )
}
