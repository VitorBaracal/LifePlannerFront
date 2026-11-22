import type { ApiCallOptions, ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestGetTaskType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/structures/RequestGetTaskType'
import type { ResponseGetTaskFilterStructureType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskFilterStructureType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import { buildWebServiceListQueryParams } from '@/shared/utils/api/core/buildWebServiceListQueryParams'

/**
 * Created at: 16/11/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for GET Task (Tsk). Returns paginated task rows.
 */
export class GetTaskCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Fetches a paginated task list. Pass `filters.sprint` to keep the result on one sprint.
   */
  public async execute(
    request: RequestGetTaskType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetTaskRowType[]>> {
    const query = buildWebServiceListQueryParams(request)
    const endpoint = `${EnumTypeEndpoint.GET_TASK}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<BaseResponse<readonly ResponseGetTaskRowType[]>>(
      EnumTypeMethod.GET,
      endpoint,
      undefined,
      options,
    )

    return this.apiManager.resolvePaginatedResponse(response)
  }

  /**
   * Fetches the dynamic filter structure for GET getTask (structure=true).
   */
  public async executeFilterStructure(
    request: Pick<RequestGetTaskType, 'currentPage' | 'recordsPerPage'>,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<ResponseGetTaskFilterStructureType>> {
    const query = buildWebServiceListQueryParams({
      ...request,
      structure: true,
    })
    const endpoint = `${EnumTypeEndpoint.GET_TASK}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<
      BaseResponse<ResponseGetTaskFilterStructureType>
    >(EnumTypeMethod.GET, endpoint, undefined, options)

    return this.apiManager.resolvePaginatedResponse(response)
  }
}
