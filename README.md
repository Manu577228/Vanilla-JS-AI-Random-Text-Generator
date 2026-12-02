<div align="center">

# ✨ AI Random Text Generator

### Turn ideas into words with Google Gemini 4.0 Hydrogen

A lightweight full-stack AI application built with **Vanilla JavaScript, HTML5, CSS3 and Node.js** — without a frontend framework or external npm dependencies.

![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22.13%2B-339933?logo=node.js&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-4.0_Hydrogen-4285F4?logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

[Getting Started](#getting-started) · [Architecture](#architecture) · [API Reference](#api-reference) · [Troubleshooting](#troubleshooting) · [Contributing](#contributing)

</div>

---

## Overview

**AI Random Text Generator** is a browser-based generative AI application that transforms natural-language prompts into AI-generated text. Whether you want to brainstorm an idea, draft an email, generate a short story, explain a technical concept or experiment with creative writing, the application provides a straightforward interface for interacting with Google's Gemini API.

Despite the name, the application does not randomly select text from a fixed collection. It sends your prompt to a generative language model, which produces a response based on the input.

The project demonstrates how a traditional HTML, CSS and JavaScript frontend can communicate with an AI service through a lightweight Node.js backend. The backend acts as an intermediary so that the Gemini API key never needs to be embedded in browser JavaScript.

## Application Preview

<div align="center">

![AI Random Text Generator application interface](Sample-UI-1.PNG)

*Application interface featuring a gradient background, prompt input and generated-text panel.*

</div>

## Table of Contents

- [Features](#features)
- [Use Cases](#use-cases)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Using the Application](#using-the-application)
- [Implementation Walkthrough](#implementation-walkthrough)
- [API Reference](#api-reference)
- [Security and Privacy](#security-and-privacy)
- [Testing and Verification](#testing-and-verification)
- [Troubleshooting](#troubleshooting)
- [Deployment](#deployment)
- [Limitations and Roadmap](#limitations-and-roadmap)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

## Features

| Feature | Description |
| --- | --- |
| AI text generation | Generate natural-language responses using the configured Gemini model. |
| Gemini 4.0 Hydrogen | Uses `gemini-4-hydrogen` as the default model; configurable without changing source code. |
| Framework-free frontend | Uses native DOM APIs, event listeners and Fetch API. |
| Lightweight backend | Uses Node.js built-in HTTP, filesystem and environment capabilities. |
| Private API credentials | Keeps the Gemini key on the server rather than in the frontend bundle. |
| Input validation | Rejects empty prompts and prompts longer than 8,000 characters. |
| Loading feedback | Displays a generating message and disables the submit button during a request. |
| Error handling | Handles invalid requests, missing configuration, upstream failures and network errors. |
| Safe output rendering | Uses `textContent` instead of inserting generated HTML. |
| Scrollable output | Keeps longer generated responses within a scrollable display area. |
| Minimal setup | No external npm packages, build step or frontend framework required. |

## Use Cases

- **Creative writing:** Generate story ideas, poems, dialogue and writing prompts.
- **Software development:** Ask for explanations of algorithms, programming concepts or sample code.
- **Professional communication:** Draft emails, descriptions and meeting summaries.
- **Learning:** Request explanations of unfamiliar topics in simple language.
- **Brainstorming:** Explore project ideas, product names or alternative approaches.
- **AI integration practice:** Study HTTP APIs, asynchronous JavaScript and server-side credential management.

AI-generated content may contain mistakes. Review responses before using them in important work.

## Technology Stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Markup | HTML5 | Form, input, button and response container |
| Presentation | CSS3 | Gradient background, layout and scrolling |
| UI components | Materialize CSS 1.0.0 | Form styling, button effects and validation toasts |
| Typography | Google Fonts / Poppins | Interface typography |
| Client logic | Vanilla JavaScript ES modules | Event handling, validation, asynchronous requests and rendering |
| Server | Node.js 22.13+ | HTTP routing, static asset serving and API integration |
| AI service | Google Gemini REST API | Natural-language text generation |
| Configuration | Environment variables | API credentials, model, port and host |
| Version control | Git and GitHub | Source management and collaboration |

Materialize and Google Fonts are loaded from external CDNs; no npm dependencies are required.

## Architecture

The application follows a small client-server architecture with a third-party AI provider.

```mermaid
flowchart TD
    U[User] --> F[HTML and CSS interface]
    F --> J[Vanilla JavaScript]
    J -->|POST /api/generate| S[Node.js HTTP server]
    E[Private environment variables] --> S
    S -->|Authenticated HTTPS request| G[Google Gemini API]
    G -->|Generated response| S
    S -->|JSON response| J
    J -->|Safe text rendering| F
```

### Why a backend?

Calling Gemini directly from browser JavaScript would expose the API key to anyone who inspects the frontend or its network requests. A server-side intermediary separates the public interface from private credentials.

The backend also centralizes model configuration, request validation, response extraction and error handling. This makes it possible to change the model without modifying the frontend.

### Request lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Server as Node.js
    participant Gemini as Gemini API
    User->>Browser: Enter prompt and submit
    Browser->>Browser: Trim and validate input
    Browser->>Browser: Disable button and show loading state
    Browser->>Server: POST /api/generate
    Server->>Server: Validate JSON and read environment
    Server->>Gemini: generateContent with API key header
    Gemini-->>Server: Candidate text or error
    Server-->>Browser: JSON response
    Browser->>Browser: Render text or error and enable button
    Browser-->>User: Display result
```

## Project Structure

```text
Vanilla-JS-AI-Random-Text-Generator/
├── .github/              # Repository configuration
├── .env.example          # Public environment template (no credentials)
├── .gitignore            # Excludes private environment files
├── index.html            # Application markup
├── index.js              # Browser-side application logic
├── style.css             # Custom styling
├── server.js             # HTTP server and Gemini integration
├── package.json          # Project metadata and npm scripts
├── Sample-UI-1.PNG       # Application screenshot
├── SECURITY.md           # Security reporting guidance
├── LICENSE               # MIT license
└── README.md             # Project documentation
```

A local `.env` file is created during setup and intentionally excluded from version control.

## Getting Started

### Prerequisites

- Node.js **22.13 or newer** (a supported LTS release is recommended).
- npm, included with Node.js.
- Git.
- A valid Gemini API key with access to the configured model.
- Internet connectivity for Gemini and the frontend CDN assets.

Verify your installation:

```bash
node --version
npm --version
git --version
```

### 1. Clone the repository

```bash
git clone https://github.com/Manu577228/Vanilla-JS-AI-Random-Text-Generator.git
cd Vanilla-JS-AI-Random-Text-Generator
```

If you already cloned the repository, use `git pull origin master` to retrieve the latest changes.

### 2. Create a Gemini API key

Visit [Google AI Studio](https://aistudio.google.com/app/apikey), create or select a suitable API key and keep it private. Model availability, quotas and billing depend on your Google account and project.

### 3. Create your local environment file

macOS / Linux:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open **.env**, not .env.example, and enter your configuration:

```dotenv
GEMINI_API_KEY=your_actual_api_key_here
GEMINI_MODEL=gemini-4-hydrogen
PORT=3000
```

Replace the placeholder with your actual key. Never commit it.

### 4. Start the application

```bash
npm start
```

Expected terminal output:

```text
Listening on port 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Keep the server running while using the application.

No npm install step is required because the server uses Node.js built-in modules.

### Available commands

| Command | Description |
| --- | --- |
| `npm start` | Start the HTTP server and load .env if present |
| `npm run dev` | Start the server in Node.js watch mode |
| `npm test` | Check JavaScript syntax for server.js and index.js |

Restart the server after changing environment variables. Press Ctrl+C to stop it.

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| GEMINI_API_KEY | Yes, for generation | None | Private Google Gemini API credential |
| GEMINI_MODEL | No | gemini-4-hydrogen | Model identifier used for generation |
| PORT | No | 3000 | HTTP listening port |
| HOST | No | 127.0.0.1 | Network interface to bind to |

The default model was successfully exercised in local development. Access to that model may vary across accounts and over time. If needed, choose an available model from the [Gemini model documentation](https://ai.google.dev/gemini-api/docs/models).

The environment template is public and contains an empty API-key field. The actual environment file is ignored by Git.

## Using the Application

1. Open the local application URL.
2. Enter a natural-language prompt in the text area.
3. Click **Generate Text**.
4. Wait while the request is processed.
5. Read the response in the **Generated Text** section.

### Example prompts

| Category | Example |
| --- | --- |
| Programming | Explain binary search in Java with time complexity. |
| Creative writing | Write a short science-fiction story about a curious robot. |
| Professional writing | Draft a polite email requesting feedback on a project. |
| Education | Explain the difference between HTTP and HTTPS. |
| Brainstorming | Suggest five beginner-friendly full-stack project ideas. |

The exact output can vary between requests. The application currently treats each prompt as a separate generation request rather than maintaining a conversation history.

## Implementation Walkthrough

### index.html — user interface

Defines the form, textarea, submit button and result container. It imports Materialize CSS, Google Fonts, the custom stylesheet and the JavaScript module.

### style.css — presentation

Provides the gradient background, typography, spacing, footer and scrollable result container.

### index.js — client-side logic

The submit handler prevents the default form navigation, trims the input and validates its length. It disables the button while a request is active and calls the backend using the browser Fetch API.

```javascript
const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
});
```

The client parses the JSON response and displays the returned text. It removes double asterisks and preserves line breaks using pre-wrap styling. The button is re-enabled in a finally block even if the request fails.

### server.js — backend logic

The backend uses Node.js built-in modules:

- `node:http` creates the HTTP server.
- `node:fs/promises` reads frontend assets.
- Native `fetch` communicates with Google.
- `process.env` provides server-side configuration.
- `AbortSignal.timeout` limits the upstream request to 30 seconds.

Only explicitly allowlisted frontend files are served. The server does not expose the project directory or the private environment file as a general static file tree.

### Gemini integration

The server sends an HTTPS POST request to:

```text
https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent
```

The model portion is configurable. The key is supplied through the x-goog-api-key header rather than a URL query parameter.

The upstream JSON request has this structure:

```json
{
  "contents": [
    {
      "parts": [
        { "text": "Explain JavaScript closures." }
      ]
    }
  ],
  "generationConfig": {
    "maxOutputTokens": 2048
  }
}
```

The server reads the first candidate's content parts, excludes parts marked as thoughts, joins the available text and returns a simplified JSON response. Missing candidate text is handled as an upstream error.

## API Reference

### Generate text

**Endpoint:** `POST /api/generate`

**Content-Type:** `application/json`

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| prompt | string | Yes | 1–8,000 characters after trimming |

The server also limits request bodies to 32,768 bytes.

Example request:

```bash
curl -i http://localhost:3000/api/generate \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Explain JavaScript in one sentence."}'
```

Illustrative successful response (HTTP 200):

```json
{
  "text": "JavaScript is a programming language used to build interactive applications."
}
```

Illustrative error response:

```json
{
  "error": "Enter a prompt of 1–8000 characters."
}
```

### HTTP status codes

| Status | Meaning |
| --- | --- |
| 200 | Text generated successfully |
| 400 | Invalid JSON or invalid prompt |
| 404 | Unknown route |
| 405 | Unsupported method for the generation endpoint |
| 413 | Request body exceeds the size limit |
| 415 | Request is not JSON |
| 429 | Gemini returned a rate-limit or quota error |
| 500 | Frontend asset could not be loaded |
| 502 | Upstream failure, timeout or missing generated text |
| 503 | Server-side Gemini API key is missing |

Upstream non-success responses other than 429 are mapped to HTTP 502. The original upstream HTTP status is logged in the server terminal for diagnosis.

## Security and Privacy

### Credential management

| File | Contains a real key? | Commit to GitHub? |
| --- | --- | --- |
| .env | Yes | **Never** |
| .env.example | No | Yes |
| .gitignore | No | Yes |

Verify that your environment file is ignored:

```bash
git check-ignore .env
git status
```

The first command should print .env. Updating only the ignored local environment file does not require a commit or push.

### If GitHub blocks a secret-containing push

Do not bypass GitHub push protection. Move the credential into the ignored .env file, remove it from the affected commits before pushing, and rotate the key. See [GitHub's push protection documentation](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection).

Simply deleting the key in a later commit does not remove it from earlier Git history.

### Current safeguards

- Credentials remain on the backend.
- The server serves only allowlisted frontend assets.
- Generated content is rendered as plain text rather than executable HTML.
- Prompt length and request size are restricted.
- Upstream requests have a timeout.
- Error responses do not forward raw upstream error bodies.

### Privacy and production considerations

Prompts are transmitted to Google for processing. Avoid entering confidential information, personal records or secrets. Consult Google's applicable API terms and privacy documentation before handling sensitive data.

This project is designed for local development. It does not currently implement authentication, per-user quotas or rate limiting. A publicly accessible endpoint could allow other users to consume the owner's API quota even though the API key itself is hidden.

## Testing and Verification

### Syntax checks

```bash
npm test
```

This checks JavaScript syntax; it is not a comprehensive automated test suite.

### Manual smoke tests

| Test | Expected result |
| --- | --- |
| Open localhost:3000 | Interface loads |
| Submit an empty prompt | Validation toast |
| Submit a normal prompt | Loading state followed by generated text |
| Submit a prompt over 8,000 characters | Validation error |
| Send invalid JSON to the endpoint | HTTP 400 |
| Start without an API key | Generation returns HTTP 503 |
| Request an unknown route | HTTP 404 |
| Request /.env | HTTP 404 |
| Gemini returns an upstream error | Friendly error message; submit button becomes usable again |

### Direct Gemini API diagnostic

To distinguish application errors from upstream API errors, run this from the project directory:

```bash
node --env-file=.env --input-type=module -e '
const model = process.env.GEMINI_MODEL || "gemini-4-hydrogen";
const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) + ":generateContent",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: "Hello" }] }]
        })
    }
);
const data = await response.json();
console.log("HTTP status:", response.status);
console.log(response.ok
    ? data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("")
    : data.error?.status || "Request failed");
'
```

This diagnostic avoids printing the API key. A successful HTTP 200 indicates the configured credential and model worked for that request.

## Troubleshooting

| Symptom | Possible cause | Suggested action |
| --- | --- | --- |
| Unable to connect | Wrong URL, stopped backend or invalid response | Start npm start and open localhost:3000 |
| API key not configured | Missing or empty .env | Set GEMINI_API_KEY in .env and restart |
| Upstream HTTP 400 | Invalid request or configuration | Verify model and API request |
| Upstream HTTP 403 | Permission or key restriction | Check Google project and API access |
| Upstream HTTP 404 | Model unavailable or incorrect identifier | Check available models |
| Upstream HTTP 429 | Rate limit or quota exhausted | Review quota and billing; retry later |
| Upstream HTTP 503 | Temporary upstream unavailability or capacity issue | Retry later and test Gemini directly |
| EADDRINUSE | Port already in use | Stop the conflicting process or change PORT |
| GH013 push protection | Secret present in Git commit | Remove the secret from commit history and rotate the key |
| Node option not recognized | Unsupported Node.js version | Upgrade to Node.js 22.13+ |

Do not use a static file preview or VS Code Live Server in place of the Node.js server. The frontend expects the same origin to provide the generation endpoint.

## Deployment

The application requires a Node.js runtime. GitHub Pages and other static-only hosts cannot execute server.js.

A Node.js web service on a platform such as Render can run the existing server. A serverless platform may require adapting the HTTP endpoint and static asset configuration.

Before deploying publicly:

1. Add authentication, rate limiting and usage controls.
2. Configure the host's private environment settings with GEMINI_API_KEY and GEMINI_MODEL.
3. Set HOST to 0.0.0.0 where required by the hosting provider.
4. Use the platform-assigned PORT and Node.js 22.13+.
5. Configure the start command as npm start.
6. Verify HTTPS, error handling, quota monitoring and secret isolation.

These are deployment guidelines, not a claim that a hosted instance currently exists.

## Limitations and Roadmap

The current implementation focuses on a minimal working AI integration. Potential future improvements include:

- [ ] Automatic retries with exponential backoff for transient upstream failures.
- [ ] Streaming responses and a cancel-generation control.
- [ ] Copy-to-clipboard and downloadable text.
- [ ] Model selection and configurable generation parameters.
- [ ] Conversation history and prompt templates.
- [ ] Accessible status announcements and improved mobile layout.
- [ ] Authentication, per-user rate limiting and usage monitoring.
- [ ] Automated unit and integration tests with mocked Gemini responses.
- [ ] CI checks and production deployment configuration.

These items are planned possibilities, not implemented features.

## Contributing

Contributions, bug reports and suggestions are welcome.

```bash
git checkout -b feature/your-improvement
# Make and test your changes
npm test
git add <changed-files>
git commit -m "feat: describe your improvement"
git push origin feature/your-improvement
```

Fork the repository first if you do not have write access, then open a pull request explaining your changes. Never include real credentials in commits, issues or pull requests.

For security concerns, consult [SECURITY.md](SECURITY.md).

## Author

**Manu Bharadwaj — Software Engineer**

- [GitHub](https://github.com/Manu577228)
- [LinkedIn](https://www.linkedin.com/in/manu-bharadwaj-3507a345/)
- [YouTube — Code with Bharadwaj](https://www.youtube.com/@code-with-Bharadwaj)

## References

- [Google Gemini API documentation](https://ai.google.dev/gemini-api/docs)
- [Google AI Studio](https://aistudio.google.com/)
- [Node.js documentation](https://nodejs.org/docs/latest/api/)
- [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Materialize CSS](https://materializecss.com/)

## License

This project is distributed under the [MIT License](LICENSE). See the license file for the full terms.

---

<div align="center">

**Built with Vanilla JavaScript, Node.js and Google Gemini.**

If you found this project useful or learned something from it, consider giving the repository a ⭐.

</div>
