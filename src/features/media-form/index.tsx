import { Box, Dialog, DialogContent, Typography } from '@mui/material';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { POPUP_FIELD_NAME } from './helpers.ts';
import { FormTextField } from '../../shared/ui/form/form-text-field';
import { usePreparedData } from './use-prepared-data.ts';
import { FormAutocomplete } from '../../shared/ui/form/form-autocomplete';
import {
    ITEM_TYPE_OPTIONS,
    RELEASE_STATUS_OPTIONS,
    WATCH_STATUS_OPTIONS,
} from '../../shared/config/const/options.ts';
import { SubmitPanel } from '../../shared/ui/form/submit-panel';
import type {
    TCreatePayload,
    TMediaData,
    TMediaType,
    TUpdatePayload,
} from '../../shared/types/media-types.ts';

type TMediaFormProps = {
    isShowPopup: boolean;
    handleClose: VoidFunction;
    createMediaData: (payload: TCreatePayload) => Promise<void>;
    updateMediaData: (id: number, payload: TUpdatePayload) => Promise<void>;
    selectedRow: TMediaData | null;
    activeTab: TMediaType;
};

export const MediaForm: FC<TMediaFormProps> = (props) => {
    const { isShowPopup, handleClose, createMediaData, updateMediaData, selectedRow, activeTab } =
        props;
    const { onSubmit, formOptions } = usePreparedData({
        createMediaData,
        handleClose,
        updateMediaData,
        selectedRow,
        activeTab,
    });
    const { control, handleSubmit } = useForm(formOptions);

    return (
        <Dialog open={isShowPopup} onClose={handleClose}>
            <DialogContent>
                <Box
                    sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                >
                    <Typography variant="h6">Create Record</Typography>
                    <FormTextField control={control} label="Title" name={POPUP_FIELD_NAME.TITLE} />
                    <FormAutocomplete
                        control={control}
                        label="Media Type"
                        name={POPUP_FIELD_NAME.ITEM_TYPE}
                        options={ITEM_TYPE_OPTIONS}
                    />
                    <FormAutocomplete
                        control={control}
                        label="Release Status"
                        name={POPUP_FIELD_NAME.ITEM_STATUS}
                        options={RELEASE_STATUS_OPTIONS}
                    />
                    <FormAutocomplete
                        control={control}
                        label="Watch Status"
                        name={POPUP_FIELD_NAME.WATCH_STATUS}
                        options={WATCH_STATUS_OPTIONS}
                    />
                    <FormTextField
                        control={control}
                        label="Rating"
                        name={POPUP_FIELD_NAME.RATING}
                        isNumberField
                    />
                    <FormTextField
                        control={control}
                        label="Notes"
                        name={POPUP_FIELD_NAME.NOTES}
                        isMultiLine
                    />
                    <SubmitPanel handleClose={handleClose} />
                </Box>
            </DialogContent>
        </Dialog>
    );
};
