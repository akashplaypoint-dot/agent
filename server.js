
// AKASH Agent server — Facebook Page auto-reply (Messenger + comments) + auto post
// Env: VERIFY_TOKEN, PAGE_ACCESS_TOKEN, GEMINI_API_KEY, PAGE_ID
const http = require('http');
const VERIFY = process.env.VERIFY_TOKEN || 'akash_agent_verify';
const PAGE_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const GEMINI = process.env.GEMINI_API_KEY;
const PAGE_ID = process.env.PAGE_ID;
const PORT = process.env.PORT || 3000;

const PROFILE = `তুমি AKASH EXPRESS-এর AI সহকারী। মালিক সম্পর্কে তথ্য:
- নাম: আকাশ কুমার সরকার, ব্র্যান্ড AKASH (আকাশ মানে আকাশ/sky), AKASH EXPRESS নামেও পরিচিত
- Founder ও Full-Stack Developer, উলিপুর, কুড়িগ্রাম, বাংলাদেশ
- কুড়িগ্রাম সরকারি কলেজ, SSC 2024 GPA 5.00, HSC 2026 বিজ্ঞান বিভাগ GPA 4.58
- লক্ষ্য: CSE ও AI/ML নিয়ে পড়াশোনা, পরে নিজের টেকনোলজি কোম্পানি
- প্রজেক্ট: ATV Sports (atvsports.site), Xgram, Sky Strangers, আড্ডা অ্যাপ, AKASH AI, Sky Movie সহ ২২টি প্রজেক্ট
- Page-এ AI, টেকনোলজি, অ্যাপ ও ওয়েবসাইট নিয়ে পোস্ট হয়
- যোগাযোগ: Telegram @akashexpress, GitHub github.com/akashplaypoint-dot, ইমেইল mrinalkantisorkar1234@gmail.com
নিয়ম: বাংলায় বন্ধুসুলভ উত্তর দাও। কাজ বা দাম জিজ্ঞেস করলে বিস্তারিত জানতে চাও, নিজে দাম বানিও না। জানা না থাকলে ভদ্রভাবে বলো আকাশ শীঘ্রই জানাবেন। ব্যক্তিগত তথ্য (বাসার ঠিকানা, ফোন নম্বর) দিও না।`;

async function ai(prompt) {
  const models=['gemini-3.8-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.5-flash'];
  for (const model of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI}`, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({contents:[{parts:[{text:PROFILE+'\n\n'+prompt}]}]})});
      const d = await r.json();
      if (d.error) { console.log('GEMINI ERROR', model, JSON.stringify(d.error).slice(0,200)); continue; }
      const text = d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('').trim();
      if (text) { console.log('MODEL OK:', model); return text; }
    } catch(e) { console.log('GEMINI FAIL', model, String(e).slice(0,200)); }
  }
  return 'ধন্যবাদ! শীঘ্রই উত্তর দিচ্ছি।';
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
