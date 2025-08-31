FROM node:18-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

ENV REACT_APP_API http://chesson_api:4000

EXPOSE 3000

CMD [ "npm", "run", "start" ]