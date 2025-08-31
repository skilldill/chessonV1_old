const fs = require('fs');

const iconsDir = '../src/assets/icons';
const sharedIconsComponentsDir = '../src/shared/icons';

const getIconComponentContent = (name) =>
    `import { FC, useCallback, CSSProperties } from 'react';
import styles from './${name}.module.css';

interface ${name}Props { 
    width?: number; 
    height?: number; 
    color?: string;
    className?: string;
    style?: CSSProperties;
    onClick?: () => void;
    onMouseDown?: () => void;
    onMouseUp?: () => void;
}

export const ${name}: FC<${name}Props> = (props) => {
    const { 
        onClick, 
        onMouseDown, 
        onMouseUp, 
        width = 24, 
        height = 24, 
        color = '#e0e0e0', 
        className = '',
        style = {},
    } = props;

    const handleClick = useCallback(() => {
        !!onClick && onClick();
    }, [onClick])

    const handleMouseDown = useCallback(() => {
        !!onMouseDown && onMouseDown();
    }, [onMouseDown])

    const handleMouseUp = useCallback(() => {
        !!onMouseUp && onMouseUp();
    }, [onMouseUp])

    return (
        <div 
            className={styles.icon + ' ' + className}
            style={{ 
                ...style,
                width: width + 'px', 
                height: height + 'px',
                backgroundColor: color,
            }} 
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
        />
    );
}`;

const getIconCssContent = (fileName) =>
    `.icon {
    mask-size: cover;
    mask-repeat: no-repeat;
    mask-image: url(~assets/icons/${fileName});
}`;

const getIndexFileContent = (name) => `export * from './${name}';`;

const getComponentName = (fileName) => {
    const clearFileName = fileName.split('.svg')[0];

    const nameParts = clearFileName.split('-');

    if (nameParts.length === 1) {
        const name = nameParts[0];
        const [first, ...next] = name;

        return first.toUpperCase() + next.join('') + 'SVG';
    }

    const result = nameParts.reduce(
        (prev, next) =>
            prev.charAt(0).toUpperCase() +
            prev.slice(1) +
            (next.charAt(0).toUpperCase() + next.slice(1))
    );

    return result + 'SVG';
};

const getCommonIconsIndex = (fileNames) => {
    return (
        fileNames
            .map(
                (fileName) => `export * from './${getComponentName(fileName)}'`
            )
            .join(';\n') + ';'
    );
};

function createIconComponent(fileName, dir) {
    const componentName = getComponentName(fileName);

    const iconComponent = getIconComponentContent(componentName);
    const iconCss = getIconCssContent(fileName);
    const iconIndex = getIndexFileContent(componentName);

    const dirName = `${dir}/${componentName}`;

    fs.mkdir(dirName, (error) => {
        if (error) {
            throw new Error(error);
        }

        fs.writeFileSync(
            `${dir}/${componentName}/${componentName}.tsx`,
            iconComponent,
            (error) => {
                if (!!error) {
                    throw new Error(error);
                }
            }
        );

        fs.writeFileSync(
            `${dir}/${componentName}/${componentName}.module.css`,
            iconCss,
            (error) => {
                if (!!error) {
                    throw new Error(error);
                }
            }
        );

        fs.writeFileSync(
            `${dir}/${componentName}/index.ts`,
            iconIndex,
            (error) => {
                if (!!error) {
                    throw new Error(error);
                }
            }
        );

        console.log(`${componentName} успешно создан ⭐️`);
    });
}

function syncIcons(sourceDir, targetDir) {
    if (!fs.existsSync(sourceDir)) {
        throw new Error(`${sourceDir} not exist`);
    }

    fs.rmdir(targetDir, { recursive: true, force: true }, (error) => {
        if (error) {
            throw new Error(error);
        }

        fs.mkdir(targetDir, () => {
            fs.readdir(sourceDir, (error, fileNames) => {
                if (!!error) {
                    throw new Error(error);
                }

                const svgFiles = fileNames.filter((fileName) =>
                    fileName.includes('.svg')
                );

                svgFiles.forEach((fileName) => {
                    createIconComponent(fileName, targetDir);
                });

                fs.writeFile(
                    `${targetDir}/index.ts`,
                    getCommonIconsIndex(svgFiles),
                    (error) => {
                        if (!!error) {
                            throw new Error(error);
                        }
                    }
                );
            });
        });
    });
}

syncIcons(iconsDir, sharedIconsComponentsDir);
