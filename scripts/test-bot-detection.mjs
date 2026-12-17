/* Bot-detection smoke tests for POST /api/enquiries.
 * Usage: node scripts/test-bot-detection.mjs <batch 1|2>
 * Each batch uses at most 5 POSTs (server rate limit = 5 / 10 min per IP). */

const BASE = 'http://localhost:3000';
const batch = Number(process.argv[2] || '1');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getToken() {
  const res = await fetch(`${BASE}/api/enquiries/token`, {
    headers: { 'User-Agent': UA },
  });
  if (!res.ok) throw new Error(`token endpoint ${res.status}`);
  return (await res.json()).token;
}

async function submit(body, headers = {}) {
  const res = await fetch(`${BASE}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': UA, ...headers },
    body: JSON.stringify(body),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {
    /* ignore */
  }
  return { status: res.status, json };
}

function realistic(overrides = {}) {
  return {
    enquiryType: 'distribution',
    companyName: 'Tan Trading Pte Ltd',
    contactName: 'Lim Wei Jie',
    email: 'wei.jie.lim@gmail.com',
    phone: '+65 9123 4567',
    country: 'SG',
    message:
      'We are a retailer in Singapore interested in stocking KitKat and Nescafe. Please share pack sizes, MOQs and wholesale pricing for delivery to our Ubi warehouse.',
    products: 'KitKat, Nescafé Classic',
    preferredContact: 'whatsapp',
    consent: true,
    keystrokes: 180,
    timeOnFormMs: 42000,
    ...overrides,
  };
}

const scenarios = {
  1: [
    {
      name: 'real human submission',
      run: async () => {
        const token = await getToken();
        await sleep(3000); // human fill time
        return submit(realistic({ formToken: token }));
      },
      expect: 200,
    },
    {
      name: 'bot user-agent (curl)',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(realistic({ formToken: token }), {
          'User-Agent': 'curl/8.5.0',
        });
      },
      expect: 403,
    },
    {
      name: 'missing form token',
      run: async () => {
        await sleep(3000);
        return submit(realistic());
      },
      expect: 403,
    },
    {
      name: 'honeypot filled',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(realistic({ formToken: token, _honey: 'spam' }));
      },
      expect: 403,
    },
    {
      name: 'disposable email (mailinator)',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(
          realistic({ formToken: token, email: 'buyer@mailinator.com' })
        );
      },
      expect: 403,
    },
  ],
  2: [
    {
      name: 'spam keywords (casino/viagra/airdrop)',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(
          realistic({
            formToken: token,
            message:
              'Win big at our casino! Viagra cheap rates, crypto airdrop giveaway, click here now for limited time offer.',
          })
        );
      },
      expect: 403,
    },
    {
      name: 'forged/tampered token',
      run: async () => {
        await sleep(3000);
        return submit(realistic({ formToken: 'Zm9yZ2Vk.c2lnbmF0dXJl' }));
      },
      expect: 403,
    },
    {
      name: 'submitted too fast (<2.5s)',
      run: async () => {
        const token = await getToken();
        return submit(realistic({ formToken: token }));
      },
      expect: 403,
    },
    {
      name: 'test-pattern email (test@)',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(realistic({ formToken: token, email: 'test@example.com' }));
      },
      expect: 403,
    },
    {
      name: 'phone with letters / AI-script message',
      run: async () => {
        const token = await getToken();
        await sleep(3000);
        return submit(
          realistic({
            formToken: token,
            phone: '+65 CALL-NOW',
            message:
              'I hope this email finds you well. Furthermore, I would like to express my sincere gratitude. Additionally, please do not hesitate to reach out. Moreover, I look forward to your response.',
          })
        );
      },
      expect: 403,
    },
  ],
};

const list = scenarios[batch];
if (!list) {
  console.error('batch must be 1 or 2');
  process.exit(1);
}

let failures = 0;
for (const scenario of list) {
  const result = await scenario.run();
  const ok = result.status === scenario.expect;
  if (!ok) failures += 1;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} | ${scenario.name} -> ${result.status} (expected ${scenario.expect})${
      ok ? '' : ' | ' + JSON.stringify(result.json)
    }`
  );
}

console.log(failures === 0 ? `\nBatch ${batch}: all passed` : `\nBatch ${batch}: ${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
