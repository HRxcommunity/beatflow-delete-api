# BeatFlow Delete API

Vercel serverless function — deletes Cloudinary audio when Together session ends.

## Deploy (5 minutes)

1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import that repo
3. Set Environment Variables in Vercel Dashboard:
   - CLOUDINARY_CLOUD_NAME = drddsneg8
   - CLOUDINARY_API_KEY    = (from console.cloudinary.com → Settings → API Keys)
   - CLOUDINARY_API_SECRET = (from console.cloudinary.com → Settings → API Keys)
   - BEATFLOW_APP_SECRET   = (any random string you make up, e.g. "bf2024Secret")
4. Deploy → copy your Vercel URL (e.g. https://beatflow-delete-api.vercel.app)
5. Paste that URL + secret in Flutter app (together_storage_service.dart)

## API

POST /api/delete-audio
Headers: x-beatflow-secret: <your BEATFLOW_APP_SECRET>
Body:    { "sessionId": "abc123" }

Response 200: { "ok": true, "deleted": 2, "folder": "together_audio/abc123" }
