const fs = require('fs');

const BASE_PATH = '../src';

const getComponentTemplate = (name) =>
    `import { FC } from 'react';
import styles from './${name}.module.css';

export interface ${name}Props {

}

export const ${name}: FC<${name}Props> = (props) => {
    const {} = props;

    return (
        <div className={styles.${name}}>
            ${name}
        </div>
    )
}
`;

const getCssTemplate = (name) =>
    `.${name} {
    /* Твой стиль - твоя жизнь! */
}
`;

const getIndexTemplate = (name) =>
    `export * from './${name}';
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

function createComponent(name, targetDir) {
    let path = `${BASE_PATH}/${targetDir}`;

    if (!fs.existsSync(path)) {
        throw new Error('Директория не найдена');
    }

    if (fs.existsSync(path + '/components')) {
        path = path + '/components';
    }

    const componentDir = path + '/' + name;

    if (fs.existsSync(componentDir)) {
        console.log(`Компонента ${name} уже есть в каталоге 🙈`);
        return;
    }

    try {
        fs.mkdirSync(componentDir);

        // Добавляем .tsx файл
        fs.writeFileSync(
            `${componentDir}/${name}.tsx`,
            getComponentTemplate(name)
        );

        // Добавляем .css файл
        fs.writeFileSync(
            `${componentDir}/${name}.module.css`,
            getCssTemplate(name)
        );

        // Добавляем index файл
        fs.writeFileSync(`${componentDir}/index.ts`, getIndexTemplate(name));

        updateCommonIndexFile(name, path);

        console.log(`${name} успешно добавлен 🚀`);
    } catch (error) {
        console.log('При создании компоненты произошла ошибка 👀');
        console.log(error);
    }
}

const [name, path] = process.argv.slice(2);

const pathForAdd = path || 'shared';

createComponent(name, pathForAdd);
