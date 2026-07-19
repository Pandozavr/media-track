import { POPUP_TYPE } from '../config/const/popup.ts';

export type TPopupType = (typeof POPUP_TYPE)[keyof typeof POPUP_TYPE];
