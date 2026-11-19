import type { ApiCallOptions, ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestGetSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/structures/RequestGetSprintType'
import type { ResponseGetSprintFilterStructureType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintFilterStructureType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import { buildWebServiceListQueryParams } from '@/shared/utils/api/core/buildWebServiceListQueryParams'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for GET Sprint (Tsk). Returns paginated sprint rows or filter structure.
 */
export class GetSprintCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Fetches a paginated sprint list with optional filter query params.
   */
  public async execute(
    request: RequestGetSprintType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetSprintRowType[]>> {
    const query = buildWebServiceListQueryParams(request)
    const endpoint = `${EnumTypeEndpoint.GET_SPRINT}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<
      BaseResponse<readonly ResponseGetSprintRowType[]>
    >(EnumTypeMethod.GET, endpoint, undefined, options)

    return this.apiManager.resolvePaginatedResponse(response)
  }

  /**
   * Fetches the dynamic filter structure for GET getSprint (structure=true).
   */
  public async executeFilterStructure(
    request: Pick<RequestGetSprintType, 'currentPage' | 'recordsPerPage'>,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<ResponseGetSprintFilterStructureType>> {
    const query = buildWebServiceListQueryParams({
      ...request,
      structure: true,
    })
    const endpoint = `${EnumTypeEndpoint.GET_SPRINT}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<
      BaseResponse<ResponseGetSprintFilterStructureType>
    >(EnumTypeMethod.GET, endpoint, undefined, options)

    return this.apiManager.resolvePaginatedResponse(response)
  }
}
