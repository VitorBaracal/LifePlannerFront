import { apiManager } from '@/shared/api/core/manager/ApiManagerInstance'
import { GetSprintCall } from '@/shared/api/modules/tsk/calls/GetSprintCall'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import type { RequestGetSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/structures/RequestGetSprintType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Dispatcher for Tasks API calls. Orchestrates Tsk web services.
 */
export class TskDispatcher {

  private readonly getSprintCall: GetSprintCall

  public constructor(getSprintCall: GetSprintCall) {
    this.getSprintCall = getSprintCall
  }

  /**
   * Returns a paginated sprint list.
   */
  public async getSprints(
    request: RequestGetSprintType,
  ): Promise<PaginatedDataResponse<readonly ResponseGetSprintRowType[]>> {
    return this.getSprintCall.execute(request)
  }
}

/**
 * Shared singleton used by Tasks features and pages.
 */
export const tskDispatcher = new TskDispatcher(new GetSprintCall(apiManager))
