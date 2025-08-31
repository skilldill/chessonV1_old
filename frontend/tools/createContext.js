const fs = require('fs');

const BASE_PATH = '../src';

const getContextTemplate = (name) =>
    `import { createContext } from 'react';
import { ${name}ContextModel } from './${name}Context.model';

export const ${name}Context = createContext<${name}ContextModel>({
    value: '',
    setValue: () => {},
})
`;

const getContextProviderTemplate = (name) =>
    `import { FC, PropsWithChildren, useState } from 'react';
import { ${name}Context } from './${name}Context';

export const ${name}ContextProvider: FC<PropsWithChildren<{}>> = ({ children }) => {
    const [value, setValue] = useState('${name}ContextValue');

    const contextValue = { value, setValue };

    return (
        <${name}Context.Provider value={contextValue}>
            { children }
        </${name}Context.Provider>
    )
}
`;

const getIndexTemplate = (name) =>
    `export * from './${name}Context';
export * from './${name}Context.provider';
`;

const getModelTemplate = (name) =>
    `export interface ${name}ContextModel {
    value: string;
    setValue: (value: string) => void;
}
`;

const getCommonIndexContent = (name, prevData) =>
    prevData +
    `
export * from './${name}';
`;

function updateCommonIndexFile(name, path) {
    try {
        const pathIndexFile = path + '/index.ts';
        fs.readFile(pathIndexFile, 'utf8', (error, data) => {
            if (error) {
                throw new Error(error);
            }

            fs.writeFileSync(pathIndexFile, getCommonIndexContent(name, data));
        });
    } catch (error) {
        console.log('Произошла ошибка при добавлении компоненты в index.ts');
    }
}

function createContext(name, targetDir) {
    let path = `${BASE_PATH}/${targetDir}`;

    if (!fs.existsSync(path)) {
        throw new Error('Директория не найдена');
    }

    if (fs.existsSync(path + '/context')) {
        path = path + '/context';
    }

    const componentDir = path + '/' + name;

    if (fs.existsSync(componentDir)) {
        console.log(`Контекст с именем ${name} уже есть в каталоге 🙈`);
        return;
    }

    try {
        fs.mkdirSync(componentDir);

        // Добавляем .tsx файл
        fs.writeFileSync(
            `${componentDir}/${name}Context.provider.tsx`,
            getContextProviderTemplate(name)
        );

        // Добавляем файл с контекстом
        fs.writeFileSync(
            `${componentDir}/${name}Context.ts`,
            getContextTemplate(name)
        );

        // Добавляем файл с моделями
        fs.writeFileSync(
            `${componentDir}/${name}Context.model.ts`,
            getModelTemplate(name)
        );

        // Добавляем index файл
        fs.writeFileSync(`${componentDir}/index.ts`, getIndexTemplate(name));

        updateCommonIndexFile(name, path);

        console.log(`${name}Context успешно добавлен 🚀`);
    } catch (error) {
        console.log('При создании контекста произошла ошибка 👀');
        console.log(error);
    }
}

const [name, path] = process.argv.slice(2);

const pathForAdd = path || 'core';

createContext(name, pathForAdd);
