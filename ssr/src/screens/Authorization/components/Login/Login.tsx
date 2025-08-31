import { FC, useCallback, useState } from 'react';
import { Form, FormField } from 'shared/components';
import { useForm } from 'shared/components/Form/useForm';
import styles from './Login.module.css';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useProfile } from 'hooks/useProfile';

export const Login: FC = () => {
  const [loginForm] = useForm();
  const { login } = useProfile();
  const [errorMessage, setErrorMessage] = useState<string>();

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

      login({ email, password }, (errorLog: any) => {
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
          <a
            className={styles.link}
            href={ROUTE_NAMES.authorization.replace(
              ':formName',
              'registration'
            )}
          >
            Регистрация
          </a>
        </p>

        <Form
          form={loginForm}
          fields={loginFields}
          submit={{ text: 'Войти', loading: false, size: 'm' }}
          betweenSubmitContent={
            <div>
              <a
                className={styles.link}
                href={ROUTE_NAMES.authorization.replace(
                  ':formName',
                  'recovery_password'
                )}
              >
                Не помню пароль
              </a>
            </div>
          }
          onSubmit={handleSubmit}
        />
      </div>
    </>
  );
};
