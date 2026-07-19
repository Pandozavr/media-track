import type { FormOutputValues } from './validation.ts';
import type { TPayloadMediaItem } from '../../api/types.ts';
import { getPrettyText } from '../../shared/lib/utils/string.ts';

export const POPUP_FIELD_NAME = {
    TITLE: 'title',
    ITEM_TYPE: 'item_type',
    ITEM_STATUS: 'item_status',
    WATCH_STATUS: 'watch_status',
    RATING: 'rating',
    NOTES: 'notes',
} as const;

export const getPreparedPayload = ({
    item_status,
    item_type,
    watch_status,
    ...rest
}: FormOutputValues): TPayloadMediaItem => ({
    item_status: item_status.value,
    item_type: item_type.value,
    watch_status: watch_status.value,
    ...rest,
});

export const getOption = (value?: string) =>
    value ? { value, label: getPrettyText(value) } : null;
