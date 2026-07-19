import { type Control, Controller, type FieldValues, type Path } from 'react-hook-form';
import { Autocomplete, TextField } from '@mui/material';

type TFormAutocompleteProps<TFieldValues extends FieldValues> = {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
    label: string;
    options: {
        label: string;
        value: unknown;
    }[];
};

export const FormAutocomplete = <TFieldValues extends FieldValues>({
    name,
    control,
    label,
    options,
}: TFormAutocompleteProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
            <Autocomplete
                options={options}
                value={value ?? null}
                onChange={(_, newValue) => onChange(newValue)}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        inputRef={ref}
                        label={label}
                        error={!!error}
                        helperText={error?.message}
                        size="small"
                    />
                )}
            />
        )}
    />
);
