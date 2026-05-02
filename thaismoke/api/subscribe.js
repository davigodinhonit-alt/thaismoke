export default async function handler(req, res) {
  /* CORS */
  const origin = req.headers.origin;
  if (origin === 'https://thaismoke.vercel.app' || origin === 'https://thaismoke-guide.vercel.app') {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, email } = req.body || {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !email || !emailRegex.test(email)) {
    return res.status(400).json({ error: 'Valid Name and Email are required.' });
  }

  // Basic sanitization
  const cleanName = name.replace(/[<>]/g, '').trim().substring(0, 50);
  const firstName = cleanName.split(' ')[0];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Welcome to ThaiSmoke Guide</title>
</head>
<body style="margin:0;padding:0;background:#0A0A08;font-family:'Georgia',serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A08;padding:48px 20px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

      <!-- Header -->
      <tr>
        <td style="padding:0 0 32px;border-bottom:1px solid rgba(184,150,62,0.2);">
          <p style="margin:0;font-family:Georgia,serif;font-size:22px;font-weight:700;letter-spacing:6px;text-transform:uppercase;color:#F2EDE4;">
            <span style="color:#A51931;">Thai</span><em style="color:#D4AF5A;">Smoke</em>
          </p>
          <div style="display:flex;height:3px;margin-top:8px;border-radius:2px;overflow:hidden;background:linear-gradient(to right,#A51931 20%,#F4F5F8 20% 40%,#2D2A4A 40% 60%,#F4F5F8 60% 80%,#A51931 80%);width:120px;"></div>
        </td>
      </tr>

      <!-- Issue label -->
      <tr>
        <td style="padding:36px 0 0;">
          <p style="margin:0 0 8px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:#6B6560;">
            Member Access · Issue Nº 01 · 2026
          </p>
        </td>
      </tr>

      <!-- Headline -->
      <tr>
        <td style="padding:16px 0 28px;">
          <h1 style="margin:0;font-family:Georgia,serif;font-size:42px;font-weight:700;line-height:1.15;color:#F2EDE4;">
            Welcome,<br><em style="color:#D4AF5A;">${firstName}.</em>
          </h1>
        </td>
      </tr>

      <!-- Divider -->
      <tr>
        <td style="padding:0 0 28px;">
          <div style="height:1px;background:linear-gradient(to right,transparent,rgba(184,150,62,0.4),transparent);"></div>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:0 0 24px;">
          <p style="margin:0 0 18px;font-family:Georgia,serif;font-size:17px;line-height:1.75;color:#C8BFB0;">
            Your access to <strong style="color:#F2EDE4;">Southeast Asia's most comprehensive cannabis guide</strong> is now active. You're joining a community of travellers who believe that exploring Thailand's legal cannabis scene deserves the same editorial rigour as any luxury travel guide.
          </p>
          <p style="margin:0;font-family:Georgia,serif;font-size:17px;line-height:1.75;color:#C8BFB0;">
            Every shop in our directory has been visited by our Bangkok-based editorial team. We don't accept payment for placement. We don't fake reviews.
          </p>
        </td>
      </tr>

      <!-- What's inside cards -->
      <tr>
        <td style="padding:28px 0;">
          <p style="margin:0 0 16px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#6B6560;">What's inside</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="48%" style="background:rgba(184,150,62,0.07);border:1px solid rgba(184,150,62,0.15);border-radius:10px;padding:20px 18px;vertical-align:top;">
                <p style="margin:0 0 6px;font-size:20px;">🗺️</p>
                <p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#B8963E;">Cities</p>
                <p style="margin:0;font-family:Georgia,serif;font-size:14px;color:#C8BFB0;line-height:1.6;">8 cities mapped — Bangkok to Koh Phangan</p>
              </td>
              <td width="4%"></td>
              <td width="48%" style="background:rgba(184,150,62,0.07);border:1px solid rgba(184,150,62,0.15);border-radius:10px;padding:20px 18px;vertical-align:top;">
                <p style="margin:0 0 6px;font-size:20px;">🏪</p>
                <p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#B8963E;">Directory</p>
                <p style="margin:0;font-family:Georgia,serif;font-size:14px;color:#C8BFB0;line-height:1.6;">500+ dispensaries, ranked &amp; verified</p>
              </td>
            </tr>
            <tr><td colspan="3" style="height:12px;"></td></tr>
            <tr>
              <td width="48%" style="background:rgba(184,150,62,0.07);border:1px solid rgba(184,150,62,0.15);border-radius:10px;padding:20px 18px;vertical-align:top;">
                <p style="margin:0 0 6px;font-size:20px;">🌿</p>
                <p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#B8963E;">Strains</p>
                <p style="margin:0;font-family:Georgia,serif;font-size:14px;color:#C8BFB0;line-height:1.6;">12 varieties with full terpene profiles</p>
              </td>
              <td width="4%"></td>
              <td width="48%" style="background:rgba(184,150,62,0.07);border:1px solid rgba(184,150,62,0.15);border-radius:10px;padding:20px 18px;vertical-align:top;">
                <p style="margin:0 0 6px;font-size:20px;">✈️</p>
                <p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#B8963E;">Travel Tips</p>
                <p style="margin:0;font-family:Georgia,serif;font-size:14px;color:#C8BFB0;line-height:1.6;">Legal guide, prices, etiquette, safety</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- CTA -->
      <tr>
        <td style="padding:8px 0 36px;text-align:center;">
          <a href="https://thaismoke.vercel.app" style="display:inline-block;background:#B8963E;color:#0A0A08;font-family:'Courier New',monospace;font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:700;text-decoration:none;padding:16px 36px;border-radius:6px;">
            Explore The Guide →
          </a>
        </td>
      </tr>

      <!-- Divider -->
      <tr>
        <td style="padding:0 0 28px;">
          <div style="height:1px;background:linear-gradient(to right,transparent,rgba(184,150,62,0.25),transparent);"></div>
        </td>
      </tr>

      <!-- Legal note -->
      <tr>
        <td style="padding:0 0 12px;">
          <p style="margin:0;font-family:'Courier New',monospace;font-size:10px;letter-spacing:1px;line-height:1.8;color:#3E3A38;">
            ⚠ For adults 18+ only · Cannabis legislation evolves — always verify current Thai law before travelling · ThaiSmoke Guide is for informational purposes only and is not liable for legal consequences · You can unsubscribe at any time by replying to this email.
          </p>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:16px 0 0;border-top:1px solid rgba(255,255,255,0.04);">
          <p style="margin:0;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#3E3A38;">
            © 2026 ThaiSmoke Guide · Adults 18+ only
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;

  // ── Supabase INSERT (always first, non-blocking) ───────────────────────────
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;
  if (SUPABASE_URL && SUPABASE_SERVICE_KEY) {
    try {
      const dbRes = await fetch(`${SUPABASE_URL}/rest/v1/subscribers`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_SERVICE_KEY,
          'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          source: 'newsletter',
          age_confirmed: true,
        }),
      });
      if (!dbRes.ok && dbRes.status !== 409) {
        console.error('Supabase insert error:', dbRes.status, await dbRes.text());
      }
    } catch (dbErr) {
      console.error('Supabase fetch error:', dbErr);
    }
  }

  // ── Resend email (non-blocking — never fails the registration) ──────────────
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ThaiSmoke Guide <onboarding@resend.dev>',
        to: email.trim(),
        subject: `Welcome to ThaiSmoke Guide, ${firstName} 🌿`,
        html,
      }),
    });

    if (!response.ok) {
      console.error('Resend error:', await response.text());
    }
  } catch (err) {
    console.error('Subscribe handler error:', err);
  }

  return res.status(200).json({ success: true, message: `Confirmation sent to ${email}` });
}
