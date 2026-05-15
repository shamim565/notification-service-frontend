import React from 'react'

import {Input} from './input'

type FileInputProps = {
  name: string
  label: string
  onFileChange: (file: File | null) => void // Custom event for file selection
} & React.InputHTMLAttributes<HTMLInputElement>

const FileInput: React.FC<FileInputProps> = ({name, label, onFileChange, ...rest}) => (
  <div className='relative'>
    <label className='block mb-2'>{label}</label>
    <Input
      type='file'
      name={name}
      onChange={event => {
        const file = event.target.files?.[0] || null
        onFileChange(file)
      }}
      {...rest}
    />
  </div>
)

export default FileInput
