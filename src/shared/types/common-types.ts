import { type TMediaData, type TMediaType } from '../../api/types.ts';

export type TDataByMediaType = Record<TMediaType, TMediaData[]>;
