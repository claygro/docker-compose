FROM node:26-alpine3.22
WORKDIR /app
COPY package.json . 
# This . means the workdir means /app. The second means the docker working directory file or folder
#In this case /app is the working directory
RUN npm install
COPY . .
# ENV DB_USER="myuser"
# ENV DB_PORT="5432"
# ENV DB_PASSWORD="mypassword"
# ENV DB_NAME="mydatabase"
# ENV DB_HOST="db"
# we can write env like this or write in docker-compose.yml file.
CMD ["npm", "run", "start"]
