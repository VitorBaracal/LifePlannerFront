import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestDeleteTaskType } from '@/shared/types/api/modules/tsk/task/webServiceDeleteTask/structures/RequestDeleteTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for DELETE Task (Tsk). Removes one task.
 */
export class DeleteTaskCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Deletes a task.
   */
  public async execute(request: RequestDeleteTaskType): Promise<void> {
    const response = await this.apiManager.call<BaseResponse<unknown>>(
      EnumTypeMethod.DELETE,
      EnumTypeEndpoint.DELETE_TASK,
      request,
    )

    this.apiManager.resolveResponse(response)
  }
}
