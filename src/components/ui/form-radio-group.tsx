import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'
import {RadioGroup, RadioGroupItem} from './radio-group'

type RadioGroupProps = {
  name: string
  label: string
  options: {
    value: string
    title: string
  }[]
}
const FormRadioGroup = ({name, label, options}: RadioGroupProps) => {
  const {control} = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem className='space-y-3'>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className='flex flex-col space-y-1'
            >
              <div className='flex items-center gap-5'>
                {options.map(({value, title}) => (
                  <FormItem key={value} className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value={value} />
                    </FormControl>
                    <div className='text-sm'>{title}</div>
                  </FormItem>
                ))}
              </div>
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormRadioGroup
