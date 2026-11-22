import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/RequestFinishTaskType'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for POST finishTask (Tsk). Marks one task as finished.
 */
export class FinishTaskCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Finishes a task and returns the persisted row.
   */
  public async execute(request: RequestFinishTaskType): Promise<ResponseFinishTaskType> {
    const response = await this.apiManager.call<BaseResponse<readonly ResponseFinishTaskType[]>>(
      EnumTypeMethod.POST,
      EnumTypeEndpoint.FINISH_TASK,
      request,
    )
    const finished = this.apiManager.resolveResponse(response)
    const task = finished[0]

    if (!task) {
      throw new Error('Task finish returned an empty payload.')
    }

    return task
  }
}
