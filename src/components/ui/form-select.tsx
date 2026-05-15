import React from 'react'
import {useFormContext} from 'react-hook-form'

type SelectProps = {
  name: string
  label?: string
  placeholder?: string
  defaultValue?: string
  options: {
    value: string | number
    title: string
  }[]
} & React.SelectHTMLAttributes<HTMLSelectElement>

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from './select'

const FormSelect = ({name, defaultValue, label, placeholder, options, ...rest}: SelectProps) => {
  const {control} = useFormContext()

  return (
    <FormField
      defaultValue={defaultValue || ''}
      control={control}
      name={name}
      render={({field}) => {
        const isNumberField = typeof field.value === 'number'

        return (
          <FormItem>
            {label && <FormLabel className='capitalize'>{label}</FormLabel>}
            <FormControl {...rest}>
              <Select
                onValueChange={val => field.onChange(isNumberField ? Number(val) : val)}
                value={field.value === null || field.value === undefined ? '' : String(field.value)}
                defaultValue={
                  field.value === null || field.value === undefined ? '' : String(field.value)
                }
              >
                <SelectTrigger className='bg-white'>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>

                <SelectContent>
                  {options?.map(({value, title}) => (
                    <SelectItem value={value.toString()} key={value.toString()}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

export default FormSelect
