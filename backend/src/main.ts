import dotenv from "dotenv"

dotenv.config({
  path: "./.env"
})

import app from "./app.js";

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
})

import OpenAI from "openai";

const client = new OpenAI();

const response = await client.responses.create({
  model: "gpt-5.6-luna",
  input: "Write a one-sentence bedtime story about a unicorn."
});

console.log(response.output_text);
