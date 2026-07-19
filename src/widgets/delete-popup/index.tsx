import { Dialog, DialogContent, Typography } from '@mui/material';
import type { FC } from 'react';
import { SubmitPanel } from '../../shared/ui/form/submit-panel';

type TDeletePopupProps = {
    isShowPopup: boolean;
    handleClose: VoidFunction;
    handleDelete: VoidFunction;
};

export const DeletePopup: FC<TDeletePopupProps> = ({ isShowPopup, handleClose, handleDelete }) => (
    <Dialog open={isShowPopup} onClose={handleClose}>
        <DialogContent
            sx={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
            <Typography>Do you want to delete this record?</Typography>
            <SubmitPanel handleClose={handleClose} handleSubmit={handleDelete} />
        </DialogContent>
    </Dialog>
);
