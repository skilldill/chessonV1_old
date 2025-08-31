import { COUNTRIES } from 'constants/countries';

/**
 * Возвращает найденную страну по alpha2
 * @param shortName alpha2 страны
 */
export const getCountryDto = (shortName: string) => {
    const foundCountry = COUNTRIES.find(({ alpha2 }) => alpha2 === shortName);
    return foundCountry;
};

/**
 * Возвращает CSS класс страны по alpha2
 * @param shortName alpha2 страны
 */
export const getCountryCSSclass = (shortName: string) => {
    return shortName.toUpperCase();
};
