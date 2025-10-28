/** Command-line tool to generate Markov text. */

const fs = require("fs");
const axios = require("axios");
const { MarkovMachine } = require("./markov");

function makeTextFromText(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}

// Handle FILE input
function makeTextFromFile(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading file: ${path}\n${err}`);
      process.exit(1);
    } else {
      makeTextFromText(data);
    }
  });
}

// Handle URL input
async function makeTextFromURL(url) {
  try {
    let resp = await axios.get(url);
    makeTextFromText(resp.data);
  } catch (err) {
    console.error(`Error fetching URL: ${url}\n${err}`);
    process.exit(1);
  }
}

// Main execution logic
let [method, path] = process.argv.slice(2);

if (method === "file") {
  makeTextFromFile(path);
} else if (method === "url") {
  makeTextFromURL(path);
} else {
  console.error("Usage: node makeText.js [file|url] [path]");
  process.exit(1);
}
