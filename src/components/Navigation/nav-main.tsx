import {Link} from '@tanstack/react-router'
import {ChevronRight, type LucideIcon} from 'lucide-react'

import {Collapsible, CollapsibleContent, CollapsibleTrigger} from '@/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <SidebarGroup>
      {/* <SidebarGroupLabel>Platform</SidebarGroupLabel> */}
      <SidebarMenu>
        {items.map(item =>
          item.items ? (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={item.isActive}
              className='group/collapsible'
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton className='text-md' tooltip={item.title}>
                    {item.icon && <item.icon className='!w-4 !h-4' />}
                    <span className='text-md'>{item.title}</span>
                    <ChevronRight className='ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items?.map(subItem => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton asChild>
                          <Link
                            className='py-3 [&.active]:font-bold [&.active]:text-sky-500'
                            to={subItem.url}
                            activeOptions={{exact: true, includeSearch: false, includeHash: false}}
                          >
                            <span className='text-md'>{subItem.title}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton className='text-md' asChild tooltip={item.title}>
                <Link
                  className='py-2 [&.active]:font-bold [&.active]:text-sky-500'
                  to={item.url}
                  activeOptions={{exact: true, includeSearch: false, includeHash: false}}
                >
                  {({isActive}: {isActive: boolean}) => (
                    <>
                      {item.icon && <item.icon className='!w-4 !h-4' />}
                      <span className={`text-md ${isActive ? 'text-sky-500' : ''}`}>
                        {item.title}
                      </span>
                    </>
                  )}
                </Link>

                {/* <Link
                  to='/'
                  className='text-green-500 [&.active]:font-bold [&.active]:text-blue-500'
                >
                  {({isActive}) => <span className={isActive ? 'text-blue-500' : ''}>Home</span>}
                </Link> */}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ),
        )}
      </SidebarMenu>
    </SidebarGroup>
  )
}
