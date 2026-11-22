import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestPutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/RequestPutTaskType'
import type { ResponsePutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/ResponsePutTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for PUT Task (Tsk). Updates one task field set.
 */
export class PutTaskCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Updates a task and returns the persisted row.
   */
  public async execute(request: RequestPutTaskType): Promise<ResponsePutTaskType> {
    const response = await this.apiManager.call<BaseResponse<readonly ResponsePutTaskType[]>>(
      EnumTypeMethod.PUT,
      EnumTypeEndpoint.PUT_TASK,
      request,
    )
    const updated = this.apiManager.resolveResponse(response)
    const task = updated[0]

    if (!task) {
      throw new Error('Task update returned an empty payload.')
    }

    return task
  }
}
