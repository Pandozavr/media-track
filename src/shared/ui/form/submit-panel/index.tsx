import { Box, Button } from '@mui/material';
import type { FC } from 'react';

type TSubmitPanel = {
    handleClose: VoidFunction;
    handleSubmit?: VoidFunction;
};

export const SubmitPanel: FC<TSubmitPanel> = ({ handleClose, handleSubmit }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button type="submit" variant="contained" size="small" onClick={handleSubmit}>
            Save
        </Button>
        <Button variant="contained" color="error" size="small" onClick={handleClose}>
            Cancel
        </Button>
    </Box>
);
