import { FC, PropsWithChildren, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';
import cn from 'classnames';

interface ModalProps {
    show: boolean;
    onClose?: () => void;
}

export const Modal: FC<PropsWithChildren<ModalProps>> = (props) => {
    const { children, show, onClose } = props;

    const [modalOpened, setModalOpened] = useState(false);

    const [showBackdrop, setShowBackdrop] = useState(false);
    const [showModalBody, setShowModalBody] = useState(false);

    useEffect(() => {
        if (show) {
            setModalOpened(true);

            const openTimeout = setTimeout(() => {
                setShowBackdrop(true);
                clearTimeout(openTimeout);
            }, 100);

            const showModalBodyTimeout = setTimeout(() => {
                setShowModalBody(true);
                clearTimeout(showModalBodyTimeout);
            }, 10);
        } else {
            const closeModalBodyTimeout = setTimeout(() => {
                setShowModalBody(false);
                clearTimeout(closeModalBodyTimeout);
            }, 10);

            const closeBackdropTimeout = setTimeout(() => {
                setShowBackdrop(false);
                clearTimeout(closeBackdropTimeout);
            }, 100);

            const closeTimeout = setTimeout(() => {
                setModalOpened(false);
                clearTimeout(closeTimeout);
            }, 600);
        }
    }, [show]);

    const handleClose = useCallback(() => {
        !!onClose && onClose();
    }, [onClose]);

    if (!modalOpened) return <></>;

    return createPortal(
        <div
            onClick={handleClose}
            className={cn(styles.modalBackdrop, {
                [styles.modalBackdropShow]: showBackdrop,
            })}
            onMouseMove={(event) => event.stopPropagation()}
        >
            <div
                onClick={(event) => event.stopPropagation()}
                className={cn(styles.modal, {
                    [styles.modalShow]: showModalBody,
                })}
            >
                <div className={styles.modalBody}>{children}</div>
            </div>
        </div>,
        document.getElementById('modals')!
    );
};
