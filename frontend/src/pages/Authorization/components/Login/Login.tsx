import { FC, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Form, FormField, Modal } from 'shared/components';
import { useForm } from 'shared/components/Form/useForm';
import styles from './Login.module.css';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useProfile } from 'core/context/Profile/useProfile';
import { RegInfo } from '../RegInfo';

export const Login: FC = () => {
    const [loginForm] = useForm();
    const { login, loading } = useProfile();
    const [errorMessage, setErrorMessage] = useState<string>();

    // Удалить после того как откроем регистрацию
    const [showRegInfo, setShowRegInfo] = useState(false);

    const loginFields: FormField[] = [
        {
            name: 'email',
            placeholder: 'Введите email',
            label: 'Электронная почта',
            required: true,
            markRequired: false,
            hasError: !!errorMessage,
        },
        {
            name: 'password',
            type: 'password',
            placeholder: 'Введите пароль',
            label: 'Пароль',
            required: true,
            markRequired: false,
            hasError: !!errorMessage,
            errorSign: errorMessage,
        },
    ];

    const handleSubmit = useCallback(
        (values: any) => {
            const { email, password } = values;

            login({ email, password }, (errorLog) => {
                loginForm.changeValues({ ...loginForm.values, password: '' });
                setErrorMessage(errorLog);
            });
        },
        [loginForm]
    );

    return (
        <>
            <div className={styles.Login}>
                <h2 className={styles.title}>Войти в систему</h2>

                <p className={styles.registrationText}>
                    Хотите зарегистрироваться?
                    {/* <Link
                        className={styles.link}
                        to={ROUTE_NAMES.authorization.replace(
                            ':formName',
                            'registration'
                        )}
                    >
                        Регистрация
                    </Link> */}
                    <span
                        className={styles.link}
                        onClick={() => setShowRegInfo(true)}
                    >
                        Регистрация
                    </span>
                </p>

                <Form
                    form={loginForm}
                    fields={loginFields}
                    submit={{ text: 'Войти', loading: false, size: 'm' }}
                    betweenSubmitContent={
                        <div>
                            <Link
                                className={styles.link}
                                to={ROUTE_NAMES.authorization.replace(
                                    ':formName',
                                    'recovery_password'
                                )}
                            >
                                Не помню пароль
                            </Link>
                        </div>
                    }
                    onSubmit={handleSubmit}
                />
            </div>

            <Modal show={showRegInfo} onClose={() => setShowRegInfo(false)}>
                <RegInfo />
                <div className={styles.modalInfoControls}>
                    <Button onClick={() => setShowRegInfo(false)}>
                        Понятно, спасибо!
                    </Button>
                </div>
            </Modal>
        </>
    );
};
