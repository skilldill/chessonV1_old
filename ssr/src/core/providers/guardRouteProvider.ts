import { provide } from '@tramvai/core';
import { ROUTER_GUARD_TOKEN } from '@tramvai/tokens-router';
import { STORE_TOKEN } from '@tramvai/tokens-common';

export const guardRouteProvider = provide({
  provide: ROUTER_GUARD_TOKEN,
  async useValue() {},
  deps: {
    store: STORE_TOKEN,
  },
});
