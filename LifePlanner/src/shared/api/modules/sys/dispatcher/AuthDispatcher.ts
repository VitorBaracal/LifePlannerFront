import { apiManager } from '@/shared/api/core/manager/ApiManagerInstance'
import { PostAuthCall } from '@/shared/api/modules/sys/calls/PostAuthCall'
import type { RequestPostAuthType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/structures/RequestPostAuthType'
import type { ResponsePostAuthType } from '@/shared/types/api/modules/sys/auth/webServicePostAuth/structures/ResponsePostAuthType'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Module: Sys
 * Description: Dispatcher for authentication API calls. Orchestrates Sys auth web services.
 */
export class AuthDispatcher {

  private readonly postAuthCall: PostAuthCall

  public constructor(postAuthCall: PostAuthCall) {
    this.postAuthCall = postAuthCall
  }

  /**
   * Authenticates the user via POST Auth and returns token plus user summary.
   */
  public async login(
    request: RequestPostAuthType,
  ): Promise<ResponsePostAuthType> {
    return this.postAuthCall.execute(request)
  }
}

/**
 * Shared singleton used by providers and features.
 */
export const authDispatcher = new AuthDispatcher(new PostAuthCall(apiManager))
