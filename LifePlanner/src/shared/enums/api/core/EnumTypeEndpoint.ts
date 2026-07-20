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
  WEB_SERVICE_POST_AUTH: `${ENDPOINT_PREFIX}webServicePostAuth`,

  /**
   * User WebServices
   */
  WEB_SERVICE_GET_USER: `${ENDPOINT_PREFIX}webServiceGetUser`,
  WEB_SERVICE_POST_USER: `${ENDPOINT_PREFIX}webServicePostUser`,
  WEB_SERVICE_PUT_USER: `${ENDPOINT_PREFIX}webServicePutUser`,
  WEB_SERVICE_DELETE_USER: `${ENDPOINT_PREFIX}webServiceDeleteUser`,

  /**
   * ModuleUser WebServices
   */
  WEB_SERVICE_GET_MODULE_USER: `${ENDPOINT_PREFIX}webServiceGetModuleUser`,
  WEB_SERVICE_POST_MODULE_USER: `${ENDPOINT_PREFIX}webServicePostModuleUser`,
  WEB_SERVICE_DELETE_MODULE_USER: `${ENDPOINT_PREFIX}webServiceDeleteModuleUser`,

  /**
   * Group WebServices
   */
  WEB_SERVICE_GET_GROUP: `${ENDPOINT_PREFIX}webServiceGetGroup`,
  WEB_SERVICE_POST_GROUP: `${ENDPOINT_PREFIX}webServicePostGroup`,
  WEB_SERVICE_PUT_GROUP: `${ENDPOINT_PREFIX}webServicePutGroup`,
  WEB_SERVICE_DELETE_GROUP: `${ENDPOINT_PREFIX}webServiceDeleteGroup`,

  /**
   * GroupMember WebServices
   */
  WEB_SERVICE_POST_GROUP_MEMBER: `${ENDPOINT_PREFIX}webServicePostGroupMember`,
  WEB_SERVICE_PUT_GROUP_MEMBER: `${ENDPOINT_PREFIX}webServicePutGroupMember`,
  WEB_SERVICE_DELETE_GROUP_MEMBER: `${ENDPOINT_PREFIX}webServiceDeleteGroupMember`,

  /**
   * Log WebServices
   */
  WEB_SERVICE_GET_LOG: `${ENDPOINT_PREFIX}webServiceGetLog`,

  /**
   * Tag WebServices
   */
  WEB_SERVICE_GET_TAG: `${ENDPOINT_PREFIX}webServiceGetTag`,
  WEB_SERVICE_POST_TAG: `${ENDPOINT_PREFIX}webServicePostTag`,
  WEB_SERVICE_PUT_TAG: `${ENDPOINT_PREFIX}webServicePutTag`,
  WEB_SERVICE_DELETE_TAG: `${ENDPOINT_PREFIX}webServiceDeleteTag`,

  /**
   * Project WebServices
   */
  WEB_SERVICE_GET_PROJECT: `${ENDPOINT_PREFIX}webServiceGetProject`,
  WEB_SERVICE_POST_PROJECT: `${ENDPOINT_PREFIX}webServicePostProject`,
  WEB_SERVICE_PUT_PROJECT: `${ENDPOINT_PREFIX}webServicePutProject`,
  WEB_SERVICE_DELETE_PROJECT: `${ENDPOINT_PREFIX}webServiceDeleteProject`,

  /**
   * Task WebServices
   */
  WEB_SERVICE_GET_TASK: `${ENDPOINT_PREFIX}webServiceGetTask`,
  WEB_SERVICE_POST_TASK: `${ENDPOINT_PREFIX}webServicePostTask`,
  WEB_SERVICE_PUT_TASK: `${ENDPOINT_PREFIX}webServicePutTask`,
  WEB_SERVICE_DELETE_TASK: `${ENDPOINT_PREFIX}webServiceDeleteTask`,

  /**
   * TaskTag WebServices
   */
  WEB_SERVICE_POST_TASK_TAG: `${ENDPOINT_PREFIX}webServicePostTaskTag`,
  WEB_SERVICE_DELETE_TASK_TAG: `${ENDPOINT_PREFIX}webServiceDeleteTaskTag`,
} as const

export type EnumTypeEndpoint =  (typeof EnumTypeEndpoint)[keyof typeof EnumTypeEndpoint]