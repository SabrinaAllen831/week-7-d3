"strict";

console.log("Loading app.js");

const output = document.getElementById("output");
const inputArea = document.getElementById("inputArea");
const prompt = document.getElementById("prompt");

async function getQuote() {
  try {
    const options = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    };
    const res = await fetch("https://favqs.com/api/quotes/:quote_id", options);
    if (!res.ok) {
      throw new Error("No Response");
    }
    const data = res.JSON();
  } catch (error) {
    console.log("Didn't get the body");
  }
}

async function main() {
  try {
  } catch (error) {
    console.log(error);
  }
}
