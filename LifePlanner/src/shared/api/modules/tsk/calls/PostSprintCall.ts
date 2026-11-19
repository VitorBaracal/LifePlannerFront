import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestPostSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePostSprint/structures/RequestPostSprintType'
import type { ResponsePostSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePostSprint/structures/ResponsePostSprintType'

/**
 * Created at: 15/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for POST Sprint (Tsk). Creates one sprint for the signed-in user.
 */
export class PostSprintCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Creates a sprint and returns the persisted row.
   */
  public async execute(request: RequestPostSprintType): Promise<ResponsePostSprintType> {
    const response = await this.apiManager.call<BaseResponse<readonly ResponsePostSprintType[]>>(
      EnumTypeMethod.POST,
      EnumTypeEndpoint.POST_SPRINT,
      request,
    )
    const created = this.apiManager.resolveResponse(response)
    const sprint = created[0]

    if (!sprint) {
      throw new Error('Sprint create returned an empty payload.')
    }

    return sprint
  }
}
