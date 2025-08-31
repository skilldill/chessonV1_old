import { FC, useCallback } from 'react';
import styles from './ComplaintForm.module.css';
import { useFeedback } from 'hooks';
import { useForm } from 'shared/components/Form/useForm';
import { Form, FormField } from 'shared/components';

export interface ComplaintFormProps {
    fromNickname: string;
    toNickname: string;
    onClose: () => void;
}

export const ComplaintForm: FC<ComplaintFormProps> = (props) => {
    const { fromNickname, toNickname, onClose } = props;

    const { sendComplaint } = useFeedback();

    const fields: FormField[] = [
        {
            name: 'reason',
            placeholder: 'Причина',
            label: 'Причина жалобы',
            required: true,
        },
    ];

    const handleSubmit = useCallback(
        (value: any) => {
            if (
                fromNickname.length > 0 &&
                toNickname.length > 0 &&
                value.reason.length > 0
            ) {
                sendComplaint({
                    fromNickname,
                    toNickname,
                    reason: value.reason,
                });
                onClose();
            }
        },
        [fromNickname, toNickname]
    );

    return (
        <div className={styles.ComplaintForm}>
            <p className={styles.title}>Жалоба на игрока {toNickname}</p>
            <Form
                fields={fields}
                submit={{ text: 'Отправить' }}
                onSubmit={handleSubmit}
            />
        </div>
    );
};
