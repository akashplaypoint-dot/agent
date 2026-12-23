
// AKASH Agent server — Facebook Page auto-reply (Messenger + comments) + auto post
// Env: VERIFY_TOKEN, PAGE_ACCESS_TOKEN, GEMINI_API_KEY, PAGE_ID
const http = require('http');
const VERIFY = process.env.VERIFY_TOKEN || 'akash_agent_verify';
const PAGE_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const GEMINI = process.env.GEMINI_API_KEY;
const PAGE_ID = process.env.PAGE_ID;
const PORT = process.env.PORT || 3000;

async function ai(prompt) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI}`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
  const d = await r.json(); if(d.error) console.log('GEMINI ERROR:', JSON.stringify(d.error).slice(0,300));
  return d.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'ধন্যবাদ! শীঘ্রই উত্তর দিচ্ছি।';
}
async function fb(path, body) {
  const r = await fetch(`https://graph.facebook.com/v21.0/${path}?access_token=${PAGE_TOKEN}`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)});
  return r.json();
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'GET' && url.pathname === '/webhook') {
    if (url.searchParams.get('hub.verify_token') === VERIFY) {
      res.end(url.searchParams.get('hub.challenge')); return;
    }
    res.statusCode = 403; res.end('forbidden'); return;
  }
  if (req.method === 'GET' && url.pathname === '/') { res.end('AKASH Agent চলছে ✈️'); return; }
  if (req.method === 'POST' && url.pathname === '/webhook') {
    let data=''; req.on('data',c=>data+=c);
    req.on('end', async () => {
      res.end('EVENT_RECEIVED');
      try {
        const body = JSON.parse(data); console.log('WEBHOOK:', JSON.stringify(body).slice(0,500));
        for (const entry of body.entry || []) {
          // Messenger messages
          for (const ev of entry.messaging || []) {
            if (ev.message?.text && ev.sender?.id !== PAGE_ID) {
              const reply = await ai(`তুমি আকাশ এক্সপ্রেসের Facebook Page-এর সহকারী। এই মেসেজের ভদ্র, বন্ধুসুলভ বাংলায় উত্তর দাও, ১-৩ লাইন: "${ev.message.text}"`);
              console.log('REPLY:', reply); const out = await fb('me/messages', {recipient:{id:ev.sender.id}, message:{text:reply}});
            }
          }
          // Page comments
          for (const ch of entry.changes || []) {
            if (ch.field === 'feed' && ch.value?.item === 'comment' && ch.value?.verb === 'add'
                && ch.value?.from?.id !== PAGE_ID && ch.value?.message) {
              const reply = await ai(`তুমি আকাশ এক্সপ্রেস। এই Facebook কমেন্টের বন্ধুসুলভ বাংলায় ছোট উত্তর দাও: "${ch.value.message}"`);
              await fb(`${ch.value.comment_id}/comments`, {message: reply});
            }
          }
        }
      } catch(e) { console.error(e); }
    });
    return;
  }
  // Manual auto-post trigger: POST /post {"topic":"..."}
  if (req.method === 'POST' && url.pathname === '/post') {
    let data=''; req.on('data',c=>data+=c);
    req.on('end', async () => {
      const {topic} = JSON.parse(data || '{}');
      const text = await ai(`আকাশ এক্সপ্রেসের Facebook Page-এর জন্য এই বিষয়ে আকর্ষণীয় বাংলা পোস্ট লেখো, হ্যাশট্যাগসহ: "${topic||'নতুন AI টুল'}"`);
      const out = await fb(`${PAGE_ID}/feed`, {message: text});
      res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(out));
    });
    return;
  }
  res.statusCode = 404; res.end('not found');
});
server.listen(PORT, () => console.log('AKASH Agent server on', PORT));
