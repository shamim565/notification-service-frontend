import {useFormContext} from 'react-hook-form'

import {FormControl, FormField, FormItem, FormLabel, FormMessage} from './form'
import TextEditor from '../TextEditorV2/TextEditorV2'

type InputTypes = {
  name: string
  label: string
  placeholder?: string
  defaultValue?: string
  onChange?: (value: string) => void
  floating?: boolean
}

const RichTextEditor = ({name, defaultValue, label, floating}: InputTypes) => {
  const {control} = useFormContext()

  return (
    <FormField
      control={control}
      name={name}
      defaultValue={defaultValue || ''}
      render={({field}) => (
        <FormItem>
          <FormLabel className='capitalize'>{label}</FormLabel>
          <FormControl>
            <TextEditor value={field.value} onChange={field.onChange} floating={floating} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default RichTextEditor
