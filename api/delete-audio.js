import cloudinary from 'cloudinary';

const cloud = cloudinary.v2;

// Initialize with env vars (set in Vercel dashboard)
cloud.config({
  cloud_name:    process.env.CLOUDINARY_CLOUD_NAME,
  api_key:       process.env.CLOUDINARY_API_KEY,
  api_secret:    process.env.CLOUDINARY_API_SECRET,
  secure:        true,
});

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Simple auth — app sends a shared secret header
  const appSecret = req.headers['x-beatflow-secret'];
  if (!appSecret || appSecret !== process.env.BEATFLOW_APP_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { sessionId } = req.body;
  if (!sessionId || typeof sessionId !== 'string') {
    return res.status(400).json({ error: 'sessionId required' });
  }

  // Sanitize sessionId — same logic as Flutter app
  const safeId = sessionId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const folder = `together_audio/${safeId}`;

  console.log(`[delete-audio] Deleting folder: ${folder}`);

  try {
    // Delete all resources in the session folder (raw type = audio files)
    const result = await cloud.api.delete_resources_by_prefix(folder, {
      resource_type: 'raw',
      invalidate:    true,
    });

    const deleted = Object.keys(result.deleted || {}).length;
    console.log(`[delete-audio] Deleted ${deleted} file(s) from ${folder}`);

    return res.status(200).json({
      ok:      true,
      deleted,
      folder,
    });

  } catch (err) {
    console.error(`[delete-audio] Error:`, err);
    return res.status(500).json({
      ok:    false,
      error: err.message || 'Delete failed',
    });
  }
}
