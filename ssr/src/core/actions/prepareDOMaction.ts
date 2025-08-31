import { declareAction } from '@tramvai/core';

export const PREPARE_DOM_ACTION_NAME = 'PREPARE_DOM_ACTION';

export const prepareDOMaction = declareAction({
  name: PREPARE_DOM_ACTION_NAME,
  fn() {
    const modalRoot = document.createElement('div');
    modalRoot.id = 'modalRoot';
    document.body.appendChild(modalRoot);
    console.log(modalRoot);
  },
  conditions: {
    onlyBrowser: true,
  },
});
