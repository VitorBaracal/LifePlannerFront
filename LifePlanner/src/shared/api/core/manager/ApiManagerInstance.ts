import { ApiManager } from '@/shared/api/core/manager/ApiManager'

/**
 * Created at: 04/06/2026
 * Author: Vitor Guimarães TI
 * Description: Shared singleton instance of {@link ApiManager} used across dispatchers and providers.
 */
export const apiManager = new ApiManager()
