import {useFormContext, useFieldArray} from 'react-hook-form'
import {Plus, Trash2} from 'lucide-react'

import {Input} from './input'
import {Button} from './button'
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type MultiInputProps = {
  name: string
  label: string
  placeholder?: string
}

const MultiInput = ({name, label, placeholder}: MultiInputProps) => {
  const {control} = useFormContext()
  const {fields, append, remove} = useFieldArray({
    control,
    name,
  })

  if (fields.length === 0) {
    append('')
  }

  return (
    <div className='space-y-4 flex flex-col'>
      {fields.map((field, index) => (
        <FormField
          key={field.id}
          control={control}
          name={`${name}.${index}`}
          render={({field}) => (
            <FormItem>
              {index === 0 && <FormLabel className='capitalize'>{label}</FormLabel>}

              <FormControl>
                <div className='relative'>
                  <Input
                    {...field}
                    placeholder={placeholder || 'Enter video URL'}
                    className={index === 0 ? 'pr-10' : 'pr-24'}
                  />
                  <div className='absolute right-0 top-0 h-full flex items-center'>
                    {index === 0 ? (
                      <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        className='h-full px-3 hover:bg-transparent'
                        onClick={() => append('')}
                      >
                        <Plus className='h-4 w-4 text-black' />
                      </Button>
                    ) : (
                      <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        className='h-full px-3 hover:bg-transparent'
                        onClick={() => remove(index)}
                      >
                        <Trash2 className='h-4 w-4 text-red-500' />
                      </Button>
                    )}
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
    </div>
  )
}

export default MultiInput
