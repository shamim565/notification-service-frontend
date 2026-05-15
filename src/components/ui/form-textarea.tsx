import React from 'react'
import {useFormContext} from 'react-hook-form'

import {Textarea} from './textarea'
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type TextareaProps = {
  name: string
  label: string
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>

const FormTextarea = ({name, label, defaultValue, ...rest}: TextareaProps) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      defaultValue={defaultValue}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel className='capitalize'>{label}</FormLabel>
          <FormControl>
            <Textarea {...field} {...rest} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormTextarea
