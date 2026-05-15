import {withMask} from 'use-mask-input'
import {useFormContext} from 'react-hook-form'

import {Input} from '@/components/ui/input'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type InputProps = {
  name: string
  label: string
} & React.InputHTMLAttributes<HTMLInputElement>

const TimeStamp = ({name, defaultValue, label, placeholder, ...rest}: InputProps) => {
  const {control} = useFormContext()
  return (
    <FormField
      defaultValue={defaultValue || ''}
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              {...rest}
              type='text'
              placeholder={placeholder || '00:00:00'}
              ref={withMask('99:99:99', {
                placeholder: '-',
                showMaskOnHover: false,
              })}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default TimeStamp
