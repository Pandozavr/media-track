import { getPrettyText } from '../../shared/lib/utils/string.ts';
import type { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import type { TMediaData } from '../../shared/types/media-types.ts';
import { Button } from '@mui/material';
import type { TPopupType } from '../../shared/types/popup-types.ts';
import { POPUP_TYPE } from '../../shared/config/const/popup.ts';

export const getTextFormatter = (value: string) => getPrettyText(value);

export const getRatingFormatter = (value: unknown) => (value ? `${value}/10` : '-');

type TRenderActionsArgs = {
    handleAction: (row: TMediaData, popupType: TPopupType) => void;
};

export const renderActions =
    ({ handleAction }: TRenderActionsArgs) =>
    (params: GridRenderCellParams<TMediaData, unknown, unknown, GridTreeNodeWithRender>) => {
        const handleEdit = () => handleAction(params.row, POPUP_TYPE.Edit);
        const handleDelete = () => handleAction(params.row, POPUP_TYPE.Delete);
        return (
            <>
                <Button variant="contained" color="primary" onClick={handleEdit}>
                    Edit
                </Button>
                <Button variant="contained" color="error" onClick={handleDelete}>
                    Delete
                </Button>
            </>
        );
    };
