# Reasoning content does not stream

When requesting a streaming chat completion from `gpt-oss-120b` the reasoning content does not stream in. Instead it shows as a single chunk. The rest of the content does stream in correctly.

## Example

```text
$ pnpm tsx examples/together-fetch-streaming.ts

Reading stream
....................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................
Stream ended, processing buffer

Total reasoning chunks: 1
Total content chunks: 853
```

## Setup

Create a `.env` file in the root directory with the following variables:

```env
# .env
TOGETHER_API_KEY=
FIREWORKS_API_KEY=
```

Install dependencies:

```text
pnpm install
```

## Usage

Run each of the following scripts to see the tool call output from the services:

| Command                                          | Description                                  | Streams reasoning               |
| ------------------------------------------------ | -------------------------------------------- | ------------------------------- |
| `pnpm tsx examples/together-fetch-streaming.ts`  | Fetch a streaming response from Together AI  | ❌ Reasoning is in single chunk |
| `pnpm tsx examples/fireworks-fetch-streaming.ts` | Fetch a streaming response from Fireworks AI | ✅                              |
