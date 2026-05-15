import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form'
import {DateTimePicker} from '@/components/ui/datetime-picker'

type DateTimePickerProps = {
  name: string
  label: string
  placeholder?: string
  granularity?: 'day' | 'hour' | 'minute' | 'second'
  disabled?: boolean
  yearFormat?: boolean
}

const FormDatetimePicker = ({
  name,
  label,
  granularity = 'second',
  placeholder = 'Pick a Date',
  disabled = false,
  yearFormat = false,
}: DateTimePickerProps) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => {
        const currentValue =
          yearFormat && typeof field.value === 'string' ? new Date(field.value) : field.value

        return (
          <FormItem>
            <FormLabel htmlFor='datetime'>{label}</FormLabel>
            <FormControl>
              <DateTimePicker
                placeholder={placeholder}
                granularity={granularity}
                value={currentValue}
                onChange={(date: Date | undefined) => {
                  if (yearFormat && date) {
                    const formattedDate = date.toISOString().split('T')[0]
                    field.onChange(formattedDate)
                  } else {
                    field.onChange(date ?? undefined)
                  }
                }}
                className='w-full truncate'
                disabled={disabled}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

export default FormDatetimePicker
