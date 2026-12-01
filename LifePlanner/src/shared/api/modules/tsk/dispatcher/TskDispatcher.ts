import type { ApiCallOptions } from '@/shared/api/core/manager/ApiManager'
import { apiManager } from '@/shared/api/core/manager/ApiManagerInstance'
import { DeleteSprintCall } from '@/shared/api/modules/tsk/calls/DeleteSprintCall'
import { DeleteTaskCall } from '@/shared/api/modules/tsk/calls/DeleteTaskCall'
import { FinishTaskCall } from '@/shared/api/modules/tsk/calls/FinishTaskCall'
import { GetSprintCall } from '@/shared/api/modules/tsk/calls/GetSprintCall'
import { GetTaskActivityLogCall } from '@/shared/api/modules/tsk/calls/GetTaskActivityLogCall'
import { GetTaskCall } from '@/shared/api/modules/tsk/calls/GetTaskCall'
import { PostSprintCall } from '@/shared/api/modules/tsk/calls/PostSprintCall'
import { PostTaskCall } from '@/shared/api/modules/tsk/calls/PostTaskCall'
import { PutSprintCall } from '@/shared/api/modules/tsk/calls/PutSprintCall'
import { PutTaskCall } from '@/shared/api/modules/tsk/calls/PutTaskCall'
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
import type { ResponseGetTaskFilterStructureType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskFilterStructureType'
import type { ResponseGetTaskRowType } from '@/shared/types/api/modules/tsk/task/webServiceGetTask/types/ResponseGetTaskRowType'
import type { RequestPostTaskType } from '@/shared/types/api/modules/tsk/task/webServicePostTask/structures/RequestPostTaskType'
import type { ResponsePostTaskType } from '@/shared/types/api/modules/tsk/task/webServicePostTask/structures/ResponsePostTaskType'
import type { RequestPutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/RequestPutTaskType'
import type { ResponsePutTaskType } from '@/shared/types/api/modules/tsk/task/webServicePutTask/structures/ResponsePutTaskType'
import type { RequestDeleteTaskType } from '@/shared/types/api/modules/tsk/task/webServiceDeleteTask/structures/RequestDeleteTaskType'
import type { RequestFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/RequestFinishTaskType'
import type { ResponseFinishTaskType } from '@/shared/types/api/modules/tsk/task/webServiceFinishTask/structures/ResponseFinishTaskType'
import type { RequestGetTaskActivityLogType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/structures/RequestGetTaskActivityLogType'
import type { ResponseGetTaskActivityLogRowType } from '@/shared/types/api/modules/tsk/taskActivityLog/webServiceGetTaskActivityLog/types/ResponseGetTaskActivityLogRowType'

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
  private readonly postTaskCall: PostTaskCall
  private readonly putTaskCall: PutTaskCall
  private readonly deleteTaskCall: DeleteTaskCall
  private readonly finishTaskCall: FinishTaskCall
  private readonly getTaskActivityLogCall: GetTaskActivityLogCall

  public constructor(
    getSprintCall: GetSprintCall,
    postSprintCall: PostSprintCall,
    putSprintCall: PutSprintCall,
    deleteSprintCall: DeleteSprintCall,
    getTaskCall: GetTaskCall,
    postTaskCall: PostTaskCall,
    putTaskCall: PutTaskCall,
    deleteTaskCall: DeleteTaskCall,
    finishTaskCall: FinishTaskCall,
    getTaskActivityLogCall: GetTaskActivityLogCall,
  ) {
    this.getSprintCall = getSprintCall
    this.postSprintCall = postSprintCall
    this.putSprintCall = putSprintCall
    this.deleteSprintCall = deleteSprintCall
    this.getTaskCall = getTaskCall
    this.postTaskCall = postTaskCall
    this.putTaskCall = putTaskCall
    this.deleteTaskCall = deleteTaskCall
    this.finishTaskCall = finishTaskCall
    this.getTaskActivityLogCall = getTaskActivityLogCall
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

  /**
   * Returns the dynamic filter structure for the task list web service.
   */
  public async getTaskFilterStructure(
    request: Pick<RequestGetTaskType, 'currentPage' | 'recordsPerPage'>,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<ResponseGetTaskFilterStructureType>> {
    return this.getTaskCall.executeFilterStructure(request, options)
  }

  /**
   * Creates a task under a sprint.
   */
  public async createTask(request: RequestPostTaskType): Promise<ResponsePostTaskType> {
    return this.postTaskCall.execute(request)
  }

  /**
   * Updates a task. Fields left out of the request stay as they are.
   */
  public async updateTask(request: RequestPutTaskType): Promise<ResponsePutTaskType> {
    return this.putTaskCall.execute(request)
  }

  /**
   * Deletes a task.
   */
  public async deleteTask(request: RequestDeleteTaskType): Promise<void> {
    return this.deleteTaskCall.execute(request)
  }

  /**
   * Returns one page of the task activity timeline. Filter with `task`.
   */
  public async getTaskActivityLog(
    request: RequestGetTaskActivityLogType,
    options?: ApiCallOptions,
  ): Promise<PaginatedDataResponse<readonly ResponseGetTaskActivityLogRowType[]>> {
    return this.getTaskActivityLogCall.execute(request, options)
  }

  /**
   * Marks a task as finished. The update call does not accept FINISHED.
   */
  public async finishTask(request: RequestFinishTaskType): Promise<ResponseFinishTaskType> {
    return this.finishTaskCall.execute(request)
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
  new PostTaskCall(apiManager),
  new PutTaskCall(apiManager),
  new DeleteTaskCall(apiManager),
  new FinishTaskCall(apiManager),
  new GetTaskActivityLogCall(apiManager),
)
