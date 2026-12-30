# Nairobi HIFU Treatment Centre

## Private application data

Configure the runtime through the deployment platform. Keep all secrets out of source, browser settings, build logs and public storage. The example file reflects the older S3 setup. Do not copy its values into production.

- Set `HIFU_DATA_DIR` to an absolute private directory on the persistent volume, outside the release and web root. Provision it with mode 0700 for the runtime identity.
- Set `DATA_ENCRYPTION_KEY` to 32 random bytes encoded as base64. Keep a protected recovery copy with the encrypted backups. Reusing this key across releases is essential for reading prior bookings.
- Set a strong `ADMIN_PASSWORD` (12 characters minimum) and an independent random `ADMIN_SESSION_SECRET` (at least 32 characters). Set `ADMIN_COOKIE_SECURE=true` in HTTPS deployments. Use a dedicated test configuration for local HTTP.
- The appointment form is at `/contact`. Sign in at `/admin/login` and use the reference filter on `/admin/appointments`. Confirm a synthetic booking can be retrieved after a restart. Keep real patient information out of tests.
- `appointments/YYYY/MM/DD/*.json.enc` holds encrypted bookings. `analytics/pageviews/YYYY/MM/DD/*.json` holds usage statistics. Never publish either tree. Restore into an isolated directory with the matching configuration before switching a live volume.
- If `HIFU_DATA_DIR` is unset, the existing private S3 adapter requires `OBJECT_STORAGE_ENDPOINT`, `OBJECT_STORAGE_REGION`, `OBJECT_STORAGE_BUCKET`, `OBJECT_STORAGE_ACCESS_KEY` and `OBJECT_STORAGE_SECRET_KEY`. No data is moved by changing adapters. Check any legacy records and encryption keys before retiring a bucket. Rotate any previously disclosed credentials.

## Public images and release

Serve the checked-in images from the site by leaving `NEXT_PUBLIC_ASSET_BASE_URL` empty. Use the first 12 digits of the Git tree ID for `public/` as `NEXT_PUBLIC_ASSET_REVISION` at build time. Keep HTML revalidatable and only give versioned assets a long cache lifetime.

1. Run `node scripts/upload-site-assets.mjs --dry-run` to inventory the site images without network access.
2. To migrate to R2, use a separate public-assets bucket with an HTTPS custom domain. Set `R2_ENDPOINT`, `R2_ASSET_BUCKET`, `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` only on the upload machine. Restrict access to that bucket.
3. In the upload environment, set `NEXT_PUBLIC_ASSET_REVISION` and `NEXT_PUBLIC_ASSET_BASE_URL` (for example `https://media.nairobihifucentre.com/site-assets/<revision>`). Run `node scripts/upload-site-assets.mjs`. It checks each image type and compares the public bytes to the local file.
4. Set only those two public variables in the isolated Linux build. Run the frozen lockfile install and `next build --webpack`. Deploy the standalone server, public images and Next static directory together. Start `server.js` bound to loopback behind HTTPS. Keep the application data, proxy policy and runtime configuration separate from releases.
5. Test every sitemap URL, static resource and appointment workflow before retiring the prior public origin. Rebuild without the asset base to return to same-origin images.
