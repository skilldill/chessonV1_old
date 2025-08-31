import { FC, useCallback } from 'react';
import { Form, FormField } from 'shared/components';
import styles from './ExternalAuth.module.css';

export interface ExternalAuthProps {}

export const ExternalAuth: FC<ExternalAuthProps> = (props) => {
    const registrationFields: FormField[] = [
        {
            name: 'password',
            type: 'password',
            placeholder: 'Введите пароль',
            label: 'Пароль',
            required: true,
        },

        {
            name: 'repeatPassword',
            type: 'password',
            placeholder: 'Введите пароль',
            label: 'Повторите пароль',
            required: true,
        },
    ];

    const handleSubmit = useCallback((values: any) => {}, []);

    return (
        <div className={styles.ExternalAuth}>
            <h2>Придумайте пароль</h2>

            <Form
                fields={registrationFields}
                submit={{ text: 'Сохранить', loading: false }}
                onSubmit={handleSubmit}
            />
        </div>
    );
};
