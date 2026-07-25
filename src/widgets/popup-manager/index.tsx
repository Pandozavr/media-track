import { MediaForm } from '../../features/media-form';
import { DeleteMedia } from '../../features/delete-media';
import type { TPopupType } from '../../shared/types/popup-types.ts';
import type { FC } from 'react';
import { POPUP_TYPE } from '../../shared/config/const/popup.ts';
import type {
    TCreatePayload,
    TMediaData,
    TMediaType,
    TUpdatePayload,
} from '../../shared/types/media-types.ts';

type TPopupManagerProps = {
    handleClose: VoidFunction;
    createMediaData: (payload: TCreatePayload) => Promise<void>;
    updateMediaData: (id: number, payload: TUpdatePayload) => Promise<void>;
    showPopupType: TPopupType;
    deleteMedia: (id: number) => Promise<void>;
    selectedRow: TMediaData | null;
    activeTab: TMediaType;
};

export const PopupManager: FC<TPopupManagerProps> = (props) => {
    const {
        handleClose,
        deleteMedia,
        showPopupType,
        createMediaData,
        selectedRow,
        updateMediaData,
        activeTab,
    } = props;

    const isDeletePopup = showPopupType === POPUP_TYPE.Delete;

    const isCreateEditPopup =
        showPopupType === POPUP_TYPE.Create || showPopupType === POPUP_TYPE.Edit;

    if (isCreateEditPopup) {
        return (
            <MediaForm
                isShowPopup={isCreateEditPopup}
                createMediaData={createMediaData}
                updateMediaData={updateMediaData}
                handleClose={handleClose}
                selectedRow={selectedRow}
                activeTab={activeTab}
            />
        );
    }

    if (isDeletePopup && selectedRow) {
        const handleDelete = () => {
            deleteMedia(selectedRow.id);
            handleClose();
        };

        return (
            <DeleteMedia
                isShowPopup={isDeletePopup}
                handleClose={handleClose}
                handleDelete={handleDelete}
            />
        );
    }

    return null;
};
