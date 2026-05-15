import React from 'react'
import {useFormContext} from 'react-hook-form'
import {EyeIcon, EyeOffIcon} from 'lucide-react'

import {Input} from './input'
import {Button} from './button'
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type InputProps = {
  name: string
  label: string
  isPassword?: boolean
  endElement?: React.ReactNode
} & React.InputHTMLAttributes<HTMLInputElement>

const FormInput = ({name, defaultValue, label, type = 'text', endElement, ...rest}: InputProps) => {
  const {control} = useFormContext()
  const [showPassword, setShowPassword] = React.useState(false)

  return (
    <FormField
      defaultValue={defaultValue || ''}
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel className='capitalize'>{label}</FormLabel>
          <FormControl>
            <div className='relative'>
              <Input
                type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
                {...field}
                {...rest}
              />

              {type === 'password' && (
                <Button
                  type='button'
                  variant='ghost'
                  size='sm'
                  className='absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
                  onClick={() => setShowPassword(prev => !prev)}
                >
                  {showPassword ? (
                    <EyeOffIcon className='h-4 w-4' aria-hidden='true' />
                  ) : (
                    <EyeIcon className='h-4 w-4' aria-hidden='true' />
                  )}
                  <span className='sr-only'>
                    {showPassword ? 'Hide password' : 'Show password'}
                  </span>
                </Button>
              )}

              {endElement && <div className='absolute right-0 top-0 h-full '>{endElement}</div>}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormInput
