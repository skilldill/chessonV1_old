import { FC, useEffect, useState } from 'react';
import {
    HAS_DIGITS,
    HAS_LOWER_REG,
    HAS_UPPER_REG,
    PASSWORD_MAX_LENGTH,
} from './PasswordWizard.consts';
import styles from './PasswordWizard.module.css';
import cn from 'classnames';
import { CloseSmallSVG, SuccessSVG } from 'shared/icons';

export interface PasswordWizardProps {
    password: string;

    onValidate: (value: boolean) => void;
}

export const PasswordWizard: FC<PasswordWizardProps> = (props) => {
    const { password, onValidate } = props;

    const [validLength, setValidLength] = useState(false);
    const [validLetters, setValidLetters] = useState(false);
    const [hasSpecialSymbols, setHasSpecialSymbols] = useState(false);

    useEffect(() => {
        setValidLength(password.length >= PASSWORD_MAX_LENGTH);
        setHasSpecialSymbols(!!password.match(HAS_DIGITS));
        setValidLetters(
            !!password.match(HAS_UPPER_REG) && !!password.match(HAS_LOWER_REG)
        );
    }, [password]);

    useEffect(() => {
        onValidate(validLength && validLetters && hasSpecialSymbols);
    }, [onValidate, validLength, validLetters, hasSpecialSymbols]);

    if (password.length === 0) return <></>;

    return (
        <div className={styles.passwordWizard}>
            <p
                className={cn(styles.wizardItem, {
                    [styles.valid]: validLength,
                })}
            >
                {validLength ? (
                    <SuccessSVG color="var(--color-green-500)" />
                ) : (
                    <CloseSmallSVG color="var(--color-red-500)" />
                )}{' '}
                содержит не менее 8 символов
            </p>

            <p
                className={cn(styles.wizardItem, {
                    [styles.valid]: validLetters,
                })}
            >
                {validLetters ? (
                    <SuccessSVG color="var(--color-green-500)" />
                ) : (
                    <CloseSmallSVG color="var(--color-red-500)" />
                )}{' '}
                содержит строчные (a-z) и прописные (A-Z)
            </p>

            <p
                className={cn(styles.wizardItem, {
                    [styles.valid]: hasSpecialSymbols,
                })}
            >
                {hasSpecialSymbols ? (
                    <SuccessSVG color="var(--color-green-500)" />
                ) : (
                    <CloseSmallSVG color="var(--color-red-500)" />
                )}{' '}
                содержит по крайней мере одну цифру (0-9)
            </p>
        </div>
    );
};
