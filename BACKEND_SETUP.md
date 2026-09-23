# HIFU Nairobi admin and object-storage setup

The website now stores encrypted appointment tickets and anonymous website analytics in the Rainyun S3-compatible bucket. The administration area is available at `/admin`.

## 1. Rotate the exposed storage credentials

The credential pair appeared in a shared screenshot. Create a replacement Access Key and Secret Key in Rainyun before production use, revoke the exposed pair, and keep the bucket private.

## 2. Configure server environment variables

Copy `.env.example` to `.env.local` for local development, or add the same names to the deployment platform's server environment. Never prefix these variables with `NEXT_PUBLIC_`.

```text
OBJECT_STORAGE_ENDPOINT=https://cn-nb1.rains3.com
OBJECT_STORAGE_REGION=rainyun
OBJECT_STORAGE_BUCKET=yiyuan
OBJECT_STORAGE_ACCESS_KEY=<rotated access key>
OBJECT_STORAGE_SECRET_KEY=<rotated secret key>
ADMIN_PASSWORD=<a unique password of at least 12 characters>
ADMIN_SESSION_SECRET=<generated value>
DATA_ENCRYPTION_KEY=<generated value>
ADMIN_COOKIE_SECURE=auto
```

`ADMIN_COOKIE_SECURE=auto` follows the request protocol and the reverse proxy's
`X-Forwarded-Proto` header. Use `true` for a confirmed HTTPS-only deployment,
or `false` only for temporary direct-HTTP testing. When HTTPS terminates at
Nginx or another proxy, make sure it forwards `X-Forwarded-Proto` correctly.

Generate the two random application secrets with:

```shell
pnpm setup:secrets
```

Keep `DATA_ENCRYPTION_KEY` backed up in a secure password manager. If it is lost or changed, existing appointment objects cannot be decrypted.

## 3. Run and verify

```shell
pnpm dev
```

1. Submit a test request from `/contact`.
2. Open `/admin` and sign in with `ADMIN_PASSWORD`.
3. Confirm the ticket appears, update its status, and save an internal note.
4. Confirm the Rainyun bucket remains private; the application reads it through the server only.

## Data layout

- `appointments/YYYY/MM/DD/*.json.enc` — AES-256-GCM encrypted appointment records.
- `analytics/pageviews/YYYY/MM/DD/*.json` — anonymous page-view events containing a random visitor ID, path, referral host and device category. Names, contact details, appointment messages and IP addresses are not included.

The admin cookie is HTTP-only, SameSite Strict and signed. Login and public submission endpoints include basic rate limiting. For a multi-instance, high-traffic deployment, replace the in-memory rate limiter with a shared service such as Redis or an edge rate-limit rule.
