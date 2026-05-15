import React from 'react'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../pagination'
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from '../select'

type TablePaginationProps = {
  page: number
  limit: number
  count: number
  onPageChange: (page: number) => void
  onLimitChange: (limit: number) => void
}

const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  limit,
  count,
  onPageChange,
  onLimitChange,
}) => {
  const totalPages = Math.ceil(count / limit)
  const limitOptions = [10, 20, 50, 100]

  // Function to generate pages with ellipses logic
  const getPages = () => {
    const pages: (number | 'ellipsis')[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (page <= 4) {
        pages.push(1, 2, 3, 4, 5, 'ellipsis', totalPages)
      } else if (page > totalPages - 4) {
        pages.push(
          1,
          'ellipsis',
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        )
      } else {
        pages.push(1, 'ellipsis', page - 1, page, page + 1, 'ellipsis', totalPages)
      }
    }
    return pages
  }

  return (
    <Pagination className='mt-4 flex justify-between'>
      <div className='flex gap-2 items-center'>
        <strong>Rows per page</strong>

        <Select onValueChange={data => onLimitChange(Number(data))} defaultValue={String(limit)}>
          <SelectTrigger className='w-[65px]'>
            <SelectValue defaultValue={limit} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {limitOptions.map((item, index) => (
                <SelectItem value={String(item)} key={index}>
                  {item}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <PaginationContent className='flex items-center'>
        {/* Previous Button */}
        <PaginationItem>
          {/* <PaginationPrevious onClick={() => onPageChange(page - 1)} isActive={page === 1} /> */}
          <PaginationPrevious
            className={page === 1 ? 'cursor-not-allowed hover:bg-transparent' : 'cursor-pointer'}
            onClick={() => page !== 1 && onPageChange(page - 1)}
          />
        </PaginationItem>
        {/* Page Numbers and Ellipses */}
        {getPages().map((p, index) =>
          p === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem className='cursor-pointer' key={`page-${p}`}>
              <PaginationLink isActive={p === page} onClick={() => onPageChange(p as number)}>
                {p}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        {/* Next Button */}
        <PaginationItem className='cursor-pointer'>
          {/* <PaginationNext onClick={() => onPageChange(page + 1)} isActive={page === totalPages} /> */}
          <PaginationNext
            className={
              page === totalPages ? 'cursor-not-allowed hover:bg-transparent' : 'cursor-pointer'
            }
            onClick={() => page !== totalPages && onPageChange(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export default TablePagination
