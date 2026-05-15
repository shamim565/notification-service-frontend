/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useMemo, useState} from 'react'
import {parseAsInteger, parseAsString, useQueryState} from 'nuqs'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {keepPreviousData, useQuery} from '@tanstack/react-query'

import Loader from '@/components/Loader'
import {Pagination} from '@/api/Response'
import useDebounce from '@/hooks/useDebounce'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select'
import Combobox from '@/components/ui/combobox'

import TablePagination from './TablePaginations'
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from './table'

export type FilterOption = {
  value: string | number
  label: string
}

export type BaseFilter = {
  fieldName: string
  label?: string
}

export type SelectFilter = BaseFilter & {
  type: 'select'
  options: FilterOption[]
  defaultValue?: string | number
}

export type ComboboxFilter = BaseFilter & {
  type: 'combobox'
  fetchOptions: (searchQuery: string, filterContext?: FilterState) => Promise<FilterOption[]>
  defaultValue?: string | number
  customItem?: (option: FilterOption) => React.ReactNode
  dependsOn?: string
}

export type StaticFilter = BaseFilter & {
  type: 'static'
  value: string | number
}

export type FilterConfig = SelectFilter | ComboboxFilter | StaticFilter

export type FilterState = Record<string, string | number | null | undefined>

export type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  cacheKey: string
  title?: string
  hasSearch?: boolean
  widget?: React.ReactNode
  filters?: FilterConfig[]
  additionalFilters?: {[key: string]: unknown}
  apiMethod: (params: {
    sort_by?: string
    sort_order?: string
    page: number
    limit: number
    search?: string
  }) => Promise<Pagination<TData>>
  tableRef?: TableRef
}

export type TableRef = React.MutableRefObject<
  | {
      queryCacheKey: ReadonlyArray<unknown>
      refetch: () => void
    }
  | null
  | undefined
>

function useFilterManager(filters?: FilterConfig[]) {
  const [_page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))

  const filterStates = useMemo(() => {
    if (!filters) return {}

    return filters.reduce((acc, filter) => {
      if (filter.type === 'static') {
        acc[filter.fieldName] = filter.value
      }
      return acc
    }, {} as FilterState)
  }, [filters])

  const dynamicFilters =
    filters?.filter((f): f is SelectFilter | ComboboxFilter => f.type !== 'static') || []
  const queryStates = dynamicFilters.map(filter => {
    const defaultValue = filter.defaultValue

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useQueryState(
      filter.fieldName,
      parseAsString.withDefault(defaultValue?.toString() || ''),
    )

    const parsedValue = value && !isNaN(Number(value)) ? Number(value) : value

    return {
      fieldName: filter.fieldName,
      value: parsedValue || null,
      setValue,
    }
  })

  const allFilters = useMemo(() => {
    const combined = {...filterStates}

    queryStates.forEach(({fieldName, value}) => {
      if (value) {
        combined[fieldName] = value
      }
    })

    return combined
  }, [filterStates, queryStates])

  const updateFilter = (fieldName: string, value: string | number | null) => {
    setPage(1)
    const state = queryStates.find(qs => qs.fieldName === fieldName)
    if (state) {
      state.setValue(value?.toString() || null)
    }
  }

  const getFilterValue = (fieldName: string): string | number | null =>
    allFilters[fieldName] ?? null

  return {
    filters: allFilters,
    updateFilter,
    getFilterValue,
  }
}

interface FilterRendererProps {
  filter: FilterConfig
  value: string | number | null
  onChange: (value: string | number | null) => void
  filterContext: FilterState
}

function FilterRenderer({filter, value, onChange, filterContext}: FilterRendererProps) {
  if (filter.type === 'static') {
    return null
  }

  if (filter.type === 'select') {
    return (
      <Select value={value?.toString() || ''} onValueChange={val => onChange(val || null)}>
        <SelectTrigger>
          <SelectValue placeholder={filter.label || `Select ${filter.fieldName}`} />
        </SelectTrigger>
        <SelectContent>
          {filter.options.map(option => (
            <SelectItem key={option.value} value={option.value.toString()}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }

  if (filter.type === 'combobox') {
    return (
      <ComboboxFilterWrapper
        filter={filter}
        value={value}
        onChange={onChange}
        filterContext={filterContext}
      />
    )
  }

  return null
}

function ComboboxFilterWrapper({
  filter,
  value,
  onChange,
  filterContext,
}: {
  filter: Extract<FilterConfig, {type: 'combobox'}>
  value: string | number | null
  onChange: (value: string | number | null) => void
  filterContext: FilterState
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const dependentValue = filter.dependsOn ? filterContext[filter.dependsOn] : undefined

  const {data: options, isLoading} = useQuery({
    queryKey: [filter.fieldName, searchQuery, dependentValue],
    queryFn: () => filter.fetchOptions(searchQuery, filterContext),
  })

  React.useEffect(() => {
    if (filter.dependsOn && dependentValue !== undefined) {
      onChange(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dependentValue, filter.dependsOn])

  return (
    <Combobox
      value={value ?? undefined}
      items={options}
      isLoading={isLoading}
      onChange={(data?: string | number) => onChange(data ?? null)}
      placeholder={filter.label || `Select ${filter.fieldName}`}
      setSearchQuery={setSearchQuery}
      customItem={filter.customItem}
    />
  )
}

export function DataTable<TData, TValue>({
  columns,
  cacheKey,
  title,
  apiMethod,
  filters,
  tableRef,
  hasSearch = false,
  widget,
  additionalFilters = {},
}: DataTableProps<TData, TValue>) {
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))
  const [limit, setLimit] = useQueryState('limit', parseAsInteger.withDefault(10))
  const [search, setSearch] = useQueryState('search', parseAsString.withDefault(''))

  const {filters: filterValues, updateFilter, getFilterValue} = useFilterManager(filters)

  const queryCacheKey = React.useMemo(
    () => [cacheKey, limit, search, page, filterValues, additionalFilters],
    [cacheKey, limit, search, page, filterValues, additionalFilters],
  )

  const {isLoading, data, isFetching, refetch} = useQuery({
    queryKey: queryCacheKey,
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const cleanedFilters = Object.entries(filterValues).reduce(
        (acc, [key, value]) => {
          if (value !== 'ALL' && value !== null && value !== undefined) {
            acc[key] = value
          }
          return acc
        },
        {} as Record<string, string | number>,
      )

      return await apiMethod({
        page,
        limit,
        ...(search && {search}),
        ...cleanedFilters,
        ...additionalFilters,
      })
    },
  })

  React.useEffect(() => {
    if (tableRef) {
      tableRef.current = {queryCacheKey, refetch}
    }
  }, [queryCacheKey, tableRef, refetch])

  const count = data?.count || 0

  const table = useReactTable({
    columns,
    rowCount: count,
    data: data?.results || [],
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const debouncedSearch = useDebounce((value: string) => {
    setPage(1)
    setSearch(value || null)
  }, 500)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value)
  }

  const renderableFilters = filters?.filter(f => f.type !== 'static') || []

  return (
    <div>
      <div className='flex flex-col-reverse gap-3 md:flex-row justify-between items-start md:items-center'>
        <div className={`flex items-center justify-start w-full ${title ? 'gap-2' : ''}`}>
          {title && <h3 className='text-lg font-semibold w-auto'>{title}</h3>}
          {data?.count !== undefined && (
            <span className='flex items-center gap-1 text-gray-600 bg-gray-100 px-3 py-2 rounded-md text-sm font-medium'>
              <span className='text-sm'>Total :</span>
              {data.count}
            </span>
          )}
        </div>

        <div className='flex items-center justify-end gap-3 w-full'>
          {hasSearch && (
            <div className='relative mb-1 max-w-sm'>
              <input
                type='text'
                placeholder='Search'
                defaultValue={search}
                onChange={handleSearchChange}
                className='py-2 pl-8 border rounded-md w-full text-sm focus:outline-blue-100'
              />
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400'
                viewBox='0 0 50 50'
              >
                <path d='M21 3C11.6 3 4 10.6 4 20c0 9.4 7.6 17 17 17 3.7 0 7.1-1.2 9.9-3.2L44.1 46.9l2.8-2.8L33.9 31.1C36.5 28.1 38 24.2 38 20c0-9.4-7.6-17-17-17zM21 5c8.3 0 15 6.7 15 15s-6.7 15-15 15S6 28.3 6 20 12.7 5 21 5z'></path>
              </svg>
            </div>
          )}

          {renderableFilters.map(filter => (
            <div key={filter.fieldName} className='w-80 mb-1'>
              <FilterRenderer
                filter={filter}
                value={getFilterValue(filter.fieldName)}
                onChange={value => updateFilter(filter.fieldName, value)}
                filterContext={filterValues}
              />
            </div>
          ))}

          {widget && <div className='mb-1'>{widget}</div>}
        </div>
      </div>

      <div className='rounded-md border relative'>
        <Table>
          <TableHeader className=' bg-gray-100'>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id} className='whitespace-nowrap'>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className='relative'>
            {table.getRowModel().rows?.length > 0 &&
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}

            {table.getRowModel().rows?.length === 0 && (
              <TableRow className='h-44'>
                <TableCell colSpan={columns.length} className='text-center'>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {(isLoading || isFetching) && <Loader isAbsolute />}
      </div>

      <TablePagination
        count={count}
        page={page}
        limit={limit}
        onLimitChange={value => {
          setPage(1)
          setLimit(value)
          table.setPageSize(value)
        }}
        onPageChange={setPage}
      />
    </div>
  )
}
