import {
    CSSProperties,
    FC,
    PropsWithChildren,
    ReactNode,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';
import styles from './Dropdown.module.css';

interface DropdownItemProps {
    text?: string;
    style?: CSSProperties;
    condition?: boolean;
    onClick?: () => void;
    render?: () => ReactNode;
}

export interface DropdownProps {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
    element?: ReactNode;
    items?: DropdownItemProps[];
    strategy?: 'hover' | 'click';
    disable?: boolean;
    opened?: boolean;
    onOpen?: (opened: boolean) => void;
}

export const Dropdown: FC<PropsWithChildren<DropdownProps>> = (props) => {
    const {
        children,
        items,
        element,
        opened,
        onOpen,
        strategy = 'hover',
        disable = false,
        top,
        right,
        bottom,
        left,
    } = props;
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        setShowDropdown(!!opened);
    }, [opened]);

    const handleClick = useCallback(() => {
        if (strategy === 'click')
            setShowDropdown((prevValue) => {
                onOpen?.(!prevValue);
                return !prevValue;
            });
    }, [strategy, onOpen]);

    const handleHover = useCallback(() => {
        if (strategy === 'hover')
            setShowDropdown((prevValue) => {
                onOpen?.(!prevValue);
                return !prevValue;
            });
    }, [strategy, onOpen]);

    const cssPosition = useMemo(() => {
        const positions: {
            top?: number;
            right?: number;
            bottom?: number;
            left?: number;
        } = {};

        if (top !== undefined) positions.top = top;

        if (right !== undefined) positions.right = right;

        if (bottom !== undefined) positions.bottom = bottom;

        if (left !== undefined) positions.left = left;

        return positions;
    }, [top, right, bottom, left]);

    return (
        <div
            className={styles.dropdown}
            onClick={handleClick}
            onMouseEnter={handleHover}
            onMouseLeave={handleHover}
        >
            {children}

            {showDropdown &&
                !disable &&
                (!!items ? (
                    <div
                        className={styles.dropdownItems}
                        style={{ ...cssPosition }}
                    >
                        <div className={styles.dropdownContent}>
                            {items.map((item, i) =>
                                item.condition ||
                                `${item.condition}` === 'undefined' ? (
                                    <div
                                        key={i}
                                        className={styles.dropdownItem}
                                        onClick={() => item.onClick?.()}
                                        style={item.style}
                                    >
                                        {item.text}
                                    </div>
                                ) : (
                                    <></>
                                )
                            )}
                        </div>
                    </div>
                ) : (
                    <div
                        className={styles.dropdownElement}
                        style={{ top, right }}
                    >
                        {element}
                    </div>
                ))}
        </div>
    );
};
