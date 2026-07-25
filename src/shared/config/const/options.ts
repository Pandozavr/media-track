import { getTypedValues } from '../../lib/utils/object.ts';
import { MEDIA_STATUS, MEDIA_TYPE, MEDIA_WATCH_STATUS } from '../../types/media-types.ts';
import { getPrettyText } from '../../lib/utils/string.ts';

export const RELEASE_STATUS_OPTIONS = getTypedValues(MEDIA_STATUS).map((item) => ({
    label: getPrettyText(item),
    value: item,
}));

export const ITEM_TYPE_OPTIONS = getTypedValues(MEDIA_TYPE).map((item) => ({
    label: getPrettyText(item),
    value: item,
}));

export const WATCH_STATUS_OPTIONS = getTypedValues(MEDIA_WATCH_STATUS).map((item) => ({
    label: getPrettyText(item),
    value: item,
}));
