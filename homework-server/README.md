# Homework Server

This is a WebSocket server built with Node.js and Express that dynamically updates its interval based on the ISO week number. The server communicates with a `numbers-letters-server` (ascii-server-v2) to fetch data and sends formatted responses to HTTP client.

**Note:** *I had to create a new ascii-server named `ascii-server-v2` as the existing one had too many docker related errors. Please refer to `ascii-server-v2` readme file for more details on the server*

## Features:
- **WebSocket endpoint** (`/ws-char-counts`) that:
  - Integrated with `numbers-letters-server` for fetching random numbers and strings.
  - Dynamically updates its interval based on the ISO week number:
    - Odd weeks: Runs every 5 seconds.
    - Even weeks: Runs every 10 seconds.
  - Sends formatted responses as per the requirements.  

- **HTTP endpoint** (`/get-client`) that:
  - Returns a simple client (HTML, JavaScript) which calls websocket endpoint `/ws-char-counts`

## Setup/Prerequisites:
- Please setup `docker` and `docker-compose` for your system ([Docker](https://www.docker.com/))  

## Steps to run the solution with Docker:
**Step 1.** Build the Docker Image:  `docker-compose build`  

**Step 2.** Start and run all the services:  `docker-compose up`  

**Step 3.** Open browser and navigate to: `http://localhost:3001/get-client`  


## Potential Improvements:
- **More unit test cases** - Add more unit test cases for both the endpoints for better coverage  

- **Implement persistent storage** - Store output history in a persistent storage as server will run out of memory if the connection is left open for long durations  

- **Better UI** - Implement better frontend with pagination to avoid browser crashing as the response payload size increases as the websocket connection is left open for long durations

- **Logging** - Replace `console.log` with a better logging mechanism to analyze faults and help investigate issues
