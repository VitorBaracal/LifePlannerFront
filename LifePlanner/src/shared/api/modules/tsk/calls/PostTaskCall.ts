import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestPostTaskType } from '@/shared/types/api/modules/tsk/task/webServicePostTask/structures/RequestPostTaskType'
import type { ResponsePostTaskType } from '@/shared/types/api/modules/tsk/task/webServicePostTask/structures/ResponsePostTaskType'

/**
 * Created at: 20/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for POST Task (Tsk). Creates one task under a sprint.
 */
export class PostTaskCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Creates a task and returns the persisted row.
   */
  public async execute(request: RequestPostTaskType): Promise<ResponsePostTaskType> {
    const response = await this.apiManager.call<BaseResponse<readonly ResponsePostTaskType[]>>(
      EnumTypeMethod.POST,
      EnumTypeEndpoint.POST_TASK,
      request,
    )
    const created = this.apiManager.resolveResponse(response)
    const task = created[0]

    if (!task) {
      throw new Error('Task creation returned an empty payload.')
    }

    return task
  }
}
