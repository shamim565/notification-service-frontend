import {useFormContext} from 'react-hook-form'

import {Checkbox} from './checkbox'
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'

type CheckboxProps = {
  name: string
  label?: string
  isMultiselect?: boolean
  disabled?: boolean
  items?: {
    id: string
    title: string
  }[]
}

const FormCheckbox = ({name, label, isMultiselect, items, disabled = false}: CheckboxProps) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      render={({field}) => (
        <FormItem>
          {isMultiselect ? (
            items &&
            items.map(item => (
              <FormField
                key={item.id}
                control={control}
                name={name}
                render={({field}) => (
                  <FormItem key={item.id} className='flex flex-row items-start space-x-3 space-y-0'>
                    <FormControl>
                      <Checkbox
                        disabled={disabled}
                        checked={field.value?.includes(item.id)}
                        onCheckedChange={checked => {
                          if (disabled) return // 🚫 prevent update when disabled
                          const updatedValue = field.value || []
                          if (checked) {
                            field.onChange([...updatedValue, item.id])
                          } else {
                            field.onChange(
                              updatedValue.filter((value: string) => value !== item.id),
                            )
                          }
                        }}
                      />
                    </FormControl>
                    <div
                      className={`text-sm font-normal ${
                        disabled ? 'text-muted-foreground cursor-not-allowed' : ''
                      }`}
                    >
                      {item.title}
                    </div>
                  </FormItem>
                )}
              />
            ))
          ) : (
            <div className='flex flex-row items-start space-x-3 space-y-0'>
              <FormControl>
                <Checkbox
                  disabled={disabled}
                  checked={field.value}
                  onCheckedChange={checked => {
                    if (!disabled) field.onChange(checked)
                  }}
                />
              </FormControl>
              <div className='space-y-1 leading-none'>
                <FormLabel
                  className={`cursor-pointer ${
                    disabled ? 'text-muted-foreground cursor-not-allowed' : ''
                  }`}
                >
                  {label}
                </FormLabel>
              </div>
            </div>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default FormCheckbox
