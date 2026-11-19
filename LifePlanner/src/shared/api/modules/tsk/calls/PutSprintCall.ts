import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponsePutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/ResponsePutSprintType'

/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for PUT Sprint (Tsk). Updates one sprint field set.
 */
export class PutSprintCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Updates a sprint and returns the persisted row.
   */
  public async execute(request: RequestPutSprintType): Promise<ResponsePutSprintType> {
    const response = await this.apiManager.call<BaseResponse<readonly ResponsePutSprintType[]>>(
      EnumTypeMethod.PUT,
      EnumTypeEndpoint.PUT_SPRINT,
      request,
    )
    const updated = this.apiManager.resolveResponse(response)
    const sprint = updated[0]

    if (!sprint) {
      throw new Error('Sprint update returned an empty payload.')
    }

    return sprint
  }
}
