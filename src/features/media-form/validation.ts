import { z } from 'zod';
import { POPUP_FIELD_NAME } from './helpers.ts';
import { VALIDATION_HINT } from '../../shared/config/const/validation.ts';
import { MEDIA_STATUS, MEDIA_TYPE, MEDIA_WATCH_STATUS } from '../../shared/types/media-types.ts';

const OPTION_VALIDATION = <T extends string>(values: T[]) =>
    z
        .object({
            label: z.string(),
            value: z.enum(values),
        })
        .nullable()
        .refine((value) => value !== null, { message: VALIDATION_HINT.REQUIRED_FIELD });

export const formSchema = z.object({
    [POPUP_FIELD_NAME.TITLE]: z
        .string()
        .min(1, VALIDATION_HINT.REQUIRED_FIELD)
        .max(50, VALIDATION_HINT.MAX_LENGTH + 50),
    [POPUP_FIELD_NAME.ITEM_TYPE]: OPTION_VALIDATION(Object.values(MEDIA_TYPE)),
    [POPUP_FIELD_NAME.ITEM_STATUS]: OPTION_VALIDATION(Object.values(MEDIA_STATUS)),
    [POPUP_FIELD_NAME.WATCH_STATUS]: OPTION_VALIDATION(Object.values(MEDIA_WATCH_STATUS)),
    [POPUP_FIELD_NAME.RATING]: z.number().min(0).max(10).nullable(),
    [POPUP_FIELD_NAME.NOTES]: z.string().nullable(),
});

export type FormInputValues = z.input<typeof formSchema>;
export type FormOutputValues = z.infer<typeof formSchema>;
