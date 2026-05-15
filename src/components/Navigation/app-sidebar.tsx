import * as React from 'react'
import {
  AudioWaveform,
  Bell,
  Command,
  GalleryVerticalEnd,
  LayoutDashboard,
  Users,
  Wrench,
  File,
  LucideIcon,
} from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  // SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
import {NavMain} from '@/components/Navigation/nav-main'
import {NavUser} from '@/components/Navigation/nav-user'
import useProfile from '@/hooks/useProfile'
import useAuthToken from '@/hooks/useAuthToken'
import {usePermissionList} from '@/hooks/usePermissionList'
// import {TeamSwitcher} from '@/components/Navigation/team-switcher'

import {TeamSwitcher} from './team-switcher'

const navList = [
  {
    title: 'Users',
    url: '#',
    icon: Users,
    isActive: true,
    scope: 'users',
    items: [
      {
        title: 'Regular Users',
        url: '/users',
        scope: 'users',
      },
      {
        title: 'Admin Users',
        url: '/users/admin',
        scope: 'admins',
      },
      {
        title: 'Instructors',
        url: '/users/instructors',
        scope: 'instructors',
      },
    ],
  },
  {
    title: 'Notification',
    url: '#',
    icon: Bell,
    isActive: true,
    scope: 'notifications',
    items: [
      {
        title: 'Manual Notification',
        url: '/notification/manual-notification',
        scope: 'notifications',
      },
      {
        title: 'System Notification',
        url: '/notification/system-notification',
        scope: 'notifications',
      },
    ],
  },
  {
    title: 'Reports',
    url: '/reports/',
    icon: File,
    scope: 'reports',
  },
  // {
  // title: 'Permission',
  // url: '/permission',
  // icon: Wrench,
  // },
]

export interface NavItem {
  title: string
  url: string
  icon?: LucideIcon
  scope?: string
  isActive?: boolean
  items?: NavItem[] // recursive
}

function filterNavItems(
  items: NavItem[],
  allowedScopes: Set<string>,
  role?: 'SUPER_ADMIN' | 'SUPPORT_ADMIN' | 'EDITOR_ADMIN',
): NavItem[] {
  return role === 'SUPER_ADMIN'
    ? [...items, {title: 'Permission', url: '/permission', icon: Wrench}]
    : items
        .map((item): NavItem | null => {
          const childItems: NavItem[] | undefined = item.items
            ? filterNavItems(item.items, allowedScopes)
            : undefined

          const isAllowed =
            !item.scope || allowedScopes.has(item.scope) || (childItems && childItems.length > 0)

          if (!isAllowed) return null

          return {
            ...item,
            items: childItems,
          }
        })
        .filter((item): item is NavItem => item !== null)
}

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
  const {profile} = useProfile()
  const {data: permissionList} = usePermissionList()
  const {role} = useAuthToken()

  const allowedScopes = new Set(permissionList?.filter(p => p.can_view).map(p => p.scope) ?? [])

  const data = {
    teams: [
      {
        name: 'Acme Inc',
        logo: GalleryVerticalEnd,
        plan: 'Enterprise',
      },
      {
        name: 'Acme Corp.',
        logo: AudioWaveform,
        plan: 'Startup',
      },
      {
        name: 'Evil Corp.',
        logo: Command,
        plan: 'Free',
      },
    ],
    navMain: [
      {
        title: 'Dashboard',
        url: '/dashboard',
        scope: 'dashboard',
        icon: LayoutDashboard,
      },
      ...filterNavItems(navList, allowedScopes, role),
    ],
  }

  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>{profile && <NavUser user={profile} />}</SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
