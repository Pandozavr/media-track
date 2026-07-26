import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { getColumns } from './columns.ts';
import type { FC } from 'react';
import type { TMediaData } from '../../shared/types/media-types.ts';
import type { TPopupType } from '../../shared/types/popup-types.ts';

type TGridTableProps = {
    rows: TMediaData[];
    handleAction: (row: TMediaData, popupType: TPopupType) => void;
};

export const GridTable: FC<TGridTableProps> = ({ rows, handleAction }) => (
    <Box sx={{ height: '80vh', width: '100%' }}>
        <DataGrid
            rows={rows}
            columns={getColumns({ handleAction })}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 10,
                    },
                },
                sorting: {
                    sortModel: [{ field: 'title', sort: 'asc' }],
                },
            }}
            pageSizeOptions={[10, 20]}
            disableRowSelectionOnClick
        />
    </Box>
);
