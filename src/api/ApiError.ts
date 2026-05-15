const capitalize = (str: string) =>
  typeof str === 'string' ? str.charAt(0).toUpperCase() + str.slice(1) : str

export type ErrorFields = {
  [key: string]: string[]
}

export class ApiError extends Error {
  status?: number
  errorObject: unknown[] | object | string

  constructor(error: unknown[] | object | string, status?: number) {
    let message = ApiError.formatError(error)
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errorObject = error
  }

  static formatError(error: unknown[] | object | string) {
    if (typeof error === 'string') {
      return capitalize(error)
    }

    if (Array.isArray(error)) {
      return error
        .map(e => (typeof e === 'string' ? capitalize(e) : ''))
        .filter(Boolean)
        .join('. ')
    }

    if (typeof error === 'object' && error !== null) {
      return Object.values(error)
        .flatMap(value => {
          if (Array.isArray(value)) {
            return value
              .map(e => (typeof e === 'string' ? capitalize(e) : ''))
              .filter(Boolean)
              .join('; ')
          }
          return typeof value === 'string' ? capitalize(value) : ''
        })
        .filter(Boolean)
        .join('. ')
    }
  }
}
