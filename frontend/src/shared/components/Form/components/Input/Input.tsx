import {
    HTMLInputTypeAttribute,
    useCallback,
    useMemo,
    useRef,
    useState,
} from 'react';
import { FC } from 'react';
import { EyeCancelSVG, EyeSVG } from 'shared/icons';
import styles from './Input.module.css';
import cn from 'classnames';

export interface InputProps {
    name?: string;
    placeholder?: string;
    type?: HTMLInputTypeAttribute | 'textarea' | 'select' | 'radio';
    label?: string;
    disabled?: boolean;
    required?: boolean;
    value?: string;
    defaultValue?: string | number;
    min?: number;
    max?: number;
    markRequired?: boolean;
    hasError?: boolean;
    errorSign?: string;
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

    onInput?: (value: string | number) => void;
    onFocus?: (value: string | number) => void;
    onBlur?: (value: string | number) => void;
}

export const Input: FC<InputProps> = (props) => {
    const {
        name,
        type,
        value,
        inputMode,

        placeholder = '',
        label = '',
        disabled = false,
        required = false,
        markRequired = true,
        errorSign,
        hasError,

        defaultValue,
        min,
        max,

        onBlur,
        onFocus,
        onInput,
    } = props;

    const [showClear, setShowClear] = useState(false);
    const [internalType, setInternalType] = useState<string>();

    const refInput = useRef<HTMLInputElement>(null);

    const showIcon = useMemo(() => value && value.length > 0, [value]);

    const icon = useMemo(() => {
        if (internalType === 'text' && type === 'password')
            return (
                <EyeCancelSVG
                    color="#A4A5BA"
                    onClick={() => setInternalType(undefined)}
                />
            );

        if (type === 'password')
            return (
                <EyeSVG
                    color="#A4A5BA"
                    onClick={() => setInternalType('text')}
                />
            );

        return <></>;
    }, [showClear, type, internalType, refInput]);

    const handleInput = useCallback(
        (event: any) => {
            const { value } = event.currentTarget;
            setShowClear(!!value.length);
            !!onInput && onInput(value);
        },
        [onInput]
    );

    const handleFocus = useCallback(
        (event: any) => {
            const { value } = event.currentTarget;
            !!onFocus && onFocus(value);
        },
        [onFocus]
    );

    const handleBlur = useCallback(
        (event: any) => {
            const { value } = event.currentTarget;
            !!onBlur && onBlur(value);
        },
        [onBlur]
    );

    const InputElement = (propsInputElement: any) =>
        type === 'textarea' ? (
            <textarea {...propsInputElement} rows={3} />
        ) : (
            <input {...propsInputElement} />
        );

    return (
        <div className={styles.InputBlock}>
            {label && label.length > 0 && (
                <label className={styles.label}>
                    {label}
                    {required && markRequired && (
                        <span className={styles.required}>*</span>
                    )}
                </label>
            )}

            <div className={styles.inputWrap}>
                <input
                    ref={refInput}
                    className={cn(styles.Input, {
                        [styles.inputHeight]: type !== 'textarea',
                        [styles.error]: hasError,
                    })}
                    name={name}
                    value={value}
                    placeholder={placeholder}
                    type={internalType || type}
                    disabled={disabled}
                    onInput={handleInput}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    required={required}
                    defaultValue={defaultValue}
                    min={min}
                    max={max}
                    inputMode={inputMode}
                />

                {showIcon && <div className={styles.icon}>{icon}</div>}
            </div>
            {hasError && errorSign && (
                <p className={styles.errorSign}>{errorSign}</p>
            )}
        </div>
    );
};
