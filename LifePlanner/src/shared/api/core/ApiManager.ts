import axios from 'axios'
import type { EnumTypeEndpoint } from '@/shared/enums/shared/EnumTypeEndpoint'
import { EnumFrontException, formatFrontException } from '@/shared/enums/shared/EnumFrontException'
import { EnumTypeMethod, type EnumTypeMethod as EnumTypeMethodValue } from '@/shared/enums/shared/EnumTypeMethod'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Central HTTP client for LifePlanner API calls. Executes requests via axios using {@link EnumTypeMethod}, {@link EnumTypeEndpoint}, and optional body. Sends {@code Authorization: Bearer <token>} on every request.
 */
export class ApiManager {
 
  private token = ''

  public setToken(token: string): void {
    this.token = token
  }

  public clearToken(): void {
    this.token = ''
  }

  /**
   * Executes an HTTP request against the LifePlanner API.
   * @parms method, endpoint, body
   */
  public async call<TResponse>(
    method: EnumTypeMethodValue,
    endpoint: EnumTypeEndpoint,
    body?: unknown,
  ): Promise<TResponse> {
    const headers = {
      Authorization: `Bearer ${this.token}`,
    }

    const hasBody = body !== undefined && body !== null

    switch (method) {
      case EnumTypeMethod.GET: {
        const response = await axios.get<TResponse>(endpoint, {
          headers,
          ...(hasBody ? { data: body } : {}),
        })
        return response.data
      }

      case EnumTypeMethod.POST: {
        const response = hasBody
          ? await axios.post<TResponse>(endpoint, body, { headers })
          : await axios.post<TResponse>(endpoint, undefined, { headers })
        return response.data
      }

      case EnumTypeMethod.PUT: {
        const response = hasBody
          ? await axios.put<TResponse>(endpoint, body, { headers })
          : await axios.put<TResponse>(endpoint, undefined, { headers })
        return response.data
      }

      case EnumTypeMethod.DELETE: {
        const response = hasBody
          ? await axios.delete<TResponse>(endpoint, { headers, data: body })
          : await axios.delete<TResponse>(endpoint, { headers })
        return response.data
      }

      default:
        throw new Error(
          formatFrontException(EnumFrontException.FNT00001, method),
        )
    }
  }
}
