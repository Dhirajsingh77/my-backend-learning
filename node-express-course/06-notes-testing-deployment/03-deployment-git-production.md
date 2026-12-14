# Deployment, Git Hygiene and Production Basics — Placement Revision Notes

## 1. Local vs Production

Local Express listens on a port and connects to local MongoDB. Production requires an accessible HTTPS endpoint, managed or securely configured database, environment variables, reliable process startup and monitoring.

```text
Browser → HTTPS hosting/reverse proxy → Node/Express → Authenticated MongoDB
```

## 2. Prepare package.json and .gitignore

Scripts: start = node index.js; dev = node --watch index.js; test = node --test.
Commit package.json and package-lock.json. In a deployment environment use npm ci to reproduce locked dependencies.

.gitignore:
```gitignore
node_modules/
.env
.env.*
!.env.example
coverage/
*.log
```

.env.example (placeholders only):
```dotenv
PORT=8000
MONGODB_URI=mongodb://127.0.0.1:27017/expense_api
JWT_SECRET=replace-with-a-generated-secret
NODE_ENV=development
```

Production values come from the host's environment configuration. Never commit a real URI with credentials or JWT secret.

## 3. Safe Git Workflow

```bash
git status
git diff
git add <specific-files>
git diff --cached
git commit -m "Implement expense CRUD"
git push
```

Replace angle-bracket placeholder with actual paths. If remote has new commits, save/commit local work and use git pull --ff-only. If it refuses, inspect divergence and resolve carefully. Do not use reset --hard, clean -fd or force-push to solve a routine conflict.

Previously committed node_modules does not disappear merely because of .gitignore. Review tracked files first; untracking is a separate intentional change. Rotate secrets immediately if accidentally committed, even if later deleted.

## 4. Deployment Checklist

1. Run tests locally and confirm npm ci works.
2. Select a Node-capable hosting provider and MongoDB database service. Verify current free quotas, sleep behavior, data retention and payment requirements; pricing changes.
3. Configure required env variables using the host secret settings.
4. Configure an authenticated database user with minimum permissions and restricted network access. Do not expose local mongod to the internet.
5. Start the server only after DB connection. Listen on the platform-provided PORT.
6. Configure HTTPS, exact CORS origins if needed, rate limiting and appropriate proxy settings.
7. Test public health endpoint, then auth and CRUD using fictional data.
8. Configure backups, logs, error monitoring and dependency updates.

A zero-budget learning path can remain local. Deployment is optional if no suitable free hosting exists; never spend money just to finish the exercise.

## 5. Health and Shutdown

```js
app.get("/health", (req, res) => {
    res.status(200).json({ ok: true });
});
app.get("/ready", (req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ ready });
});
```

Assumes mongoose imported. Health checks should not expose credentials.

After creating server with app.listen(), a graceful shutdown pattern:
```js
function shutdown() {
    server.close(async () => {
        try {
            await mongoose.disconnect();
            process.exit(0);
        } catch {
            process.exit(1);
        }
    });
}
process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
```

Real deployments also need a bounded shutdown deadline and supervision.

## 6. README for Portfolio

Include problem statement, features, architecture, stack, local install steps, environment variable names, API endpoint table, example requests, test instructions and limitations. Do not claim production readiness without evidence.

## 7. Practice

Prepare a fresh-clone setup test, run npm ci, confirm secrets ignored and run tests. Deploy only if a suitable service is available. Document the result even if local-only.

Placement: What is an env variable? npm ci vs npm install? Health vs readiness? Why HTTPS? Why not commit node_modules?

**My mistakes:** Earlier push rejection and stale-server issues. Preserve local files; new deployment exercises pending.
