import { useModel } from './use-model.ts';
import { type SyntheticEvent, useEffect, useState } from 'react';
import { MEDIA_TYPE, type TMediaData, type TMediaType } from '../../../shared/types/media-types.ts';
import type { TPopupType } from '../../../shared/types/popup-types.ts';
import { POPUP_TYPE } from '../../../shared/config/const/popup.ts';

export const useViewModel = () => {
    const [activeTab, setActiveTab] = useState<TMediaType>(MEDIA_TYPE.Series);
    const [showPopupType, setShowPopupType] = useState<TPopupType>(POPUP_TYPE.None);
    const [selectedRow, setSelectedRow] = useState<TMediaData | null>(null);
    const {
        getAllMediaData,
        mediaData,
        isLoading,
        createMediaData,
        deleteMediaData,
        updateMediaData,
    } = useModel();

    useEffect(() => {
        getAllMediaData();
    }, []);

    const handleChangeTab = (_: SyntheticEvent, value: TMediaType) => setActiveTab(value);

    const closePopup = () => {
        setShowPopupType(POPUP_TYPE.None);
        setSelectedRow(null);
    };

    const showCreatePopup = () => setShowPopupType(POPUP_TYPE.Create);

    const handleAction = (row: TMediaData, popupType: TPopupType) => {
        setShowPopupType(popupType);
        setSelectedRow(row);
    };

    return {
        mediaData,
        isLoading,
        activeTab,
        handleChangeTab,
        closePopup,
        showCreatePopup,
        createMediaData,
        deleteMediaData,
        updateMediaData,
        showPopupType,
        selectedRow,
        handleAction,
    };
};
