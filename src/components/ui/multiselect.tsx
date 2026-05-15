import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'
import MultipleSelector, {type MultipleSelectorProps} from './multiple-selector'

type MultiSelectProps = {
  label: string
  name: string
} & MultipleSelectorProps

const MultiSelect = ({label, name, ...rest}: MultiSelectProps) => {
  const {control} = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <MultipleSelector
              {...field}
              {...rest}
              loadingIndicator={
                <p className='py-2 text-center text-lg leading-10 text-muted-foreground'>
                  loading...
                </p>
              }
              emptyIndicator={
                <p className='w-full text-center text-lg leading-10 text-muted-foreground'>
                  no results found.
                </p>
              }
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default MultiSelect
