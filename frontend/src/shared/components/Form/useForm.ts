import { useState } from 'react';

export type UseFormResult = {
    values: any;
    changeValues: (values: any) => void;
};

/**
 * Хук для управления формой
 * @example const [form, setValues] = useForm();
 * @example <Form form={form} />
 * @returns [form, setValues]
 */
export const useForm = (): [UseFormResult] => {
    const form = {
        values: {},
        changeValues: () => {},
    };

    return [form];
};
