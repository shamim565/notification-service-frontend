import {useCallback} from 'react'
import {ZodSchema} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import {useForm, type FieldValues, type UseFormProps, type UseFormReturn} from 'react-hook-form'

export type ErrorFields = {
  [key: string]: string[]
}

export type SetErrorKey = `root.${string}`

type ZodHooksProps<T extends FieldValues> = {
  zodSchema: ZodSchema<T>
} & UseFormProps<T>

type UseZodHooksReturns<Tdata extends FieldValues> = {
  setApiError: (props: ApiErrorType) => void
} & UseFormReturn<Tdata>

export type ApiErrorType<Tdata = ErrorFields> = {
  status?: number
  errorObject: Tdata
  message: string
  name: string
}

const useZodForm = <Tdata extends FieldValues>({
  mode = 'all',
  zodSchema,
  ...hookProps
}: ZodHooksProps<Tdata>): UseZodHooksReturns<Tdata> => {
  const form = useForm<Tdata>({
    mode,
    resolver: zodResolver(zodSchema),
    ...hookProps,
  })

  const setApiError = useCallback(
    (apiError: ApiErrorType) => {
      if (apiError == null) {
        // reset error
        form.clearErrors('root')
      } else {
        // set errors by name to show under input
        Object.entries(apiError.errorObject).forEach(([key, err]) => {
          form.setError(key as SetErrorKey, {
            type: 'apiError',
            message: err.toString(),
          })
        })

        // set global message error with all errors
        form.setError('root', {
          type: 'apiError',
          message: apiError.message,
        })
      }
    },
    [form],
  )

  return {
    setApiError,
    ...form,
  }
}

export default useZodForm
