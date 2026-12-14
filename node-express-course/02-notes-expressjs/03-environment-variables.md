# Environment Variables and API Testing

## 1. Environment variables

**What:** Configuration values available through `process.env` in Node.js.

**Why:** Keep configuration separate from application code, including ports, database URLs and secrets. Never commit real secrets.

**Syntax:** `process.env.PORT` (environment values are strings when defined).

**Example:**
```javascript
const port = Number(process.env.PORT ?? 5000);
app.listen(port, () => console.log(`Server running on ${port}`));
```

**My mistakes:**
- Used `process.env.Port` instead of `process.env.PORT` (case-sensitive on Ubuntu).
- Hardcoded the name, version, environment and port in API responses instead of reading configuration.
- Returned `process.env.PORT` directly instead of the numeric `port` variable, losing numeric type and fallback behavior.

## 2. .env files

**What:** A text file containing environment variable assignments.

**Why:** Convenient local configuration. Node.js 24 supports loading it directly; no additional package is required.

**Syntax:** `node --env-file=.env index.js`

**Example:**
```dotenv
PORT=6000
APP_NAME=Student API
```
In JavaScript, read `process.env.APP_NAME`. In `.gitignore`, include `.env`, `.env.*`, and `!.env.example` (the example must contain placeholders only).

**My mistakes:**
- Misspelled `development` as `developomet` and included an extra space in `APP_NAME`. Environment values are returned exactly as configured.

## 3. API testing

**What:** Sending HTTP requests and inspecting status, headers and response body.

**Why:** Test the backend independently of a frontend.

**Syntax:** `curl -i URL` or select the HTTP method and URL in Postman and click Send.

**Example:**
```bash
curl -i http://localhost:6000/api/info
```

**My mistakes:**
- Ran `curl` before the server was listening on the target port; received connection refused.
- Used `server.listen(port => {...})` instead of `server.listen(port, () => {...})`, so the port argument was missing.
- Used `server.send()` instead of `res.send()`.
- Passed an undefined `err` variable to the 404 middleware; use `app.use((req, res) => {...})` after valid routes.
- Express was missing after local dependency deletion; restored the package before testing.
