import React from 'react'
import {ChevronsUpDown, X} from 'lucide-react'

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
import useDebounce from '@/hooks/useDebounce'

interface ItemType {
  value: number | string
  label: string
  picture?: string
  email?: string
}

type GenericComboboxProps = {
  name?: string
  value?: string | number
  onChange: (data?: string | number) => void
  label?: string
  items: ItemType[] | undefined
  isLoading?: boolean
  placeholder?: string
  setSearchQuery?: (query: string) => void
  emptyMessage?: string
  hasSearch?: boolean
  customItem?: (option: ItemType) => React.ReactNode
}

const Combobox = ({
  value,
  onChange,
  label,
  items,
  isLoading = false,
  placeholder,
  setSearchQuery,
  emptyMessage = 'No items found.',
  hasSearch = true,
  customItem,
  ...rest
}: GenericComboboxProps) => {
  const [open, setOpen] = React.useState(false)

  const debouncedSearch = useDebounce(setSearchQuery || (() => ''), 500)
  const selectedItem = items?.find(item => item.value === value)

  return (
    <div className='w-full'>
      <div className='capitalize'>{label}</div>

      <div className='relative' {...rest}>
        <Popover
          open={open}
          onOpenChange={nextOpen => {
            setOpen(nextOpen)
            if (!nextOpen && setSearchQuery) {
              setSearchQuery('')
            }
          }}
        >
          <PopoverTrigger asChild>
            <Button
              variant='outline'
              role='combobox'
              aria-expanded={open}
              className='w-full justify-between bg-white h-auto flex-wrap gap-2'
              onClick={() => setOpen(!open)}
              type='button'
            >
              <div className='flex flex-wrap gap-1 items-center flex-1 min-w-0 overflow-hidden w-52'>
                {selectedItem ? (
                  <div className='flex items-center gap-1'>
                    {customItem ? (
                      customItem(selectedItem)
                    ) : (
                      <span className='truncate'>{selectedItem.label}</span>
                    )}
                  </div>
                ) : (
                  <span className='text-muted-foreground truncate'>{placeholder}</span>
                )}
              </div>
              <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
            </Button>
          </PopoverTrigger>
          <PopoverContent className='w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height]'>
            <Command shouldFilter={false}>
              {hasSearch && (
                <CommandInput placeholder='Search...' onValueChange={debouncedSearch} />
              )}
              <CommandList>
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
                                value={item.value.toString()}
                                onSelect={() => {
                                  onChange(item.value)
                                  setOpen(false)
                                }}
                                className='flex items-center gap-2'
                              >
                                {selectedItem?.value === item.value ? (
                                  <div className='flex items-center w-full'>
                                    <div className='min-w-0 overflow-hidden' style={{width: '80%'}}>
                                      {customItem ? (
                                        customItem(item)
                                      ) : (
                                        <span className='truncate block'>{item.label}</span>
                                      )}
                                    </div>
                                    <div
                                      className='flex items-center justify-center'
                                      style={{width: '20%'}}
                                    >
                                      <Button
                                        variant='ghost'
                                        size='icon'
                                        className='h-6 w-6 shrink-0'
                                        onClick={e => {
                                          e.stopPropagation()
                                          onChange(undefined)
                                          if (setSearchQuery) {
                                            setSearchQuery('')
                                          }
                                        }}
                                      >
                                        <X className='h-4 w-4' />
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  // Non-selected items: 100% width
                                  <div className='w-full min-w-0'>
                                    {customItem ? (
                                      customItem(item)
                                    ) : (
                                      <span className='truncate block'>{item.label}</span>
                                    )}
                                  </div>
                                )}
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
    </div>
  )
}

export default Combobox
