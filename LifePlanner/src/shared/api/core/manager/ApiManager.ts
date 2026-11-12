import axios, { isAxiosError, isCancel, type AxiosRequestConfig } from 'axios'
import { ApiRequestError } from '@/shared/api/core/manager/ApiRequestError'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import type { ErrorResponse } from '@/shared/api/core/structures/ErrorResponse'
import type { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'
import { EnumToastRegistry } from '@/shared/enums/app/core/toast/EnumToastRegistry'
import {
  EnumTypeMethod,
  type EnumTypeMethod as EnumTypeMethodValue,
} from '@/shared/enums/api/core/EnumTypeMethod'
import { toastManager } from '@/shared/core/toast/ToastManagerInstance'

/**
 * Optional settings for {@link ApiManager.call} and {@link ApiManager.callPublic}.
 */
export type ApiCallOptions = {
  readonly signal?: AbortSignal
}

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Central HTTP client for LifePlanner API calls. Executes requests via axios using {@link EnumTypeMethod}, {@link EnumTypeEndpoint}, and optional body. Sends {@code Authorization: Bearer <token>} on authenticated requests.
 */
export class ApiManager {

  /**
   * Base URL for API requests. Defaults to {@code import.meta.env.VITE_API_URL} or empty string (same origin / Vite proxy).
   */
  private readonly baseUrl: string

  /**
   * JWT bearer token attached to authenticated outgoing requests. Empty until set by the auth layer.
   */
  private token = ''

  /**
   * Constructor
   */
  public constructor(baseUrl = import.meta.env.VITE_API_URL ?? '') {
    this.baseUrl = baseUrl
  }

  /**
   * Sets the JWT bearer token used in the Authorization header.
   */
  public setToken(token: string): void {
    this.token = token
  }

  /**
   * Clears the stored JWT bearer token.
   */
  public clearToken(): void {
    this.token = ''
  }

  /**
   * Executes an authenticated HTTP request against the LifePlanner API.
   *
   * @param method HTTP verb from {@link EnumTypeMethod}.
   * @param endpoint Route from {@link EnumTypeEndpoint}.
   * @param body Optional request payload. When omitted, the request is sent without a body.
   * @returns Parsed response body typed as {@code TResponse}.
   */
  public async call<TResponse>(
    method: EnumTypeMethodValue,
    endpoint: EnumTypeEndpoint,
    body?: unknown,
    options?: ApiCallOptions,
  ): Promise<TResponse> {
    return this.executeRequest<TResponse>(method, endpoint, body, true, options)
  }

  /**
   * Executes a public HTTP request (no Authorization header). Used by public endpoints such as POST Auth.
   *
   * @param method HTTP verb from {@link EnumTypeMethod}.
   * @param endpoint Route from {@link EnumTypeEndpoint}.
   * @param body Optional request payload. When omitted, the request is sent without a body.
   * @returns Parsed response body typed as {@code TResponse}.
   */
  public async callPublic<TResponse>(
    method: EnumTypeMethodValue,
    endpoint: EnumTypeEndpoint,
    body?: unknown,
    options?: ApiCallOptions,
  ): Promise<TResponse> {
    return this.executeRequest<TResponse>(method, endpoint, body, false, options)
  }

  /**
   * Validates a {@link BaseResponse} and returns its {@code data}. Shows an error toast and throws {@link ApiRequestError} when {@code errors} is populated.
   *
   * @param response API response returned by {@link call} or {@link callPublic}.
   * @returns The {@code data} field when the request succeeded.
   */
  public resolveResponse<TData>(response: BaseResponse<TData>): TData {
    if (response.errors) {
      this.failApiError(response.errors.code, response.errors.message)
    }

    if (response.data === null || response.data === undefined) {
      throw new Error(formatFrontException(EnumFrontException.FNT00003))
    }

    return response.data
  }

  /**
   * Validates a paginated {@link BaseResponse} and returns {@code data} plus {@code pagination}.
   */
  public resolvePaginatedResponse<TData>(
    response: BaseResponse<TData>,
  ): PaginatedDataResponse<TData> {
    if (response.errors) {
      this.failApiError(response.errors.code, response.errors.message)
    }

    if (response.data === null || response.data === undefined) {
      throw new Error(formatFrontException(EnumFrontException.FNT00003))
    }

    if (response.pagination === null || response.pagination === undefined) {
      throw new Error(formatFrontException(EnumFrontException.FNT00003))
    }

    return {
      data: response.data,
      pagination: response.pagination,
    }
  }

  /**
   * Internal HTTP executor shared by {@link call} and {@link callPublic}.
   */
  private async executeRequest<TResponse>(
    method: EnumTypeMethodValue,
    endpoint: EnumTypeEndpoint,
    body: unknown | undefined,
    authenticated: boolean,
    options?: ApiCallOptions,
  ): Promise<TResponse> {
    try {
      const url = `${this.baseUrl}${endpoint}`
      const headers = this.buildHeaders(authenticated)
      const hasBody = body !== undefined && body !== null
      const requestConfig: AxiosRequestConfig = {
        headers,
        signal: options?.signal,
      }

      switch (method) {
        case EnumTypeMethod.GET: {
          const config: AxiosRequestConfig = {
            ...requestConfig,
            ...(hasBody ? { data: body } : {}),
          }
          const response = await axios.get<TResponse>(url, config)
          return response.data
        }

        case EnumTypeMethod.POST: {
          const response = hasBody
            ? await axios.post<TResponse>(url, body, requestConfig)
            : await axios.post<TResponse>(url, undefined, requestConfig)
          return response.data
        }

        case EnumTypeMethod.PUT: {
          const response = hasBody
            ? await axios.put<TResponse>(url, body, requestConfig)
            : await axios.put<TResponse>(url, undefined, requestConfig)
          return response.data
        }

        case EnumTypeMethod.DELETE: {
          const response = hasBody
            ? await axios.delete<TResponse>(url, { ...requestConfig, data: body })
            : await axios.delete<TResponse>(url, requestConfig)
          return response.data
        }

        default:
          throw new Error(
            formatFrontException(EnumFrontException.FNT00001, method),
          )
      }
    } catch (error) {
      this.handleRequestError(error)
    }
  }

  /**
   * Shows an error toast with the API code and message, then throws {@link ApiRequestError}.
   */
  private failApiError(code: string, message: string): never {
    toastManager.showToast(EnumToastRegistry.Error, code, message)

    throw new ApiRequestError(code, message)
  }

  /**
   * Handles axios and transport failures. Shows a toast when an API error envelope is present.
   */
  private handleRequestError(error: unknown): never {
    if (isCancel(error)) {
      throw error
    }

    if (isAxiosError(error)) {
      const apiError = this.extractErrorResponse(error.response?.data)

      if (apiError) {
        this.failApiError(apiError.code, apiError.message)
      }

      this.failApiError(
        EnumFrontException.FNT00002.code,
        formatFrontException(EnumFrontException.FNT00002),
      )
    }

    throw error
  }

  /**
   * Extracts {@link ErrorResponse} from an unknown axios response body.
   */
  private extractErrorResponse(data: unknown): ErrorResponse | null {
    if (typeof data !== 'object' || data === null || !('errors' in data)) {
      return null
    }

    const errors = (data as BaseResponse<unknown>).errors

    if (
      !errors ||
      typeof errors.code !== 'string' ||
      typeof errors.message !== 'string'
    ) {
      return null
    }

    return errors
  }

  /**
   * Builds request headers. Authenticated calls include {@code Authorization: Bearer <token>}.
   */
  private buildHeaders(authenticated: boolean): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    if (authenticated) {
      headers.Authorization = `Bearer ${this.token}`
    }

    return headers
  }
}
