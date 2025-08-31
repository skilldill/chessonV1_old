import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import styles from './RecoveryPassword.module.css';
import { useSearchParams } from 'react-router-dom';
import { Form, FormField } from 'shared/components';
import { useProfile } from 'core/context/Profile/useProfile';

export const RecoveryPassword: FC = () => {
    const {
        checkExistEmail,
        createRefForRecoveryPassword,
        checkExistRecoveryPasswordToken,
        recoveryPassword,
    } = useProfile();
    const [searchParams] = useSearchParams();

    const [existToken, setExistToken] = useState(true);
    const [existEmail, setExistEmail] = useState(true);
    const [recoveryRefCreated, setRecoveryRefCreated] = useState(false);
    const [passwordValidMassage, setPasswordValidMessage] = useState('');

    const recoveryToken = useMemo(
        () => searchParams.get('recoveryToken'),
        [searchParams]
    );

    const checkExistToken = useCallback(async (recoveryToken: string) => {
        const isExistToken = await checkExistRecoveryPasswordToken(
            recoveryToken
        );
        setExistToken(isExistToken);
    }, []);

    useEffect(() => {
        if (!!recoveryToken) {
            checkExistToken(recoveryToken);

            // Делаем запрос на проверку корректности токена
            // если токена нет, показать форму с email
            // если токен не корректный, показать сообщение о некорректности токена
            // если токен корректный показать форму смены пароля
        }
    }, [recoveryToken]);

    const emailFormFields: FormField[] = [
        {
            name: 'email',
            placeholder: 'Введите email',
            label: 'email',
            required: true,
            hasError: !existEmail,
            errorSign: 'Игрок с таким email не зарегистрирован в системе',
        },
    ];

    const passwordFormFields: FormField[] = [
        {
            name: 'password',
            placeholder: 'Введите email',
            label: 'Пароль',
            required: true,
            type: 'password',
            hasError: passwordValidMassage.length > 0,
            errorSign: passwordValidMassage,
        },
    ];

    const handleSubmitEmail = useCallback(async (values: any) => {
        const { email } = values;
        const isExistEmail = await checkExistEmail(email);
        setExistEmail(isExistEmail);

        if (isExistEmail) {
            createRefForRecoveryPassword(email, () => {
                setRecoveryRefCreated(true);
            });
        }
    }, []);

    const handleSubmitPassword = useCallback(
        (values: any) => {
            if (recoveryToken) {
                const { password } = values;
                recoveryPassword(recoveryToken, password, (errorMessage) => {
                    setPasswordValidMessage(errorMessage);
                });
            }
        },
        [recoveryToken]
    );

    const renderContent = () => {
        // Чтобы не занимался подбором токена
        if (!existToken)
            return (
                <>
                    <p className={styles.subTitle}>
                        Введите email на который вы регистрировались
                    </p>
                    <Form
                        fields={emailFormFields}
                        onSubmit={handleSubmitEmail}
                        submit={{ text: 'Отправить' }}
                    />
                </>
            );

        if (recoveryRefCreated)
            return (
                <p className={styles.sendedRef}>
                    Ссылка для восстановления пароля отправлена на вашу почту
                </p>
            );

        if (!recoveryToken)
            return (
                <>
                    <p className={styles.subTitle}>
                        Введите email на который вы регистрировались
                    </p>
                    <Form
                        fields={emailFormFields}
                        onSubmit={handleSubmitEmail}
                        submit={{ text: 'Отправить' }}
                    />
                </>
            );

        return (
            <>
                <p className={styles.subTitle}>Придумайте новый пароль</p>
                <Form
                    fields={passwordFormFields}
                    onSubmit={handleSubmitPassword}
                    submit={{ text: 'Обновить пароль' }}
                />
            </>
        );
    };

    return (
        <div className={styles.RecoveryPassword}>
            <h2 className={styles.title}>Восстановление пароля</h2>
            {renderContent()}
        </div>
    );
};
