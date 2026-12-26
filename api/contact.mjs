const answer = (status, data) => Response.json(data, {
  status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return answer(403, { error: 'Invalid request origin.' });
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return answer(415, { error: 'Use JSON.' });
  }
  let data;
  try {
    const raw = await request.text();
    if (raw.length > 16000) return answer(413, { error: 'Message is too long.' });
    data = JSON.parse(raw);
  } catch {
    return answer(400, { error: 'Invalid request.' });
  }
  if (!data || typeof data !== 'object') return answer(400, { error: 'Invalid request.' });
  const clean = (value) => typeof value === 'string' ? value.trim() : '';
  const name = clean(data.name), email = clean(data.email), subject = clean(data.subject), message = clean(data.message);
  if (data.website || !name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 || subject.length > 150 || !message || message.length > 4000) {
    return answer(400, { error: 'Please check your message and email address.' });
  }
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return answer(503, { error: 'Email delivery has not been configured.' });
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{Authorization:'Bearer ' + key,'Content-Type':'application/json'},
      body:JSON.stringify({
        from, to:['imahmadzohaib@gmail.com'], reply_to:email,
        subject:'Portfolio inquiry: ' + (subject || 'New message').replace(/[\r\n]/g,' '),
        text:'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      }), signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) return answer(502,{error:'Email provider did not accept the message.'});
    return answer(200,{ok:true});
  } catch {
    return answer(502,{error:'Email service unavailable.'});
  }
}
