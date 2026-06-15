import type { ApiManager } from '@/shared/api/core/ApiManager'
import type { BaseResponse } from '@/shared/api/core/types/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/shared/EnumTypeEndpoint'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/shared/EnumFrontException'
import { EnumTypeMethod } from '@/shared/enums/shared/EnumTypeMethod'
import type { RequestPostAuthType } from '@/shared/mappers/types/modules/sys/auth/webServicePostAuth/structures/RequestPostAuthType'
import type { ResponsePostAuthType } from '@/shared/mappers/types/modules/sys/auth/webServicePostAuth/structures/ResponsePostAuthType'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: API call for POST Auth (Sys). Public endpoint — does not send Authorization header.
 */
export class PostAuthCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Signs in with email and password and returns the authentication payload.
   */
  public async execute(
    request: RequestPostAuthType,
  ): Promise<ResponsePostAuthType> {
    const response = await this.apiManager.callPublic<
      BaseResponse<ResponsePostAuthType[]>
    >(EnumTypeMethod.POST, EnumTypeEndpoint.WEB_SERVICE_POST_AUTH, request)

    const authList = this.apiManager.resolveResponse(response)
    const authData = authList[0]

    if (!authData) {
      throw new Error(formatFrontException(EnumFrontException.FNT00003))
    }

    return authData
  }
}
