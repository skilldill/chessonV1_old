import { FigureColor, GameResult } from 'models';
import { FC, useEffect, useState } from 'react';
import { Avatar, Button, Modal } from 'shared/components';
import styles from './ResultModal.module.css';
import cn from 'classnames';
import { getResultContent } from 'utils/game.utils';

type ResultModalProps = {
    result?: GameResult;
    offeredRematch?: boolean;

    onOfferRematch: () => void;
    onAcceptRematch: () => void;
    onBack: () => void;
};

export const ResultModal: FC<ResultModalProps> = (props) => {
    const { result, offeredRematch, onOfferRematch, onAcceptRematch, onBack } =
        props;

    const [opened, setOpened] = useState(false);

    useEffect(() => {
        setOpened(!!result);
    }, [result]);

    if (!opened) return <></>;

    const getWinColor = (result: GameResult): FigureColor | undefined => {
        switch (result.resultType) {
            case 'mat':
            case 'timeout':
                return result!.winColor;

            case 'surrender':
                return result!.winColor === 'white' ? 'black' : 'white';

            case 'draw':
            case 'pat':
                return undefined;

            default:
                return undefined;
        }
    };

    if (!result) return <></>;

    return (
        <Modal show={opened} onClose={() => setOpened(false)}>
            {!!getWinColor(result!) ? (
                <div className={styles.figures}>
                    <div
                        className={cn([
                            `king-${getWinColor(result!)}`,
                            styles.winFigure,
                        ])}
                    />
                    <div
                        className={cn([
                            `king-${
                                getWinColor(result!) === 'white'
                                    ? 'black'
                                    : 'white'
                            }`,
                            styles.loseFigure,
                        ])}
                    />
                </div>
            ) : (
                <div className={styles.figures}>
                    <div className={cn(['king-white', styles.figure])} />
                    <div className={cn(['king-black', styles.figure])} />
                </div>
            )}

            <p className={styles.content}>
                {!!result && getResultContent(result)}
            </p>

            <div className={styles.controls}>
                {offeredRematch ? (
                    <Button fluid blink onClick={onAcceptRematch}>
                        Принять реванш
                    </Button>
                ) : (
                    <Button fluid onClick={onOfferRematch}>
                        Реванш
                    </Button>
                )}

                <Button fluid onClick={onBack}>
                    На главную
                </Button>
            </div>
        </Modal>
    );
};
