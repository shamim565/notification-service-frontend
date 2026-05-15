import React from 'react'
import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type DurationInputProps = {
  name: string
  label: string
}

const DurationInput: React.FC<DurationInputProps> = ({name, label}) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <div className='flex space-x-2'>
              <input
                type='number'
                min='0'
                max='23'
                placeholder='HH'
                value={field.value?.split(':')[0] || ''}
                onChange={e => {
                  const [mm = '00', ss = '00'] = field.value?.split(':') || []
                  field.onChange(`${e.target.value.padStart(2, '0')}:${mm}:${ss}`)
                }}
                className='w-16 px-2 py-1 border rounded'
              />
              <span>:</span>
              <input
                type='number'
                min='0'
                max='59'
                placeholder='MM'
                value={field.value?.split(':')[1] || ''}
                onChange={e => {
                  const [hh = '00', ss = '00'] = field.value?.split(':') || []
                  field.onChange(`${hh}:${e.target.value.padStart(2, '0')}:${ss}`)
                }}
                className='w-16 px-2 py-1 border rounded'
              />
              <span>:</span>
              <input
                type='number'
                min='0'
                max='59'
                placeholder='SS'
                value={field.value?.split(':')[2] || ''}
                onChange={e => {
                  const [hh = '00', mm = '00'] = field.value?.split(':') || []
                  field.onChange(`${hh}:${mm}:${e.target.value.padStart(2, '0')}`)
                }}
                className='w-16 px-2 py-1 border rounded'
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default DurationInput
