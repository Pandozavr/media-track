import type { Database } from '../../database.types.ts';

export const MEDIA_STATUS = {
    ComingOut: 'COMING_OUT',
    Finished: 'FINISHED',
    Closed: 'CLOSED',
    Unknown: 'UNKNOWN',
} as const;

export const MEDIA_TYPE = {
    Movie: 'MOVIE',
    Series: 'SERIES',
    Anime: 'ANIME',
    Cartoon: 'CARTOON',
    CartoonSeries: 'CARTOON_SERIES',
} as const;

export const MEDIA_WATCH_STATUS = {
    Finished: 'FINISHED_WATCHING',
    InProgress: 'IN_PROGRESS',
    Stopped: 'STOPPED_WATCHING',
    InPlans: 'IN_THE_PLANS',
} as const;

export type TMediaType = (typeof MEDIA_TYPE)[keyof typeof MEDIA_TYPE];

export type TMediaData = Database['public']['Tables']['watched_items']['Row'];

export type TCreatePayload = Database['public']['Tables']['watched_items']['Insert'];

export type TUpdatePayload = Database['public']['Tables']['watched_items']['Update'];
