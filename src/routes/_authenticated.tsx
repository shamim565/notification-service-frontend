import React from 'react'
import {createFileRoute, Outlet, redirect} from '@tanstack/react-router'

import {AppSidebar} from '@/components/Navigation/app-sidebar'
import Navbar from '@/components/Navigation/navbar'
import {SidebarInset, SidebarProvider} from '@/components/ui/sidebar'
import {NotFound} from '@/components/Not-found/not-found'
import {Loading} from '@/components/Loader/loading'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({context}) => {
    const {authToken} = context.authentication
    if (!authToken) {
      throw redirect({to: '/login'})
    }
  },
  component: () => (
    <SidebarProvider>
      <React.Fragment>
        <AppSidebar />
        <SidebarInset>
          <Navbar />
          <div className='flex flex-1  flex-col gap-4 p-4 pt-0 top-14 absolute w-full'>
            <Outlet />
          </div>
        </SidebarInset>
      </React.Fragment>
    </SidebarProvider>
  ),
  notFoundComponent: () => <NotFound />,
  pendingComponent: () => <Loading />,
})
