import type { ApiCallOptions } from '@/shared/api/core/manager/ApiManager'
import { apiManager } from '@/shared/api/core/manager/ApiManagerInstance'
import { DeleteSprintCall } from '@/shared/api/modules/tsk/calls/DeleteSprintCall'
import { GetSprintCall } from '@/shared/api/modules/tsk/calls/GetSprintCall'
import { GetTaskCall } from '@/shared/api/modules/tsk/calls/GetTaskCall'
import { PostSprintCall } from '@/shared/api/modules/tsk/calls/PostSprintCall'
import { PutSprintCall } from '@/shared/api/modules/tsk/calls/PutSprintCall'
import type { PaginatedDataResponse } from '@/shared/api/core/structures/PaginatedDataResponse'
import type { RequestGetSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/structures/RequestGetSprintType'
import type { ResponseGetSprintFilterStructureType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintFilterStructureType'
import type { ResponseGetSprintRowType } from '@/shared/types/api/modules/tsk/sprint/webServiceGetSprint/types/ResponseGetSprintRowType'
import type { RequestPostSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePostSprint/structures/RequestPostSprintType'
import type { ResponsePostSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePostSprint/structures/ResponsePostSprintType'
import type { RequestDeleteSprintType } from '@/shared/types/api/modules/tsk/sprint/webServiceDeleteSprint/structures/RequestDeleteSprintType'
import type { RequestPutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/RequestPutSprintType'
import type { ResponsePutSprintType } from '@/shared/types/api/modules/tsk/sprint/webServicePutSprint/structures/ResponsePutSprintType'
import type { RequestGetTaskType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/structures/RequestGetTaskType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'

/**
 * Created at: 31/08/2026
 * Author: Vitor Guimarães TI
 * Module: Tsk
 * Description: Dispatcher for Tasks API calls. Orchestrates Tsk web services.
 */
export class TskDispatcher {

  private readonly getSprintCall: GetSprintCall
  private readonly postSprintCall: PostSprintCall
  private readonly putSprintCall: PutSprintCall
  private readonly deleteSprintCall: DeleteSprintCall
  private readonly getTaskCall: GetTaskCall

  public constructor(
    getSprintCall: GetSprintCall,
    postSprintCall: PostSprintCall,
    putSprintCall: PutSprintCall,
    deleteSprintCall: DeleteSprintCall,
    getTaskCall: GetTaskCall,
  ) {
    this.getSprintCall = getSprintCall
    this.postSprintCall = postSprintCall
    this.putSprintCall = putSprintCall
    this.deleteSprintCall = deleteSprintCall
    this.getTaskCall = getTaskCall
  }

  /**
   * Returns a paginated sprint list.
   */
  public async getSprints(
    request: RequestGetSprintType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetSprintRowType[]>> {
    return this.getSprintCall.execute(request, options)
  }

  /**
   * Returns how many sprints match the filters, without loading the rows.
   */
  public async countSprints(
    filters?: Record<string, readonly string[]>,
    options?: ApiCallOptions,
  ): Promise<number> {
    const result = await this.getSprintCall.execute(
      {
        currentPage: 1,
        recordsPerPage: 1,
        filters,
      },
      options,
    )

    return result.pagination.totalRecords
  }

  /**
   * Returns the dynamic filter structure for the sprint list web service.
   */
  public async getSprintFilterStructure(
    request: Pick<RequestGetSprintType, 'currentPage' | 'recordsPerPage'>,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<ResponseGetSprintFilterStructureType>> {
    return this.getSprintCall.executeFilterStructure(request, options)
  }

  /**
   * Creates a sprint.
   */
  public async createSprint(request: RequestPostSprintType): Promise<ResponsePostSprintType> {
    return this.postSprintCall.execute(request)
  }

  /**
   * Updates a sprint. Fields left out of the request stay as they are.
   */
  public async updateSprint(request: RequestPutSprintType): Promise<ResponsePutSprintType> {
    return this.putSprintCall.execute(request)
  }

  /**
   * Deletes a sprint.
   */
  public async deleteSprint(request: RequestDeleteSprintType): Promise<void> {
    return this.deleteSprintCall.execute(request)
  }

  /**
   * Returns a paginated task list. Filter with `sprint` to stay on one sprint.
   */
  public async getTasks(
    request: RequestGetTaskType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetTaskRowType[]>> {
    return this.getTaskCall.execute(request, options)
  }

  /**
   * Returns how many tasks match the filters, without loading the rows.
   */
  public async countTasks(
    filters: Record<string, readonly string[]>,
    options?: ApiCallOptions,
  ): Promise<number> {
    const result = await this.getTaskCall.execute(
      {
        currentPage: 1,
        recordsPerPage: 1,
        filters,
      },
      options,
    )

    return result.pagination.totalRecords
  }
}

/**
 * Shared singleton used by Tasks features and pages.
 */
export const tskDispatcher = new TskDispatcher(
  new GetSprintCall(apiManager),
  new PostSprintCall(apiManager),
  new PutSprintCall(apiManager),
  new DeleteSprintCall(apiManager),
  new GetTaskCall(apiManager),
)
