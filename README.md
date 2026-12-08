# Namad — NAM-001 baseline candidate

Development-only container baseline for the legacy Namad service. No workflow engine is implemented. Legacy wallet endpoints are disabled by default; transfer is deliberately not implemented. Do not deploy these legacy endpoints in production.

## Windows PowerShell / Docker Desktop

From the directory containing `compose.yaml`:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$rng.Dispose()
$password = -join ($bytes | ForEach-Object { $_.ToString('x2') })
@("MONGO_PASSWORD=$password", 'NAMAD_HOST_PORT=5000') | Set-Content -Encoding ascii .env

docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs --tail=80 namad-api
Invoke-RestMethod http://127.0.0.1:5000/health/live
Invoke-RestMethod http://127.0.0.1:5000/health/ready
docker compose exec -T namad-api node --version
```

Generate `.env` only on the first installation. Reusing an existing MongoDB volume with a different password will break authentication. Keep the `.env` private. The development stack uses MongoDB root credentials for simplicity; production must use a separate least-privilege app account and secret management. The API binds to localhost on the host; MongoDB is not published to the host. Change `NAMAD_HOST_PORT` if needed. Avoid `docker compose down -v` unless you intend to delete data.

If Node.js 22 is installed locally, run `npm test` and `npm run smoke` from the project directory after startup. For a different host port, set `$env:NAMAD_URL = 'http://127.0.0.1:5001'` before `npm run smoke`.

## Checks performed in the preparation environment

- Node.js 22.16.0: six configuration unit tests passed.
- `node --check`: all source and test JavaScript files passed.
- Offline `npm ci`: blocked because the dependency cache is incomplete. Dependencies and their security status have not been verified.
- Docker build, runtime, MongoDB persistence and HTTP smoke tests: pending on a Docker-enabled machine.

## Legacy API

For isolated experiments only, running outside the default Compose configuration with `ENABLE_LEGACY_WALLET_API=true` and a private `LEGACY_API_TOKEN` of at least 32 characters enables existing wallet routes behind a shared bearer token. This is not a production authentication/authorization model, and legacy controllers have not undergone security or business-logic verification. The unfinished transfer endpoint returns 501 when enabled. No actual wallet transfer is supported.

## Security and migration

The hardcoded legacy database URI has been removed. Rotate its original credentials if still valid. No migration of old data is attempted. The original source archive remains unchanged. No repository is created or modified by this package.
