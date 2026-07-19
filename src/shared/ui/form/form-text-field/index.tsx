import { type Control, Controller, type FieldValues, type Path } from 'react-hook-form';
import { TextField } from '@mui/material';

type TFormTextFieldProps<TFieldValues extends FieldValues> = {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
    label: string;
    isNumberField?: boolean;
    isMultiLine?: boolean;
};

export const FormTextField = <TFieldValues extends FieldValues>({
    label,
    name,
    control,
    isNumberField,
    isMultiLine,
}: TFormTextFieldProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value, ...fieldProps }, fieldState: { error } }) => (
            <TextField
                {...fieldProps}
                fullWidth
                size="small"
                label={label}
                variant="outlined"
                margin="none"
                error={!!error}
                helperText={error?.message}
                type={isNumberField ? 'number' : 'text'}
                multiline={isMultiLine}
                value={value ?? ''}
                onChange={(e) => {
                    const inputValue = e.target.value;

                    if (isNumberField) {
                        onChange(inputValue === '' ? null : Number(inputValue));
                    } else {
                        onChange(inputValue);
                    }
                }}
            />
        )}
    />
);
