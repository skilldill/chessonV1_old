import { FormEvent, useCallback, useEffect } from 'react';
import { useState } from 'react';
import { FC, HTMLInputTypeAttribute, ReactNode } from 'react';
import { Button } from '../Button';
import { Input } from './components';
import styles from './Form.module.css';
import { UseFormResult } from './useForm';
import cn from 'classnames';

export interface FormField {
    name?: string;
    type?: HTMLInputTypeAttribute | 'textarea' | 'select' | 'radio';
    placeholder?: string;
    label?: string;
    options?: { value: string | number; label: string }[];
    disabled?: boolean;
    required?: boolean;
    markRequired?: boolean;
    defaultValue?: string | number;
    min?: number;
    max?: number;
    errorSign?: string;
    hasError?: boolean;
    inputMode?:
        | 'email'
        | 'search'
        | 'tel'
        | 'text'
        | 'url'
        | 'none'
        | 'numeric'
        | 'decimal'
        | undefined;

    render?: (
        formValues: { [key: string]: string | number },
        submit: () => void
    ) => ReactNode;
    onInput?: (value: string | number) => void;
    onChange?: (value: string | number) => void;
    onBlur?: (value: string | number) => void;
    onFocus?: (value: string | number) => void;
}

interface FormProps {
    fields: FormField[];
    submit?: { text: string; loading?: boolean; size?: 's' | 'm' };
    form?: UseFormResult;
    inline?: boolean;
    betweenSubmitContent?: ReactNode;

    onSubmit?: (values: { [key: string]: string | number }) => void;
    onChangeFields?: (values: { [key: string]: string | number }) => void;
    onBlurFields?: (values: { [key: string]: string | number }) => void;
}

interface FormExtension {
    Input: typeof Input;
}

export const Form: FC<FormProps> & FormExtension = (props) => {
    const {
        fields,
        submit,
        onSubmit,
        onChangeFields,
        form,
        inline,
        betweenSubmitContent,
        onBlurFields,
    } = props;

    const [formValues, setFormValues] = useState<{
        [key: string]: string | number;
    }>({});

    useEffect(() => {
        if (!!form) {
            form.changeValues = (values: any) => setFormValues(values);
            form.values = formValues;
        }
    }, [form, formValues]);

    const handleChangeField = useCallback(
        (field: FormField) => (value: string | number) => {
            setFormValues((values) => {
                const updatedValues = {
                    ...values,
                    [field.name!]: value,
                };

                !!onChangeFields && onChangeFields(updatedValues);

                return updatedValues;
            });

            const onChangeField = field.onInput || field.onChange;
            !!onChangeField && onChangeField(value);
        },
        [onChangeFields, onChangeFields]
    );

    const handleBlurFields = useCallback(() => {
        !!onBlurFields && onBlurFields(formValues);
    }, [formValues, onBlurFields]);

    const handleSubmit = useCallback(
        (event: FormEvent) => {
            event.preventDefault();

            !!onSubmit && onSubmit(formValues);
        },
        [onSubmit, formValues]
    );

    const renderField: (field: FormField) => ReactNode = useCallback(
        (field: FormField) => {
            if (field.render) {
                return field.render(
                    formValues,
                    () => !!onSubmit && onSubmit(formValues)
                );
            }

            if (field.name === undefined || field.name === '')
                throw new Error(
                    "prop 'name' required if not declared 'render'"
                );

            const { options, render, ...inputProps } = field;

            return (
                <Input
                    {...inputProps}
                    onInput={handleChangeField(field)}
                    onBlur={handleBlurFields}
                    key={field.name || Date.now()}
                    value={(formValues[field.name] as string) || ''}
                />
            );
        },
        [handleChangeField, formValues, onSubmit]
    );

    return (
        <form
            className={cn(styles.Form, { [styles.inline]: inline })}
            onSubmit={handleSubmit}
        >
            {fields.map(renderField)}
            {!!submit && (
                <>
                    {betweenSubmitContent}
                    <div
                        className={styles.buttonBlock}
                        style={inline ? {} : { marginTop: '16px' }}
                    >
                        <Button
                            fluid={!inline}
                            size={submit.size || 's'}
                            loading={submit.loading}
                        >
                            {submit.text}
                        </Button>
                    </div>
                </>
            )}
        </form>
    );
};

Form.Input = Input;
