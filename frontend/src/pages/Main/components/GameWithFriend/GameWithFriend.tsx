import { FC, useCallback, useEffect } from 'react';
import { Form, FormField } from 'shared/components';
import { useForm } from 'shared/components/Form/useForm';
import styles from './GameWithFriend.module.css';
import { StorageService } from 'core/services';

interface GameWithFriendProps {
    onCreate: (time: number, timeAdd: number) => void;
}

export const GameWithFriend: FC<GameWithFriendProps> = (props) => {
    const { onCreate } = props;
    const [form] = useForm();

    useEffect(() => {
        const savedTimeConfig = StorageService.getTimeConfigForRoom();

        if (savedTimeConfig) {
            form.changeValues({
                time: savedTimeConfig.time,
                timeAdd: savedTimeConfig.timeAdd,
            });
        }
    }, []);

    const fields: FormField[] = [
        {
            name: 'time',
            type: 'phone',
            placeholder: 'Введите минуты',
            label: 'Минуты',
            defaultValue: 0,
            min: 0,
            max: 180,
            required: true,
            inputMode: 'numeric',
        },
        {
            name: 'timeAdd',
            type: 'phone',
            placeholder: 'Введите секунды',
            label: 'Время за ход',
            defaultValue: 0,
            min: 0,
            max: 60,
            required: true,
            inputMode: 'numeric',
        },
    ];

    const handleSubmit = useCallback(
        (values: any) => {
            const { time, timeAdd } = values;
            StorageService.saveTimeConfigForRoom(time, timeAdd);
            onCreate(parseInt(time) * 60, parseInt(timeAdd));
        },
        [onCreate]
    );

    return (
        <div className={styles.createForm}>
            <h2 className={styles.title}>Играть с другом</h2>

            <Form
                form={form}
                fields={fields}
                submit={{ text: 'Создать игру' }}
                onSubmit={handleSubmit}
            />
        </div>
    );
};
