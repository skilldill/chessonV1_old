import { FC, useCallback, useEffect, useState } from 'react';
import styles from './SuggestCountries.module.css';
import { Input } from '../Form/components';
import { Dropdown } from '../Dropdown';
import { COUNTRIES } from 'constants/countries';
import { ChewronDownLargeSVG } from 'shared/icons';
import cn from 'classnames';
import { getCountryDto } from 'utils/countries.utils';

export interface SuggestCountriesProps {
    onSelect: (alpha2: string) => void;
    initialCountry?: string;
}

export const SuggestCountries: FC<SuggestCountriesProps> = (props) => {
    const { onSelect, initialCountry } = props;

    const [selectedCountry, setSelectedCountry] = useState('');
    const [foundCountries, setFoundCountries] = useState<any[]>([]);
    const [opened, setOpened] = useState(false);

    useEffect(() => {
        if (initialCountry) {
            setSelectedCountry(getCountryDto(initialCountry)?.name || '');
        }
    }, [initialCountry]);

    const handleSelect = useCallback(
        (country: any) => {
            setSelectedCountry(country.name);
            onSelect(country.alpha2);
        },
        [onSelect]
    );

    const handleInput = useCallback((value: string) => {
        setSelectedCountry(value);

        if (value.length <= 2) {
            setOpened(false);
            setFoundCountries([]);
            return;
        }

        const foundCountry = COUNTRIES.find(
            ({ name }) => name.toLowerCase() === value.toLowerCase().trimEnd()
        );

        // Сразу выбираем если нашли нужное значение
        if (!!foundCountry) handleSelect(foundCountry);

        const foundCountries = COUNTRIES.filter(({ name }) =>
            name.toLowerCase().includes(value.toLowerCase().trimEnd())
        );
        setOpened(foundCountries.length > 0);
        setFoundCountries(foundCountries);
    }, []);

    return (
        <div className={styles.suggestCountries}>
            <Dropdown
                opened={opened}
                strategy="click"
                items={foundCountries.map((country) => ({
                    text: country.name,
                    onClick: () => handleSelect(country),
                }))}
                top={70}
                right={0}
                left={0}
                disable={foundCountries.length === 0}
                onOpen={setOpened}
            >
                <Input
                    value={selectedCountry}
                    label="Страна"
                    onInput={(value) => handleInput(value as string)}
                />
            </Dropdown>
            <div
                className={cn(styles.suggestArrow, {
                    [styles.arrowReversed]: opened,
                })}
            >
                <ChewronDownLargeSVG color="var(--color-grey-300)" />
            </div>
        </div>
    );
};
