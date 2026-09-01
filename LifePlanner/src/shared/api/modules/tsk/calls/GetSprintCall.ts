import type { ApiManager } from '@/shared/api/core/manager/ApiManager'
import type { BaseResponse } from '@/shared/api/core/structures/BaseResponse'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import { EnumTypeEndpoint } from '@/shared/enums/api/core/EnumTypeEndpoint'
import { EnumTypeMethod } from '@/shared/enums/api/core/EnumTypeMethod'
import type { RequestGetSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/structures/RequestGetSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: API call for GET Sprint (Tsk). Returns paginated sprint rows.
 */
export class GetSprintCall {

  private readonly apiManager: ApiManager

  public constructor(apiManager: ApiManager) {
    this.apiManager = apiManager
  }

  /**
   * Fetches a paginated sprint list.
   */
  public async execute(
    request: RequestGetSprintType,
  ): Promise<PaginatedDataResponse<readonly ResponseGetSprintRowType[]>> {
    const query = new URLSearchParams({
      page: String(request.page),
      recordsPerPage: String(request.recordsPerPage),
    })

    const endpoint =
      `${EnumTypeEndpoint.GET_SPRINT}?${query.toString()}` as EnumTypeEndpoint

    const response = await this.apiManager.call<
      BaseResponse<readonly ResponseGetSprintRowType[]>
    >(EnumTypeMethod.GET, endpoint)

    return this.apiManager.resolvePaginatedResponse(response)
  }
}
