import React from 'react'
import {ChevronsUpDown, X} from 'lucide-react'
import {useFormContext} from 'react-hook-form'

import {Button} from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover'
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form'
import useDebounce from '@/hooks/useDebounce'

import {Avatar, AvatarFallback, AvatarImage} from './avatar'

export type ItemType = {
  value: number | string
  label: string
  picture?: string
  subtitle?: string
}

type GenericComboboxProps = {
  name: string
  label: string
  items: ItemType[] | undefined
  isLoading?: boolean
  hasAvater?: boolean
  disabled?: boolean
  isZipDownload?: boolean
  placeholder?: string
  setSearchQuery?: (query: string) => void
  setItem?: (item: ItemType) => void
  emptyMessage?: string
  hasSearch?: boolean
  staticSearch?: boolean
  customItem?: (option: ItemType) => React.ReactNode
}

const GenericCombobox = ({
  name,
  label,
  items,
  isLoading = false,
  hasAvater = false,
  placeholder,
  isZipDownload,
  disabled = false,
  setSearchQuery,
  setItem,
  emptyMessage = 'No items found.',
  hasSearch = true,
  staticSearch = false,
  customItem,
  ...rest
}: GenericComboboxProps) => {
  const {control} = useFormContext()
  const [open, setOpen] = React.useState(false)

  const debouncedSearch = useDebounce(setSearchQuery || (() => ''), 500)

  return (
    <FormField
      control={control}
      name={name}
      disabled={disabled}
      render={({field}) => {
        const selectedItem = items?.find(item => item.value === field.value)

        return (
          <FormItem>
            <FormLabel className='capitalize'>{label}</FormLabel>
            <FormControl>
              <div className='relative' {...rest}>
                <Popover
                  open={open}
                  onOpenChange={nextOpen => {
                    setOpen(nextOpen)
                    if (!nextOpen && setSearchQuery) {
                      setSearchQuery('')
                    }
                  }}
                  modal={true}
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant='outline'
                      role='combobox'
                      disabled={disabled || isZipDownload}
                      aria-expanded={open}
                      className='w-full justify-between bg-white h-auto flex-wrap gap-2'
                      onClick={() => setOpen(!open)}
                      type='button'
                    >
                      <div className='flex flex-wrap gap-1 items-center overflow-hidden min-w-0 flex-1'>
                        {selectedItem ? (
                          <div className='flex items-center gap-2 min-w-0 flex-1'>
                            {hasAvater && (
                              <Avatar className='mr-2 w-6 h-6 flex-shrink-0'>
                                <AvatarImage src={selectedItem?.picture as string} />
                                <AvatarFallback className='bg-muted-foreground text-accent font-bold'>
                                  {String(selectedItem?.label)?.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                            )}
                            <span className='font-medium truncate min-w-0 max-w-[120px] sm:max-w-[180px] md:max-w-[250px] lg:max-w-[350px]'>
                              {selectedItem.label}
                            </span>
                          </div>
                        ) : (
                          <span className='text-muted-foreground truncate'>{placeholder}</span>
                        )}
                      </div>
                      <ChevronsUpDown className='ml-2 h-4 w-4 opacity-50 flex-shrink-0' />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className='w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height] p-0'>
                    <Command shouldFilter={staticSearch}>
                      {hasSearch && (
                        <CommandInput
                          placeholder='Search...'
                          onValueChange={staticSearch ? undefined : debouncedSearch}
                        />
                      )}
                      <CommandList className='max-h-[300px] overflow-y-auto'>
                        <CommandGroup>
                          <>
                            {isLoading ? (
                              <div className='flex items-center justify-center p-3 text-sm font-semibold'>
                                Loading...
                              </div>
                            ) : (
                              <>
                                {!items || items.length === 0 ? (
                                  <CommandEmpty>{emptyMessage}</CommandEmpty>
                                ) : (
                                  <div>
                                    {items.map(item => (
                                      <CommandItem
                                        key={item.value}
                                        {...field}
                                        value={item.value.toString()}
                                        keywords={staticSearch ? [item.label] : undefined}
                                        onSelect={() => {
                                          field.onChange(item.value)
                                          setItem?.(item)
                                          setOpen(false)
                                        }}
                                        className='flex items-center gap-2'
                                      >
                                        <div className='flex items-center justify-between gap-2 flex-1'>
                                          {customItem ? customItem(item) : item.label}
                                          {selectedItem?.value === item.value && (
                                            <Button
                                              variant='ghost'
                                              size='icon'
                                              className='h-6 w-6'
                                              onClick={e => {
                                                e.stopPropagation()
                                                field.onChange(null)
                                                if (setSearchQuery) {
                                                  setSearchQuery('')
                                                }
                                              }}
                                            >
                                              <X className='h-4 w-4' />
                                            </Button>
                                          )}
                                        </div>
                                      </CommandItem>
                                    ))}
                                  </div>
                                )}
                              </>
                            )}
                          </>
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

export default GenericCombobox
