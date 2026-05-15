import autoBind from 'auto-bind'
import axios, {
  AxiosHeaders,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios'

import useAuthToken from '@/hooks/useAuthToken'
import {API_BASE_URL} from '@/config'

import {ApiError} from './ApiError'

export type ApiBaseProps = {
  commonHeaders?: Partial<Omit<AxiosHeaders, 'Accept' | 'Content-Type'>>
  timeout?: number
}

type OtherProps = Omit<AxiosRequestConfig, 'url' | 'method'>
type GetOrDeleteProps = Omit<OtherProps, 'params'>
type PutOrPostProps = Omit<OtherProps, 'data'>

export default class ApiBase {
  private axiosClient: AxiosInstance

  constructor({commonHeaders, timeout = 30000}: ApiBaseProps = {}) {
    this.axiosClient = axios.create({
      baseURL: API_BASE_URL,
      timeout,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...commonHeaders,
      },
    })

    this.axiosClient.interceptors.request.use(
      function (config: InternalAxiosRequestConfig) {
        const {authToken} = useAuthToken.getState()
        if (authToken) config.headers['Authorization'] = `Bearer ${authToken}`
        return config
      },
      function (error) {
        return Promise.reject(error)
      },
    )

    this.axiosClient.interceptors.response.use(
      response => response,
      error => {
        if (error.response) {
          if (error?.status === 401) {
            const {removeAuthToken} = useAuthToken.getState()
            removeAuthToken()
          }

          if (!error.response) {
            throw new Error('Unhandled error happened...')
          }

          const errorData = error.response?.data?.error
          throw new ApiError(errorData)
        }
      },
    )

    autoBind(this)
  }

  private async request(options: AxiosRequestConfig) {
    const response = await this.axiosClient.request(options)
    return response.data
  }

  async get<Tdata>(url: string, params?: object, rest?: GetOrDeleteProps): Promise<Tdata> {
    return this.request({url, method: 'get', params, ...rest})
  }

  async post<Tdata>(url: string, data?: object, rest?: PutOrPostProps): Promise<Tdata> {
    return this.request({url, method: 'post', data, ...rest})
  }

  async patch<Tdata>(url: string, data?: object, rest?: PutOrPostProps): Promise<Tdata> {
    return this.request({url, method: 'patch', data, ...rest})
  }

  async put<Tdata>(url: string, data?: object, rest?: PutOrPostProps): Promise<Tdata> {
    return this.request({url, method: 'put', data, ...rest})
  }

  async delete<Tdata>(url: string, params?: object, rest?: GetOrDeleteProps): Promise<Tdata> {
    return this.request({url, method: 'delete', params, ...rest})
  }
}
