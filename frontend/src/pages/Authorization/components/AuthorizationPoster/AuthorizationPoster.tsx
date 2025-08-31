import { FC } from 'react';
import styles from './AuthorizationPoster.module.css';

export interface AuthorizationPosterProps {}

export const AuthorizationPoster: FC<AuthorizationPosterProps> = (props) => {
    const {} = props;

    return (
        <div className={styles.authorizationPoster}>
            <div className={styles.quote}>
                <p>
                    „Вы можете узнать гораздо больше из проигранной игры, чем от
                    выигранной. Вы должны проиграть сотни игр, прежде чем стать
                    хорошим игроком.“
                </p>

                <p className={styles.quoteAuthor}>Хосе Рауль Капабланка</p>
            </div>
        </div>
    );
};
