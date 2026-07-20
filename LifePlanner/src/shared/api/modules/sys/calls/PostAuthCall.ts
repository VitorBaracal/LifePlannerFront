import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestPostAuthType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/structures/RequestPostAuthType'
import type { ResponsePostAuthType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/structures/ResponsePostAuthType'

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
