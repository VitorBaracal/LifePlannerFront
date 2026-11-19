import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestDeleteSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceDeleteSprint/structures/RequestDeleteSprintType'

/**
 * Created at: 17/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for DELETE Sprint (Tsk). Removes one sprint.
 */
export class DeleteSprintCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Deletes a sprint.
   */
  public async execute(request: RequestDeleteSprintType): Promise<void> {
    const response = await this.apiManager.call<BaseResponse<unknown>>(
      EnumTypeMethod.DELETE,
      EnumTypeEndpoint.DELETE_SPRINT,
      request,
    )

    this.apiManager.resolveResponse(response)
  }
}
