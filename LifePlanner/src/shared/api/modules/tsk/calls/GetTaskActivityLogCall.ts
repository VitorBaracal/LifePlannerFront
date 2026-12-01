import type { ApiCallOptions, ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestGetTaskActivityLogType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/structures/RequestGetTaskActivityLogType'
import type { ResponseGetTaskActivityLogRowType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/types/ResponseGetTaskActivityLogRowType'
import { buildWebServiceListQueryParams } from '@/shared/utils/api/core/buildWebServiceListQueryParams'

/**
 * Created at: 30/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for GET TaskActivityLog (Tsk). Returns the paginated timeline of one task.
 */
export class GetTaskActivityLogCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Fetches a page of activity rows. Pass `filters.task` to scope the timeline.
   */
  public async execute(
    request: RequestGetTaskActivityLogType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetTaskActivityLogRowType[]>> {
    const query = buildWebServiceListQueryParams(request)
    const endpoint = `${EnumTypeEndpoint.GET_TASK_ACTIVITY_LOG}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<BaseResponse<readonly ResponseGetTaskActivityLogRowType[]>>(
      EnumTypeMethod.GET,
      endpoint,
      undefined,
      options,
    )

    return this.apiManager.resolvePaginatedResponse(response)
  }
}
