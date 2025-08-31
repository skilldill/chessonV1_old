const fs = require('fs');

const flagsDir = '../src/assets/flags';
const flagsCssDir = '../src/styles';

function createCountriesCSS() {
    fs.readdir(flagsDir, (error, fileNames) => {
        if (!!error) {
            throw new Error(error);
        }

        let cssContent = '';

        fileNames.forEach((fileName) => {
            const clearFileName = fileName.split('.svg')[0];

            cssContent += `.${clearFileName} { background-image: url(~assets/flags/${fileName}); width: 21px; height: 15px}`;
        });

        fs.writeFile(`${flagsCssDir}/flags.css`, cssContent, (error) => {
            if (!!error) {
                throw new Error(error);
            }
        });
    });
}

createCountriesCSS();
