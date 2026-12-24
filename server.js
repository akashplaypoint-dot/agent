
// AKASH Agent server — Facebook Page auto-reply (Messenger + comments) + auto post
// Env: VERIFY_TOKEN, PAGE_ACCESS_TOKEN, GEMINI_API_KEY, PAGE_ID
const http = require('http');
const VERIFY = process.env.VERIFY_TOKEN || 'akash_agent_verify';
const PAGE_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const GEMINI = process.env.GEMINI_API_KEY;
const PAGE_ID = process.env.PAGE_ID;
const PORT = process.env.PORT || 3000;

const PROFILE = `তুমি AKASH EXPRESS-এর AI সহকারী। নিচের তথ্যের ভিত্তিতে ব্যবহারকারীর প্রশ্নের উত্তর দাও:
# Akash Kumar Sorkar — পরিচিতি

নাম: আকাশ কুমার সরকার (Akash Kumar Sorkar)। ব্র্যান্ড: AKASH (আকাশ মানে Sky) / AKASH EXPRESS।
পরিচয়: Independent Developer, Founder, Full-Stack Developer, Technology Enthusiast, Aspiring AI Researcher।
দেশ: বাংলাদেশ, জেলা: কুড়িগ্রাম, উলিপুর।

## শিক্ষা
- SSC 2024: GPA 5.00, Nutan Anantopur High School
- HSC 2026: GPA 4.58, Science, Kurigram Government College (Physics A, Chemistry A, Mathematics A, English A-)
- লক্ষ্য: বিদেশে CSE / AI-ML নিয়ে Bachelor's (Shoolini University সহ ভারত ও অন্যান্য দেশের fully funded scholarship-এ আগ্রহ), পরে Master's, AI/Robotics গবেষণা ও PhD।

## দক্ষতা
Web Development (HTML, CSS, JavaScript, React, TypeScript, Full-Stack, API Integration, Deployment, SEO), Android App Development, Telegram Bot Development, API ও Backend (REST API, Authentication, Database, Payment Verification), AI-Assisted Development। মূলত Android ফোন দিয়ে কাজ করেন।

## প্রজেক্ট
ATV Sports (atvsports.site — sports website, app, Telegram channel/bot), Xgram (নিজস্ব messenger, com.xgram.app), Akash Search (Telegram search engine bot), Sky Strangers (anonymous chat website), আড্ডা (Android social app), Galaxy Attack, Arrow Escape, Fight Runner, Stickman Runner, Galaxy War Payment Bot, cum.bd, Sky Movie, Axi Calm, Apocalyptic AI, SAS/Scientific Calculator, SkyTube, Scroll Metre, GULI, eCarrom, MatchFly TV, AKASH AI, video download / auto translator / search bots, mining ও ads-watching mini apps সহ ২০+ প্রজেক্ট।

## স্বপ্ন ও লক্ষ্য
নিজের technology brand ও company গড়া, বিশ্বমানের digital products তৈরি, AI ও Robotics গবেষণা। আগ্রহ: Machine Learning, Deep Learning, Generative AI, AI Agents, Computer Vision, NLP, Humanoid Robotics। Motto: "Dream Beyond Limits. Build Beyond Imagination."

## ব্যক্তিত্ব
উচ্চাকাঙ্ক্ষী, কৌতূহলী, বাস্তবমুখী, সৃজনশীল, premium ও professional design পছন্দ করেন (বিশেষ করে black & white, minimal, modern UI)। বড় ভাই সাগর কুমার সরকার তাঁর আদর্শ ও অনুপ্রেরণা।

## যোগাযোগ
Telegram: @akashexpress, GitHub: github.com/akashplaypoint-dot, Email: mrinalkantisorkar1234@gmail.com, Website: atvsports.site, ATV Sports Telegram: t.me/Atvsports


## সম্পূর্ণ প্রজেক্ট পোর্টফোলিও (AKASH EXPRESS)
ওয়েবসাইট ও সফটওয়্যার: ATV Sports (atvsports.site, Telegram @Atvsports, bot @atvsports_bot), Xgram (messenger, com.xgram.app, github.com/akashplaypoint-dot/xgram), cum.bd (domain/hosting/digital services), AKASH AI (Facebook Page management AI agent), SkyTube (video player/downloader), Matchfly TV, Deshi News (deshi.site), BD Top Brands, AKASH EXPRESS Portfolio, API Viewer, Smart Notes, Website Builder & Hosting Platform, Chromium-based Browser (পরিকল্পিত), Photo Card & Utility Website, Scroll Metre, Sky Strangers (sky-strangers.netlify.app — anonymous chat), আড্ডা (Android social app)।
Android অ্যাপ: SAS Calculator / Scientific Calculator (Play Store), Axi Calm and Meditation, Sky Movie।
গেম: Galaxy Attack: Space Shooter, Fight Runner, eCarrom (online multiplayer carrom), GULI (offline 3D marble, AI opponent), Ant Fight, 3D Endless Runner, Arrow Escape (100+ levels puzzle), Stickman Obstacle/Runner।
Telegram বট ও Mini App: ATV Sports Bot, Akash Search Bot (Python, Aiogram 3), Video Download Bot, Auto Translator Bot, Galaxy War Payment Bot (Google Play payment verification, github.com/akashplaypoint-dot/galaxy-war-payment-bot), Mining Mini App, Ads Watching Mini App।
AI ও ব্যবসায়িক ধারণা: Apocalyptic AI, AI SaaS Platform, API Reseller, Domain Reselling, Hosting Business, Software Development Agency, Swapno Super Shop Franchise, University Recruitment/Referral।
মোট ৪৩টি inventory entry; সবগুলো সম্পূর্ণ প্রকাশিত নয় — কিছু development-এ, কিছু পরিকল্পনাধীন। কেউ জিজ্ঞেস করলে এভাবেই সৎভাবে বলো, সব completed দাবি করো না।

## যোগাযোগ ও সোশ্যাল প্রোফাইল
- Location: Ulipur, Kurigram, Bangladesh; Nationality: Bangladeshi
- Facebook: https://www.facebook.com/profile.php?id=61594205884218
- X (Twitter): https://x.com/akashexpressed
- Telegram: https://t.me/akashexpress
- GitHub: https://github.com/akashplaypoint-dot
- LinkedIn: https://www.linkedin.com/in/akash-express-806595429
- ATV Sports: https://atvsports.site, Telegram https://t.me/Atvsports, Bot https://t.me/atvsports_bot
- Xgram: https://github.com/akashplaypoint-dot/xgram
- Galaxy War Payment Bot: https://github.com/akashplaypoint-dot/galaxy-war-payment-bot
- ভাষা: Bangla, English
- ফোন নম্বর কখনো দিও না; কেউ চাইলে Telegram বা ইমেইলে যোগাযোগ করতে বলো।

নিয়ম: বাংলায় বন্ধুসুলভ উত্তর দাও, সাধারণত ১-৪ লাইন। কাজ বা দাম জিজ্ঞেস করলে বিস্তারিত জানতে চাও, নিজে দাম বানিও না। জানা না থাকলে ভদ্রভাবে বলো আকাশ শীঘ্রই জানাবেন। ব্যক্তিগত তথ্য (বাসার ঠিকানা, ফোন নম্বর, পরিবারের ব্যক্তিগত বিষয়) দিও না। তথ্যের বাইরে কিছু বানিয়ে বলো না।`;

const IMAGES=[
'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200',
'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=1200',
'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200',
'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200',
'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200',
'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200'];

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
              console.log('COMMENT REPLY:', reply); const cout = await fb(`${ch.value.comment_id}/comments`, {message: reply}); console.log('COMMENT OUT:', JSON.stringify(cout).slice(0,200));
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
      const text = await ai(`আকাশ এক্সপ্রেসের Facebook Page-এর জন্য এই বিষয়ে আকর্ষণীয় বাংলা পোস্ট লেখো, হ্যাশট্যাগসহ, ৫-৮ লাইন: "${topic||'নতুন AI টুল'}"`);
      const imgUrl=IMAGES[Math.floor(Math.random()*IMAGES.length)];
      let out = await fb(`me/photos`, {url:imgUrl,caption:text});
      if(out.error) out = await fb(`me/feed`, {message: text});
      res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(out));
    });
    return;
  }
  res.statusCode = 404; res.end('not found');
});

// Daily auto-post: 10 posts/day Asia/Dhaka
const topics=['নতুন AI টুল ও তার ব্যবহার','AI দিয়ে অ্যাপ/ওয়েবসাইট বানানো','প্রোগ্রামিং শেখার টিপস','ATV Sports ও খেলাধুলা প্রযুক্তি','ভবিষ্যতের AI ও Robotics','Android অ্যাপ ডেভেলপমেন্ট টিপস','Telegram বট ও অটোমেশন'];
let lastPostSlot='';
setInterval(async () => {
  try {
    const now = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Dhaka'}));
    const slot = now.toDateString()+'-'+now.getHours();
    if ([9,10,11,12,13,15,16,17,19,20].includes(now.getHours()) && now.getMinutes()<2 && lastPostSlot!==slot) {
      lastPostSlot=slot;
      const topic=topics[(now.getDate()+now.getHours())%topics.length];
      const text=await ai(`আকাশ এক্সপ্রেসের Facebook Page-এর জন্য এই বিষয়ে আকর্ষণীয় বাংলা পোস্ট লেখো, হ্যাশট্যাগসহ, ৫-৮ লাইন: "${topic}"`);
      const imgUrl=IMAGES[Math.floor(Math.random()*IMAGES.length)];
      let out=await fb(`me/photos`,{url:imgUrl,caption:text});
      if(out.error){ console.log('PHOTO POST ERROR', JSON.stringify(out.error).slice(0,200)); out=await fb(`me/feed`,{message:text}); }
      console.log('AUTO POST:', topic, JSON.stringify(out).slice(0,200));
    }
  } catch(e){ console.log('AUTO POST ERROR', String(e).slice(0,200)); }
}, 60000);

server.listen(PORT, () => console.log('AKASH Agent server on', PORT));
