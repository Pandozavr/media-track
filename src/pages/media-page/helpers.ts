import type { TMediaData } from '../../shared/types/media-types.ts';
import type { TDataByMediaType } from '../../shared/types/common-types.ts';

export const getProps = (itemType: string) => ({
    id: `simple-tab-${itemType}`,
    'aria-controls': `simple-tabpanel-${itemType}`,
});

export const INITIAL_STATE: TDataByMediaType = {
    ANIME: [],
    CARTOON: [],
    MOVIE: [],
    SERIES: [],
    CARTOON_SERIES: [],
};

export const groupDataByType = (items: TMediaData[]) => {
    return items.reduce<TDataByMediaType>((acc, item) => {
        acc[item.item_type].push(item);
        return acc;
    }, structuredClone(INITIAL_STATE));
};
