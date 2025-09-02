import "dotenv/config";

const payload = {
  model: "accounts/fireworks/models/gpt-oss-120b",
  messages: [
    {
      role: "system",
      content: "You are XYZ Chat, an AI assistant created by XYZ AI.",
    },
    {
      role: "user",
      content: "Why is the sky blue?",
    },
  ],
  reasoning_effort: "high",
  stream: true,
};

async function main() {
  const response = await fetch(
    "https://api.fireworks.ai/inference/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env["FIREWORKS_API_KEY"]}`,
      },
      body: JSON.stringify(payload),
    },
  );

  const textDecoder = new TextDecoderStream();

  if (!response.ok) {
    const text = await response.text();
    console.error("Error response:", text);
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  if (!response.body) {
    throw new Error("Response body is null");
  }

  const readableStream = response.body.pipeThrough(textDecoder);

  console.log("Reading stream");
  let buffer = "";
  for await (const chunk of readableStream) {
    process.stdout.write(".");
    buffer += chunk;
  }

  console.log("\nStream ended, processing buffer");

  let reasoningChunks: any[] = [];
  let contentChunks: any[] = [];

  buffer.split("\n").forEach((line) => {
    if (line.startsWith("data: ")) {
      const jsonLine = line.slice(6).trim();
      if (jsonLine === "[DONE]") {
        return;
      }
      try {
        const parsed = JSON.parse(jsonLine);
        const choices = parsed.choices;
        const delta = choices[0]?.delta;
        const reasoning = delta?.reasoning_content;
        const content = delta?.content;

        if (content) {
          contentChunks.push(content);
        }

        if (reasoning) {
          reasoningChunks.push(reasoning);
        }
      } catch (error) {
        console.error("Error parsing JSON:", error);
        console.error("Line", jsonLine);
      }
    }
  });

  console.log("Total reasoning chunks:", reasoningChunks.length);
  console.log("Total content chunks:", contentChunks.length);
}

main();
