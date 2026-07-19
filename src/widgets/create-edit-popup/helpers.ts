import type { FormOutputValues } from './validation.ts';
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
}: FormOutputValues) => ({
    item_status: item_status.value,
    item_type: item_type.value,
    watch_status: watch_status.value,
    ...rest,
});

export const getOption = <T extends string>(value?: T) =>
    value ? { value, label: getPrettyText(value) } : null;
