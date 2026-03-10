    # Using an official Node.js runtime as a parent image
    FROM node:18-alpine

    # Setting the working directory in the container
    WORKDIR /usr/src/app

    # Copying package.json and package-lock.json
    COPY package*.json ./

    # Installing dependencies
    RUN npm install

    # Copying the rest of the application code
    COPY . .

    # Exposing the port the app runs on
    EXPOSE 3000

    # Defining the command to run the app
    CMD [ "npm", "start" ]