/**
 * Created at: 05/02/2026
 * Author: Vitor Guimarães TI
 * Description: Enum responsible for storing API endpoint paths. Mirror of backend EnumTypeEndpoint.
 */

export const ENDPOINT_PREFIX = '/api/v1/'

export const EnumTypeEndpoint = {

  /**
   * Auth WebServices
   */
  AUTH: `${ENDPOINT_PREFIX}auth`,

  /**
   * Tasks WebServices
   */
  GET_SPRINT: `${ENDPOINT_PREFIX}getSprint`,
  POST_SPRINT: `${ENDPOINT_PREFIX}postSprint`,
  PUT_SPRINT: `${ENDPOINT_PREFIX}putSprint`,
  DELETE_SPRINT: `${ENDPOINT_PREFIX}deleteSprint`,
  GET_TASK: `${ENDPOINT_PREFIX}getTask`,
  POST_TASK: `${ENDPOINT_PREFIX}postTask`,
  PUT_TASK: `${ENDPOINT_PREFIX}putTask`,
  DELETE_TASK: `${ENDPOINT_PREFIX}deleteTask`,
  FINISH_TASK: `${ENDPOINT_PREFIX}finishTask`,
  GET_TASK_ACTIVITY_LOG: `${ENDPOINT_PREFIX}getTaskActivityLog`,

} as const

export type EnumTypeEndpoint =  (typeof EnumTypeEndpoint)[keyof typeof EnumTypeEndpoint]