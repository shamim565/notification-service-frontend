import * as React from 'react'
import {cva, type VariantProps} from 'class-variance-authority'

import {cn} from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-gray-200 text-gray-800',
        outline: 'border border-gray-300 text-gray-800',
        destructive: 'bg-red-500 text-white',
        // New color variants for different statuses
        yellow: 'bg-yellow-100 text-yellow-800',
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
        red: 'bg-red-100 text-red-800',
        dark: 'bg-gray-900 text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  isIndicator?: boolean
  status?: boolean
}

function Badge({className, variant, isIndicator, status, ...props}: BadgeProps) {
  // return <div className={cn(badgeVariants({variant}), className)} {...props} />
  return (
    <div className={cn(badgeVariants({variant}), className)} {...props}>
      <span className='flex items-center whitespace-nowrap gap-2'>
        {isIndicator && (
          <span
            className={`h-2 w-2 rounded-full ${status ? 'bg-green-500' : 'bg-red-500'}`}
            // className={`${status ? 'text-[#45C804]' : 'text-red-500'}'h-2 w-2 rounded-full bg-red-500'`}
          ></span>
        )}
        {props.children}
      </span>
    </div>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export {Badge, badgeVariants}
