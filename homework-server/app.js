const express = require('express');
const expressWs = require('express-ws');
const axios = require('axios'); // Import axios for making HTTP requests
const ws = require('ws');
const app = express();
const sumDigits = require('./lib/util'); // Import the sumDigits function

expressWs(app);

app.ws('/ws-char-counts', (ws, req) => {
  ws.on('message', msg => {
    console.log(`Received message: ${msg}`);
    let interval = null;
    const outputHistory = []; // Array to store all previous outputs

    const updateInterval = () => {
      const weekNumber = getISOWeekNumber(new Date());
      const duration = weekNumber % 2 === 0 ? 10000 : 5000; // 10 seconds for even weeks, 5 seconds for odd weeks
    
      if (interval) {
        clearInterval(interval);
      }
    
      const sendResponse = async () => {
        try {
          // Step 1: Request a number from numbers-letters-server
          const numberResponse = await axios.get('http://numbers-letters-server:3000/?numbersOnly=true');
          const number = numberResponse.data;
    
          // Step 2: Sum up the digits of the number
          const digitSum = sumDigits(number);
    
          // Step 3: Request strings from numbers-letters-server for the digit sum
          const stringPromises = [];
          for (let i = 0; i < digitSum; i++) {
            stringPromises.push(axios.get('http://numbers-letters-server:3000/?numbersOnly=false'));
          }
    
          // Step 4: Wait for all string requests to complete
          const stringResponses = await Promise.all(stringPromises);
          const strings = stringResponses.map((response) => response.data);
    
          // Step 5: Count character occurrences
          const charCounts = countCharacters(strings);
    
          // Step 6: Format the response
          const charCountLine = charCounts.map((count) => (count > 0 ? count : ' ')).join(' ');
          const alphabetLine = 'a  b  c  d  e  f  g  h  i  j  k  l  m  n  o  p  q  r  s  t  u  v  w  x  y  z';
          const formattedResponse = `Strings: ${strings.length}\nCharacter counts:\n${charCountLine}\n${alphabetLine}`;
    
          // Step 7: Add the formatted response to the history
          outputHistory.push(formattedResponse);
    
          // Step 8: Send all previous outputs separated by a new line
          ws.send(outputHistory.join('\n\n'));
        } catch (error) {
          console.error('Error:', error.message);
          ws.send('Failed to fetch data from numbers-letters-server');
        }
      };
    
      // Send the first response immediately
      sendResponse();
    
      // Start the interval
      interval = setInterval(sendResponse, duration);
      console.log(`Interval updated to ${duration / 1000} seconds (Week ${weekNumber})`);
    };

    // Start the interval
    updateInterval();

  ws.on('close', () => {
    clearInterval(interval);
    console.log('Client disconnected');
    });
  });
});

app.get('/get-client', (req, res) => {
    const script = `
    <html>
    <head>
      <title>Client Side</title>
    </head>
    <body>
    <label id="output"> </label>
      <script>
        const ws = new WebSocket('ws://localhost:3001/ws-char-counts');
        ws.onopen = () => {
        console.log('Connected to WebSocket');
        ws.send('Hello, server!');
        };

        ws.onmessage = (event) => {
            let outputElement = document
                .getElementById("output");
            outputElement.innerText = event.data;
        console.log(event.data);
        };

        ws.onclose = () => {
        console.log('WebSocket connection closed');
        };
      </script>
    </body>
    </html>
    `;
    res.send(script);
});

// Helper function to count character occurrences
function countCharacters(strings) {
    const charCounts = Array(26).fill(0); // Array to store counts for 'a' to 'z'
    strings.forEach((str) => {
      str.toLowerCase()
        .split('')
        .forEach((char) => {
          const index = char.charCodeAt(0) - 'a'.charCodeAt(0);
          if (index >= 0 && index < 26) {
            charCounts[index]++;
          }
        });
    });
    return charCounts;
  }

// Helper function to get the ISO week number
function getISOWeekNumber(date) {
    const target = new Date(date.valueOf());
    const dayNumber = (date.getUTCDay() + 6) % 7;
    target.setUTCDate(target.getUTCDate() - dayNumber + 3);
    const firstThursday = new Date(target.getUTCFullYear(), 0, 4);
    const weekNumber = Math.ceil(((target - firstThursday) / 86400000 + 1) / 7);
    return weekNumber;
  }

app.listen(3001, () => {
  console.log('Server started on port 3001');
});