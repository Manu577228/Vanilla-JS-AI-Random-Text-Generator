# AI Random Text Generator

A lightweight prompt-based AI text generator using vanilla JavaScript, HTML, CSS and the Google Gemini API, with a Node.js backend that keeps credentials out of the browser.

## Preview

![Application screenshot](Sample-UI-1.PNG)

## Features

- Prompt-based AI text generation with a scrollable output area.
- Input validation, loading state and error feedback.
- Server-side Gemini API requests and environment-based configuration.
- Safe plain-text rendering of generated responses.
- No frontend framework or external npm dependencies.

## Getting Started

Requires Node.js 22.13+ (or a newer supported release) and a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

```bash
git clone https://github.com/Manu577228/Vanilla-JS-AI-Random-Text-Generator.git
cd Vanilla-JS-AI-Random-Text-Generator
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead.

Edit the local `.env` file:

```dotenv
GEMINI_API_KEY=your_actual_api_key
GEMINI_MODEL=gemini-4-hydrogen
PORT=3000
```

Run:

```bash
npm start
```

Open http://localhost:3000, enter a prompt and click **Generate Text**. Use `npm run dev` for watch mode and `npm test` for JavaScript syntax checks.

The model is configurable: if the default is unavailable, choose a supported model from the [Gemini model documentation](https://ai.google.dev/gemini-api/docs/models) and restart the server.

## Architecture

Browser → Node.js `POST /api/generate` → Gemini API → Browser

The backend serves only the explicitly listed frontend assets. The API key is read from the server environment and sent to Gemini in a request header. Generated text is rendered using `textContent`.

## Project Structure

| File | Purpose |
| --- | --- |
| index.html | User interface |
| index.js | Browser-side form and request handling |
| style.css | Custom styling |
| server.js | HTTP server and Gemini API integration |
| package.json | Start, development and syntax-check scripts |
| .env.example | Safe environment configuration template |
| .gitignore | Excludes local credentials |
| Sample-UI-1.PNG | Interface screenshot |

## Security and Deployment

Never commit a real API key. The local `.env` file is ignored by Git. Rotate any previously exposed key.

The server binds to localhost by default. For a hosted Node.js service, configure `HOST=0.0.0.0` and set the Gemini key in the hosting provider's secret environment settings. Static-only hosting (including GitHub Pages) cannot run this backend. Before public deployment, add authentication, rate limiting and usage controls to prevent API quota abuse. The current implementation is intended for local development.

## Contributing

Fork the repository, create a feature branch, test your changes and open a pull request.

## Author

**Manu Bharadwaj** — [GitHub](https://github.com/Manu577228) · [LinkedIn](https://www.linkedin.com/in/manu-bharadwaj-3507a345/) · [YouTube](https://www.youtube.com/@code-with-Bharadwaj)

## License

[MIT License](LICENSE).
