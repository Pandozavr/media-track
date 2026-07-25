import { type FormInputValues, type FormOutputValues, formSchema } from './validation.ts';
import type { UseFormProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getOption, getPreparedPayload, POPUP_FIELD_NAME } from './helpers.ts';
import type {
    TCreatePayload,
    TMediaData,
    TMediaType,
    TUpdatePayload,
} from '../../shared/types/media-types.ts';

type TPreparedDataProps = {
    handleClose: VoidFunction;
    createMediaData: (payload: TCreatePayload) => Promise<void>;
    updateMediaData: (id: number, payload: TUpdatePayload) => Promise<void>;
    selectedRow: TMediaData | null;
    activeTab: TMediaType;
};

export const usePreparedData = (props: TPreparedDataProps) => {
    const { createMediaData, updateMediaData, handleClose, selectedRow, activeTab } = props;

    const isEditMode = !!selectedRow;

    const onSubmit = (data: FormOutputValues) => {
        handleClose();
        if (isEditMode) return updateMediaData(selectedRow.id, getPreparedPayload(data));
        return createMediaData(getPreparedPayload(data));
    };

    const formOptions = {
        resolver: zodResolver(formSchema),
        defaultValues: {
            [POPUP_FIELD_NAME.TITLE]: selectedRow?.title || '',
            [POPUP_FIELD_NAME.ITEM_TYPE]: getOption(selectedRow?.item_type || activeTab),
            [POPUP_FIELD_NAME.ITEM_STATUS]: getOption(selectedRow?.item_status),
            [POPUP_FIELD_NAME.WATCH_STATUS]: getOption(selectedRow?.watch_status),
            [POPUP_FIELD_NAME.RATING]: selectedRow?.rating || null,
            [POPUP_FIELD_NAME.NOTES]: selectedRow?.notes || null,
        },
    } satisfies UseFormProps<FormInputValues, object, FormOutputValues>;

    return { onSubmit, formOptions };
};
