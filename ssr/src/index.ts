import { createApp } from '@tramvai/core';
import { CommonModule } from '@tramvai/module-common';
import { SpaRouterModule } from '@tramvai/module-router';
import { RenderModule } from '@tramvai/module-render';
import { ServerModule } from '@tramvai/module-server';
import { ErrorInterceptorModule } from '@tramvai/module-error-interceptor';
import { SeoModule } from '@tramvai/module-seo';
import {
  RENDER_SLOTS,
  ResourceType,
  ResourceSlot,
} from '@tramvai/tokens-render';
import { COMBINE_REDUCERS } from '@tramvai/tokens-common';

import { commonState, profileState } from 'core/store';
import { notificationsState } from 'core/store/notificationsState/notificationsState.reducer';
import { fetchCurrentProfileAction } from 'core/actions/fetchCurrentProfileAction';
import './styles/index.css';
import { image } from './assets/square-logo.png';
import { prepareDOMaction } from 'core/actions';
import { META_DESCRIPTION, META_KEYWORDS } from 'constants/meta.consts';
import { offlineTournamentReducer } from 'core/store/offlineTournamentState';

createApp({
  name: 'ssr',
  modules: [
    CommonModule,
    SpaRouterModule,
    RenderModule.forRoot({ useStrictMode: false }),
    SeoModule.forRoot({
      metaDefault: {
        title: 'ChessOn.ru • Играйте в шахматы онлайн бесплатно',
        keywords: META_KEYWORDS.join(', '),
        description: META_DESCRIPTION,
      },
    }),
    ServerModule,
    ErrorInterceptorModule,
  ],
  providers: [
    {
      provide: RENDER_SLOTS,
      multi: true,
      useValue: {
        type: ResourceType.asIs,
        slot: ResourceSlot.HEAD_META,
        payload: `
            <link rel="icon" href="${image.src}">
            <meta name="viewport" content="width=device-width, initial-scale=1">
          `,
      },
    },
    {
      provide: COMBINE_REDUCERS,
      useValue: [
        commonState,
        profileState,
        notificationsState,
        offlineTournamentReducer,
      ],
    },
  ],
  actions: [fetchCurrentProfileAction, prepareDOMaction],
});
