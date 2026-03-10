# ASCII Server v2

This is a simple Node.js server built with Express that generates random strings or numbers based on query parameters. The server listens on port `3000` and provides an endpoint to return random strings.

## Features
- Generate random strings of letters (default).
- Generate random strings of numbers when specified.
- Lightweight and easy to use.

## Setup/Prerequisites:
- Please setup `docker` and `docker-compose` for your system ([Docker](https://www.docker.com/))

## Steps to run with Docker:
**Step 1.** Build the Docker Image:  `docker-compose build`  

**Step 2.** Start and run all the services:  `docker-compose up`  

**Step 3.**  Access the server at: http://localhost:3000

*Navigate to http://localhost:3000/?numbersOnly=false - For string*  
*Navigate to http://localhost:3000/?numbersOnly=true - For number*
