'use client'

import React from 'react'
import {X, Upload, File as FileIcon} from 'lucide-react'
import {useFormContext} from 'react-hook-form'

import {Button} from '@/components/ui/button'
import {FormField, FormItem, FormLabel, FormControl, FormMessage} from '@/components/ui/form'
import {cn} from '@/lib/utils'

interface MultiFileInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'name' | 'type'
> {
  name: string
  label?: string
  accept?: string
  maxFiles?: number
  className?: string
}

const MultiFileInput = ({
  name,
  label,
  accept = 'image/*',
  maxFiles,
  className,
  ...rest
}: MultiFileInputProps) => {
  const {control} = useFormContext()
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  return (
    <FormField
      control={control}
      name={name}
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render={({field: {value, onChange, ref: _ref, ...fieldProps}}) => {
        const files: File[] = Array.isArray(value) ? value : []

        const handleSelectFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
          const newFiles = e.target.files ? Array.from(e.target.files) : []

          if (!newFiles.length) return

          if (maxFiles && files.length + newFiles.length > maxFiles) {
            control.setError(name, {
              type: 'manual',
              message: `Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed. You tried to add ${newFiles.length} more file${newFiles.length > 1 ? 's' : ''}.`,
            })

            if (fileInputRef.current) {
              fileInputRef.current.value = ''
            }
            return
          }

          onChange([...files, ...newFiles])

          if (fileInputRef.current) {
            fileInputRef.current.value = ''
          }
        }

        const handleRemoveFile = (index: number) => {
          const updated = files.filter((_, i) => i !== index)
          onChange(updated)
        }

        const formatFileSize = (bytes: number): string => {
          if (bytes === 0) return '0 Bytes'
          const k = 1024
          const sizes = ['Bytes', 'KB', 'MB', 'GB']
          const i = Math.floor(Math.log(bytes) / Math.log(k))
          return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
        }

        return (
          <FormItem className={cn('space-y-2', className)}>
            {label && <FormLabel>{label}</FormLabel>}
            <FormControl>
              <div className='space-y-3'>
                <div className='flex items-center gap-3'>
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    className='gap-2'
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className='w-4 h-4' />
                    Browse Files
                  </Button>

                  <input
                    ref={fileInputRef}
                    type='file'
                    accept={accept}
                    multiple
                    className='hidden'
                    onChange={handleSelectFiles}
                    {...fieldProps}
                    {...rest}
                  />

                  <span className='text-sm text-muted-foreground'>
                    {files.length === 0
                      ? 'No files selected'
                      : `${files.length} file${files.length > 1 ? 's' : ''} selected`}
                    {maxFiles && ` (max ${maxFiles})`}
                  </span>
                </div>

                {files.length > 0 && (
                  <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3'>
                    {files.map((file, index) => {
                      const isImage = file.type.startsWith('image/')
                      const objectUrl = isImage ? URL.createObjectURL(file) : null

                      return (
                        <div
                          key={`${file.name}-${index}`}
                          className='group relative rounded-lg border border-border bg-background overflow-hidden transition-all hover:shadow-md'
                        >
                          <div className='aspect-square relative bg-muted flex items-center justify-center'>
                            {isImage && objectUrl ? (
                              <img
                                src={objectUrl}
                                alt={file.name}
                                className='w-full h-full object-cover'
                                onLoad={() => {
                                  if (objectUrl) URL.revokeObjectURL(objectUrl)
                                }}
                              />
                            ) : (
                              <FileIcon className='w-10 h-10 text-muted-foreground' />
                            )}

                            <button
                              type='button'
                              className='absolute top-2 right-2 p-1.5 bg-background/90 backdrop-blur-sm rounded-full shadow-sm border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground hover:border-destructive'
                              onClick={() => handleRemoveFile(index)}
                              aria-label='Remove file'
                            >
                              <X className='w-3.5 h-3.5' />
                            </button>
                          </div>

                          <div className='p-2 space-y-0.5'>
                            <p className='text-xs font-medium truncate' title={file.name}>
                              {file.name}
                            </p>
                            <p className='text-xs text-muted-foreground'>
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

export default MultiFileInput
