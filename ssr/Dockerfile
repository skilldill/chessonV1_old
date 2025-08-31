FROM node:18-buster-slim

WORKDIR /app

COPY . .

# COPY dist/server /app/

# COPY package.json /app/

ENV NODE_ENV='production'

EXPOSE 3000

CMD [ "node", "--max-http-header-size=80000", "/app/dist/server/server.js" ]
# CMD [ "node", "--max-http-header-size=80000", "/app/server.js" ]
# CMD [ "node", "-e", "setInterval(() => { console.log(123) }, 3000)" ]
