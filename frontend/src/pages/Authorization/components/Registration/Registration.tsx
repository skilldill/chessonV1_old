import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Form, FormField } from 'shared/components';
import { ChevronLeftSVG } from 'shared/icons';
import { PasswordWizard } from '../PasswordWizard';
import { EMAIL_REG } from './Registration.consts';
import { RegistrationProps } from './Registration.model';
import styles from './Registration.module.css';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useProfile } from 'core/context/Profile/useProfile';
import { useInvitesWork } from './useInvitesWork';

export const Registration: FC<RegistrationProps> = () => {
    const { registration, checkExistEmail, loading } = useProfile();

    // !!!ПОЗЖЕ УДАЛИТЬ!!!
    const { showForm, inviteId } = useInvitesWork();

    const [showNextForm, setShowNextForm] = useState(false);
    const [isValidPassword, setIsValidPassword] = useState(false);
    const [nicknameErrorMessage, setNicknameErrorMessage] = useState<string>();
    const [existedEmail, setExistedEmail] = useState(false);

    const [firstPartValidation, setFirstPartValidation] = useState({
        email: '',
        password: '',
        repeatPassword: '',
    });
    const [firstPart, setFirstPart] = useState({
        email: '',
        password: '',
        repeatPassword: '',
    });

    const firstPartValid = useMemo(() => {
        if (
            firstPart.email.length === 0 ||
            firstPart.password.length === 0 ||
            firstPart.repeatPassword.length === 0
        )
            return false;

        if (firstPart.password !== firstPart.repeatPassword) return false;

        if (!isValidPassword) return false;

        if (!EMAIL_REG.test(firstPart.email)) return false;

        return true;
    }, [firstPart, isValidPassword]);

    const registrationFields: FormField[] = [
        {
            name: 'email',
            placeholder: 'Введите email',
            label: 'Электронная почта',
            required: true,
            errorSign: existedEmail
                ? 'Пользователь с такой электронной почтой уже зарегистрирован'
                : 'Указан неверный адрес эл.почты',
            hasError:
                (firstPartValidation.email.length > 0 &&
                    !EMAIL_REG.test(firstPartValidation.email)) ||
                existedEmail,
        },

        {
            name: 'password',
            type: 'password',
            placeholder: 'Введите пароль',
            label: 'Пароль',
            required: true,
            hasError:
                firstPartValidation.password.length > 0 && !isValidPassword,
        },

        {
            name: 'repeatPassword',
            type: 'password',
            placeholder: 'Введите пароль',
            label: 'Повторите пароль',
            required: true,
            hasError:
                firstPartValidation.repeatPassword.length > 0 &&
                firstPartValidation.password !==
                    firstPartValidation.repeatPassword,
            errorSign: 'Подтверждение не совпадает с паролем',
        },
    ];

    const fioFields: FormField[] = [
        {
            name: 'nickname',
            placeholder: 'Введите имя',
            label: 'Никнейм',
            required: true,
            hasError: !!nicknameErrorMessage,
            errorSign: nicknameErrorMessage,
        },
    ];

    const handleBlurFields = useCallback((values: any) => {
        const { password, repeatPassword, email } = values;
        setFirstPartValidation({
            email: email || '',
            password: password || '',
            repeatPassword: repeatPassword || '',
        });
    }, []);

    const handleChangeFields = useCallback((values: any) => {
        const { password, repeatPassword, email } = values;
        setFirstPart({
            email: email || '',
            password: password || '',
            repeatPassword: repeatPassword || '',
        });
    }, []);

    const handleNext = useCallback(
        async (values: any) => {
            if (firstPartValid) {
                const isExistedEmail = await checkExistEmail(values.email);
                setExistedEmail(!!isExistedEmail);
                setShowNextForm(!isExistedEmail);
            }
        },
        [firstPartValid]
    );

    const handleSubmit = useCallback(
        (values: any) => {
            const { firstname, lastname, nickname } = values;
            const { email, password } = firstPart;

            if (!inviteId) return;

            registration(
                { email, nickname, firstname, lastname, password, inviteId },
                (errorLog) => {
                    setNicknameErrorMessage(errorLog);
                }
            );
        },
        [firstPart, inviteId]
    );

    const startForm = useMemo(
        () => (
            <Form
                fields={registrationFields}
                submit={{ text: 'Продолжить' }}
                onSubmit={handleNext}
                onBlurFields={handleBlurFields}
                onChangeFields={handleChangeFields}
                betweenSubmitContent={
                    <PasswordWizard
                        password={firstPart.password}
                        onValidate={setIsValidPassword}
                    />
                }
            />
        ),
        [registrationFields, firstPart]
    );

    const nextForm = useMemo(
        () => (
            <Form
                fields={fioFields}
                submit={{ text: 'Зарегистрироваться', loading }}
                onSubmit={handleSubmit}
            />
        ),
        [fioFields]
    );

    if (!showForm) return <p>...Загрузка</p>;

    return (
        <div className={styles.registration}>
            {showNextForm && (
                <div
                    className={styles.backButton}
                    onClick={() => setShowNextForm(false)}
                >
                    <ChevronLeftSVG color="var(--color-grey-400)" />
                </div>
            )}

            <h2 className={styles.title}>Регистрация</h2>

            <p className={styles.loginText}>
                У вас уже есть учетная запись?
                <Link
                    className={styles.link}
                    to={ROUTE_NAMES.authorization.replace(':formName', 'login')}
                >
                    Войти
                </Link>
            </p>

            <p className={styles.steps}>Шаг {showNextForm ? 2 : 1} из 2</p>

            {showNextForm ? nextForm : startForm}
        </div>
    );
};
