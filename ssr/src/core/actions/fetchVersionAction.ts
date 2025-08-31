import { declareAction } from '@tramvai/core';
import { ENV_MANAGER_TOKEN } from '@tramvai/module-common';

export const FETCH_VERSION_ACTION_NAME = 'FETCH_VERSION_ACTION';

export const fetchVersionAction = declareAction({
  name: FETCH_VERSION_ACTION_NAME,
  fn() {
    return this.deps.environmentManager.get('APP_VERSION');
  },
  deps: {
    environmentManager: ENV_MANAGER_TOKEN,
  },
});
