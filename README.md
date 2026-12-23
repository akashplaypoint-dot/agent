# AKASH Agent Server
Facebook Page-এর Messenger মেসেজ ও কমেন্টের অটো-রিপ্লাই + অটো পোস্ট।
## Deploy (ফ্রি)
Render.com / Railway.app-এ এই ফোল্ডার deploy করো, তারপর Environment Variables বসাও:
- VERIFY_TOKEN=akash_agent_verify
- PAGE_ACCESS_TOKEN=(Meta app থেকে Page token)
- GEMINI_API_KEY=(aistudio.google.com/apikey)
- PAGE_ID=(তোমার Page-এর ID)
## Webhook
Meta app > Messenger API Settings > Callback URL: https://তোমার-সার্ভার/webhook
Verify token: akash_agent_verify
তারপর Page connect করে messages, messaging_postbacks, feed সাবস্ক্রাইব করো।
