import { FC } from 'react';
import { BlockWithInnerShadow, Button } from 'shared/components';
import styles from './RightBlock.module.css';
import cn from 'classnames';
import { FlagSVG, HandshakeSVG } from 'shared/icons';
import { MoveData } from 'models';
import { HistoryMovesBlock } from 'core/components';

type RightBlock = {
    isWatcher?: boolean;
    gameOver?: boolean;
    offeredDraw?: boolean;
    offeredRematch?: boolean;
    historyMoves: MoveData[];

    onAcceptDraw?: () => void;
    onOfferDraw?: () => void;
    onSurrender?: () => void;
    onAcceptRematch?: () => void;
    onOfferRematch?: () => void;
    onBack?: () => void;
};

export const RightBlock: FC<RightBlock> = (props) => {
    const {
        isWatcher,
        gameOver,
        offeredDraw,
        offeredRematch,
        historyMoves,

        onAcceptDraw,
        onOfferDraw,
        onSurrender,
        onAcceptRematch,
        onOfferRematch,
        onBack,
    } = props;

    return (
        <div className={cn(['gameSideBlock', styles.rightBlock])}>
            <div className={styles.infoBlock}>
                {isWatcher && <p>Вы вошли как зритель</p>}
            </div>

            <BlockWithInnerShadow className={styles.historyMovesBlock}>
                <div>
                    <HistoryMovesBlock
                        moves={historyMoves}
                        onChange={() => {}}
                    />
                </div>
                <div className={styles.controls}>
                    {!isWatcher && !gameOver && (
                        <>
                            {offeredDraw ? (
                                <Button blink fluid onClick={onAcceptDraw}>
                                    Принять ничью
                                </Button>
                            ) : (
                                <Button
                                    fluid
                                    onClick={onOfferDraw}
                                    icon={<HandshakeSVG color="#fff" />}
                                >
                                    Ничья
                                </Button>
                            )}

                            <Button
                                fluid
                                onClick={onSurrender}
                                icon={<FlagSVG color="#fff" />}
                                confirmText="Вы уверены что хотите сдаться?"
                            >
                                Сдаться
                            </Button>
                        </>
                    )}

                    {gameOver && (
                        <>
                            {offeredRematch ? (
                                <Button blink fluid onClick={onAcceptRematch}>
                                    Принять реванш
                                </Button>
                            ) : (
                                <Button fluid onClick={onOfferRematch}>
                                    Реванш
                                </Button>
                            )}
                        </>
                    )}

                    {(gameOver || isWatcher) && (
                        <Button fluid onClick={onBack}>
                            На главную
                        </Button>
                    )}
                </div>
            </BlockWithInnerShadow>
        </div>
    );
};
