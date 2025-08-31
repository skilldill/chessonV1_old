import { FC, useCallback } from 'react';
import styles from './FENconfigurator.module.css';
import cn from 'classnames';
import { BlockWithShadow, Button } from 'shared/components';
import { Input } from 'shared/components/Form/components';
import { stateToFEN } from 'utils/FEN.utils';
import { Cell } from 'models/ChessBoard.models';
import { FigureColor } from 'models';

export interface FENconfiguratorProps {
    fromFEN?: string;
    boardState: Cell[][];
    currentColor: FigureColor;
    moveIndex: number;
}

export const FENconfigurator: FC<FENconfiguratorProps> = (props) => {
    const { fromFEN, boardState, currentColor, moveIndex } = props;

    const handleCopyFEN = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(
                stateToFEN(boardState, currentColor)
            );
        } catch (error) {
            console.error(error);
            alert('Ошибка при копировании ссылки, скопируйте ссылку вручную');
        }
    }, [boardState, currentColor]);

    return (
        <div className={cn(['gameSideBlock', styles.fenConfigurator])}>
            {/* <BlockWithShadow title="FEN">
                <div className={styles.configuratorBlock}>
                    <Input
                        value={stateToFEN(boardState, currentColor, moveIndex)}
                        disabled
                    />
                    <Button size="s" fluid onClick={handleCopyFEN}>
                        Копировать
                    </Button>
                </div>

                <div className={styles.configuratorBlock}></div>
            </BlockWithShadow>

            <BlockWithShadow title="Выбрать битое поле"></BlockWithShadow> */}
        </div>
    );
};
