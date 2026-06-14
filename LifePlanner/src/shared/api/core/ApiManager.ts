import axios, { type AxiosRequestConfig } from 'axios'
import type { EnumTypeEndpoint } from '@/shared/enums/shared/EnumTypeEndpoint'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/shared/EnumFrontException'
import {
  EnumTypeMethod,
  type EnumTypeMethod as EnumTypeMethodValue,
} from '@/shared/enums/shared/EnumTypeMethod'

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
  ): Promise<TResponse> {
    return this.executeRequest<TResponse>(method, endpoint, body, true)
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
  ): Promise<TResponse> {
    return this.executeRequest<TResponse>(method, endpoint, body, false)
  }

  /**
   * Internal HTTP executor shared by {@link call} and {@link callPublic}.
   */
  private async executeRequest<TResponse>(
    method: EnumTypeMethodValue,
    endpoint: EnumTypeEndpoint,
    body: unknown | undefined,
    authenticated: boolean,
  ): Promise<TResponse> {
    const url = `${this.baseUrl}${endpoint}`
    const headers = this.buildHeaders(authenticated)
    const hasBody = body !== undefined && body !== null

    switch (method) {
      case EnumTypeMethod.GET: {
        const config: AxiosRequestConfig = {
          headers,
          ...(hasBody ? { data: body } : {}),
        }
        const response = await axios.get<TResponse>(url, config)
        return response.data
      }

      case EnumTypeMethod.POST: {
        const response = hasBody
          ? await axios.post<TResponse>(url, body, { headers })
          : await axios.post<TResponse>(url, undefined, { headers })
        return response.data
      }

      case EnumTypeMethod.PUT: {
        const response = hasBody
          ? await axios.put<TResponse>(url, body, { headers })
          : await axios.put<TResponse>(url, undefined, { headers })
        return response.data
      }

      case EnumTypeMethod.DELETE: {
        const response = hasBody
          ? await axios.delete<TResponse>(url, { headers, data: body })
          : await axios.delete<TResponse>(url, { headers })
        return response.data
      }

      default:
        throw new Error(
          formatFrontException(EnumFrontException.FNT00001, method),
        )
    }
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
