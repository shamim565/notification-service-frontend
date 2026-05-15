import {useFormContext} from 'react-hook-form'
import {CalendarIcon} from 'lucide-react'

import {cn} from '@/lib/utils'
import {formatDate} from '@/lib/helper'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'
import {Popover, PopoverContent, PopoverTrigger} from './popover'
import {Button} from './button'
import {Calendar} from './calendar'

type DatePickerProps = {
  label: string
  name: string
  format?: string
  placeholder?: string
}

const DatePicker = ({
  label,
  name,
  format = 'YYYY-MM-DD',
  placeholder = 'Pick a date',
}: DatePickerProps) => {
  const {control} = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem className='flex flex-col '>
          <FormLabel className='mt-[10px]'>{label}</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-full pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground',
                  )}
                >
                  {field.value ? formatDate(field.value, format) : <span>{placeholder}</span>}
                  <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className='w-auto p-0' align='start'>
              <Calendar
                // captionLayout='dropdown'
                mode='single'
                selected={field.value}
                // onSelect={field.onChange}
                onSelect={date => {
                  if (date) {
                    const formattedDate = formatDate(date, format)
                    field.onChange(formattedDate)
                  }
                }}
                disabled={date => date < new Date('1900-01-01')}
              />
            </PopoverContent>
          </Popover>
          {/* <FormDescription>Your date of birth is used to calculate your age.</FormDescription> */}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default DatePicker
