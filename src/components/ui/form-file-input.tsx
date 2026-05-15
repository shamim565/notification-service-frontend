import React from 'react'
import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form'

import {Input} from './input'

type FileInputProps = {
  name: string
  label: string
} & React.InputHTMLAttributes<HTMLInputElement>

const FileInput = ({name, label, ...rest}: FileInputProps) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel className='capitalize'>{label}</FormLabel>
          <FormControl>
            <div className='relative'>
              <Input
                type='file'
                onChange={event => {
                  const file = event.target.files && event.target.files[0]
                  field.onChange(file)
                  // field.onChange(e.target.files)
                }}
                {...rest}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FileInput
