import type { GridColDef } from '@mui/x-data-grid';
import type { TMediaData } from '../../shared/types/media-types.ts';
import { getRatingFormatter, getTextFormatter, renderActions } from './helpers.tsx';
import styles from './styles.module.css';
import type { TPopupType } from '../../shared/types/popup-types.ts';

type TGetColumnsArgs = {
    handleAction: (row: TMediaData, popupType: TPopupType) => void;
};

export const getColumns = ({ handleAction }: TGetColumnsArgs): GridColDef<TMediaData>[] => [
    {
        field: 'id',
        headerName: 'ID',
        width: 60,
    },
    {
        field: 'title',
        headerName: 'Title',
        flex: 2,
    },
    {
        field: 'item_type',
        headerName: 'Media Type',
        valueFormatter: getTextFormatter,
        flex: 1,
    },
    {
        field: 'item_status',
        headerName: 'Media Status',
        valueFormatter: getTextFormatter,
        flex: 1,
    },
    {
        field: 'watch_status',
        headerName: 'Watch Status',
        valueFormatter: getTextFormatter,
        flex: 1,
    },
    {
        field: 'rating',
        headerName: 'My Rating',
        valueFormatter: getRatingFormatter,
    },
    {
        field: 'notes',
        headerName: 'My Notes',
        flex: 2,
    },
    {
        field: 'actions',
        headerName: 'Actions',
        flex: 1,
        renderCell: renderActions({ handleAction }),
        cellClassName: styles.actions_cell,
    },
];
