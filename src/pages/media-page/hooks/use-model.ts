import { useState } from 'react';
import SupabaseApiService from '../../../shared/api/supabase.ts';
import type { TDataByMediaType } from '../../../shared/types/common-types.ts';
import { groupDataByType, INITIAL_STATE } from '../helpers.ts';
import type { TCreatePayload, TUpdatePayload } from '../../../shared/types/media-types.ts';

export const useModel = () => {
    const [mediaData, setMediaData] = useState<TDataByMediaType>(INITIAL_STATE);
    const [isLoading, setIsLoading] = useState(false);

    const getAllMediaData = async () => {
        setIsLoading(true);
        const { data } = await SupabaseApiService.fetchData();

        if (data) setMediaData(groupDataByType(data));

        setIsLoading(false);
    };

    const createMediaData = async (payload: TCreatePayload) => {
        setIsLoading(true);
        await SupabaseApiService.createData(payload);
        await getAllMediaData();
    };

    const updateMediaData = async (id: number, payload: TUpdatePayload) => {
        setIsLoading(true);
        await SupabaseApiService.updateData(id, payload);
        await getAllMediaData();
    };

    const deleteMediaData = async (id: number) => {
        setIsLoading(true);
        await SupabaseApiService.deleteData(id);
        await getAllMediaData();
    };

    return {
        mediaData,
        isLoading,
        getAllMediaData,
        createMediaData,
        deleteMediaData,
        updateMediaData,
    };
};
