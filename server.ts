import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.warn('Gemini client init note:', err);
  }
}

// -------------------------------------------------------------
// CYBER DEFENSE HEURISTICS ENGINE (Uzbek Scams & Global Vectors)
// -------------------------------------------------------------

// Local Uzbek scam indicators
const UZ_PHISHING_KEYWORDS = [
  { pattern: /(yutuq|ютуқ|yutdingiz|юутдингиз|yutib oldingiz|priza|sovrin|sovg'a|sovga)/i, label: "Kutilmagan sovrin yoki yutuq va'dasi", weight: 35 },
  { pattern: /(5\s*000\s*000|1\s*000\s*000|10\s*000\s*000|100\s*\$|500\s*\$|som|so'm|сўм|dollar|доллар)/i, label: "Katta miqdordagi pul va'dasi", weight: 20 },
  { pattern: /(bloklandi|блокланди|bloklanadi|muzlatildi|muzlatiladi|xavf ostida|to'xtatildi)/i, label: "Foydalanuvchini qo'rqitish va hisob bloklanishi bilan tahdid", weight: 35 },
  { pattern: /(shoshiling|shoshilinch|tezda|15 daqiqa|darhol|oxirgi imkoniyat|bugun so'nggi kun)/i, label: "Vahima va shoshiltirish (Urgency psixologik bosimi)", weight: 25 },
  { pattern: /(karta raqam|kartangiz|карта|sms kod|sms-kod|kodni ayting|parol|cvv|cvc|tasdiqlash kodi)/i, label: "Shaxsiy bank kartasi va SMS tasdiqlash kodini talab qilish", weight: 45 },
  { pattern: /(ovoz bering|ovoz ber|kichkintoy|tanlovda|qizalog'im|jiyanim|musobaqada)/i, label: "Telegramdagi soxta 'Ovoz berish' (Telegram akkauntni o'g'irlash tuzog'i)", weight: 40 },
  { pattern: /(telegram premium bepul|bepul premium|premium sovga|faollashtirish)/i, label: "Soxta Telegram Premium va'dasi orqali sessiyani o'g'irlash", weight: 40 },
  { pattern: /(prezident yordami|moddiy yordam|bolalar uchun nafaqa|kompensatsiya|soliq qaytarish)/i, label: "Davlat moddiy yordami va nafaqasi nomidan soxta firibgarlik", weight: 45 },
  { pattern: /(payme|click|uzum|humo|uzcard|anorbank|kapitalbank|ipak yo'li|agrobank)/i, label: "Mahalliy to'lov tizimlari yoki banklar brendidan noqonuniy foydalanish", weight: 25 },
  { pattern: /(http:\/\/|https:\/\/|bit\.ly|t\.me\/|bot\?start=|\.xyz|\.click|\.top|\.online)/i, label: "Tashqi shubhali havola yoki noma'lum botga yo'naltirish", weight: 25 }
];

// Cyrillic script detector
function detectScript(text: string): 'latin' | 'cyrillic' | 'mixed' {
  const hasLatin = /[a-zA-Z]/.test(text);
  const hasCyrillic = /[\u0400-\u04FF]/.test(text);
  if (hasLatin && hasCyrillic) return 'mixed';
  if (hasCyrillic) return 'cyrillic';
  return 'latin';
}

// -------------------------------------------------------------
// API ROUTE 1: Phishing Analyzer (/api/analyze/phishing)
// -------------------------------------------------------------
app.post('/api/analyze/phishing', async (req, res) => {
  try {
    const { text, context = 'sms' } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: "Tahlil qilish uchun xabar matnini kiriting." });
    }

    const scriptType = detectScript(text);
    const triggeredRules: string[] = [];
    let heuristicScore = 0;

    for (const rule of UZ_PHISHING_KEYWORDS) {
      if (rule.pattern.test(text)) {
        triggeredRules.push(rule.label);
        heuristicScore += rule.weight;
      }
    }

    // Cap heuristic score at 98 max unless full match
    heuristicScore = Math.min(heuristicScore, 98);
    if (triggeredRules.length === 0 && text.length > 10) {
      heuristicScore = 12; // Base baseline
    }

    // Try Gemini AI enhancement for contextual intelligence
    if (aiClient) {
      try {
        const prompt = `
Siz UZ-CYBER AI tizimisiz — O'zbekiston kiberxavfsizlik tahlilchisi.
Quyidagi xabarni tahlil qiling:
---
${text}
---
Kontekst: ${context} (masalan SMS, Telegram xabari, Email yoki sayt matni).
Yozuv turi: ${scriptType}.

Iltimos, JSON formatida javob bering. Quyidagi sxemaga qat'iy amal qiling:
{
  "riskLevel": "HIGH" yoki "MEDIUM" yoki "LOW",
  "riskScore": 0 dan 100 gacha son,
  "category": "Moliya firibgarligi" yoki "Akkaunt o'g'irlash" yoki "Telegram fishing" yoki "Soxta yutuq" yoki "Zararli dastur" yoki "Xavfsiz xabar",
  "indicators": ["aniqlangan xavfli belgi 1", "belgi 2"],
  "explanation": "Nima uchun xavfli yoki xavfsiz ekanini tushuntiruvchi 2-3 jumlali o'zbek tilidagi batafsil izoh",
  "recommendations": ["Tavsiya 1", "Tavsiya 2", "Tavsiya 3"],
  "psychologicalTricks": ["Qo'rquv", "Shoshiltirish", "Ochko'zlik" yoki "Hech qanday"]
}
Faqat toza JSON qaytaring, ortiqcha belgilarsiz.
`;

        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const rawText = aiResponse.text;
        if (rawText) {
          const parsed = JSON.parse(rawText.trim());
          return res.json({
            ...parsed,
            scriptType,
            aiPowered: true,
          });
        }
      } catch (geminiError) {
        console.warn('Gemini phishing analysis fallback:', geminiError);
      }
    }

    // Heuristic Fallback Engine
    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (heuristicScore >= 60) riskLevel = 'HIGH';
    else if (heuristicScore >= 30) riskLevel = 'MEDIUM';

    let category = "Xavfsiz xabar";
    if (riskLevel === 'HIGH') {
      if (/karta|sms kod|tasdiqlash|payme|click/i.test(text)) category = "Moliya firibgarligi (Banking Phishing)";
      else if (/ovoz|telegram|premium/i.test(text)) category = "Telegram akkauntni o'g'irlash";
      else category = "Soxta yutuq va aldov";
    } else if (riskLevel === 'MEDIUM') {
      category = "Shubhali murojaat";
    }

    const defaultIndicators = triggeredRules.length > 0 ? triggeredRules : ["Shubhali kiberxavf belgilari topilmadi"];

    const explanation = riskLevel === 'HIGH'
      ? "Bu xabar aniq firibgarlik (phishing) belgilariga ega! Unda shaxsiy ma'lumotlar, bank kartasi yoki SMS kodlarini qo'lga kiritish, yoinki hisobingizni bloklash bilan qo'rqitish usullari qo'llanilgan. Hech qanday havolaga kirmang!"
      : riskLevel === 'MEDIUM'
      ? "Xabarda ba'zi shubhali signallar mavjud (noma'lum havola yoki shoshiltirish holati). Yuboruvchini rasmiy manbalar orqali qayta tekshirish tavsiya etiladi."
      : "Xabar tahlil qilindi: unda faol fishing yoki kiberxuruj belgilari sezilmadi. Biroq har doim hushyor bo'ling va parollarni kiritmang.";

    const recommendations = riskLevel === 'HIGH'
      ? [
          "Xabardagi havolalarga MUTLAQO kirmang!",
          "Bank kartangiz raqami, amal qilish muddati yoki SMS orqali kelgan 6 xonali tasdiqlash kodini hech kimga aytmang!",
          "Xabarni Telegram yoki SMS tizimida 'Spam / Firibgarlik' deb belgilang va yuboruvchini bloklang."
        ]
      : riskLevel === 'MEDIUM'
      ? [
          "Yuboruvchining haqiqiy telefon raqami yoki akkauntini tekshiring.",
          "Havolani ochishdan oldin UZ-CYBER AI 'Link Scanner' orqali tekshirib ko'ring."
        ]
      : [
          "Doimo ehtiyotkor bo'ling va notanish ilovalarni o'rnatmang."
        ];

    return res.json({
      riskLevel,
      riskScore: heuristicScore,
      category,
      indicators: defaultIndicators,
      explanation,
      recommendations,
      psychologicalTricks: riskLevel === 'HIGH' ? ["Vahima / Qo'rquv", "Shoshiltirish (Urgency)", "Yutuq ilinji"] : ["Yo'q"],
      scriptType,
      aiPowered: false,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Tahlil jarayonida xatolik yuz berdi" });
  }
});

// -------------------------------------------------------------
// API ROUTE 2: Link Scanner (/api/analyze/link)
// -------------------------------------------------------------
app.post('/api/analyze/link', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: "Tekshirish uchun URL manzilni kiriting." });
    }

    let parsedUrl: URL;
    let fullUrl = url.trim();
    if (!fullUrl.startsWith('http://') && !fullUrl.startsWith('https://')) {
      fullUrl = 'https://' + fullUrl;
    }

    try {
      parsedUrl = new URL(fullUrl);
    } catch {
      return res.status(400).json({ error: "Kiritilgan havola formati noto'g'ri. Masalan: https://example.com" });
    }

    const hostname = parsedUrl.hostname.toLowerCase();
    const isHttps = parsedUrl.protocol === 'https:';
    const isIpHost = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    
    // Homoglyph check: Mixed cyrillic and latin in host
    const hasCyrillicInHost = /[\u0400-\u04FF]/.test(hostname);
    
    // Suspicious TLD list
    const suspiciousTlds = ['.xyz', '.click', '.top', '.tk', '.ml', '.ga', '.cf', '.gq', '.zip', '.mov', '.buzz', '.rest', '.quest', '.cam', '.fit'];
    const hasSuspiciousTld = suspiciousTlds.some(tld => hostname.endsWith(tld));

    // Typosquatting / brand spoofing check
    const genuineBrands = [
      { name: 'Payme', domain: 'payme.uz' },
      { name: 'Click', domain: 'click.uz' },
      { name: 'Uzum', domain: 'uzum.uz' },
      { name: 'Uzum Bank', domain: 'uzumbank.uz' },
      { name: 'Humo', domain: 'humocard.uz' },
      { name: 'Uzcard', domain: 'uzcard.uz' },
      { name: 'Yagona Portal (MyGov)', domain: 'my.gov.uz' },
      { name: 'Soliq', domain: 'soliq.uz' },
      { name: 'Telegram', domain: 'telegram.org' },
      { name: 'Kapitalbank', domain: 'kapitalbank.uz' }
    ];

    let spoofedBrand: string | null = null;
    for (const b of genuineBrands) {
      const cleanBrand = b.name.toLowerCase().replace(/\s+/g, '');
      if (hostname.includes(cleanBrand) && !hostname.endsWith(b.domain)) {
        spoofedBrand = `${b.name} (Haqiqiy domen: ${b.domain})`;
        break;
      }
    }

    const signals: string[] = [];
    let riskScore = 10;

    if (!isHttps) {
      signals.push("Shifrlanmagan HTTP protokoli (Parollar va ma'lumotlar ochiq uzatiladi)");
      riskScore += 30;
    } else {
      signals.push("HTTPS xavfsiz shifrlash protokoli mavjud");
    }

    if (isIpHost) {
      signals.push("Domen nomi o'rniga to'g'ridan-to'g'ri IP manzil ishlatilgan (Yuqori xavf)");
      riskScore += 45;
    }

    if (hasSuspiciousTld) {
      signals.push(`Shubhali past obro'li domen zonasi (${hostname.slice(hostname.lastIndexOf('.'))})`);
      riskScore += 35;
    }

    if (spoofedBrand) {
      signals.push(`Brend soxtalashtirilishi (Typosquatting): ${spoofedBrand}`);
      riskScore += 50;
    }

    if (hasCyrillicInHost) {
      signals.push("Gomoglif hujumi (Homoglyph Attack): Lotin harflari o'rniga kirillcha o'xshash belgilar aralashtirilgan!");
      riskScore += 55;
    }

    if (hostname.split('.').length > 3) {
      signals.push("Haddan tashqari ko'p quyi domenlar (subdomains) mavjud");
      riskScore += 20;
    }

    riskScore = Math.min(riskScore, 99);

    // AI evaluation if Gemini is available
    if (aiClient) {
      try {
        const prompt = `
Siz UZ-CYBER AI Link Scanner tizimisiz.
Quyidagi URL manzilni tekshiring:
URL: ${fullUrl}
Domen: ${hostname}
HTTPS: ${isHttps}
Gomoglif: ${hasCyrillicInHost}
Brend soxtaligi: ${spoofedBrand || 'aniqlanmadi'}
Shubhali TLD: ${hasSuspiciousTld}

O'zbek tilida toza JSON formatida baholang:
{
  "riskLevel": "HIGH" yoki "MEDIUM" yoki "LOW",
  "riskScore": 0 dan 100 gacha son,
  "domainReputation": "Xavfli" yoki "Shubhali" yoki "Ishonchli",
  "signals": ["signal 1", "signal 2"],
  "explanation": "Foydalanuvchiga nima uchun xavfli yoki xavfsiz ekanini tushuntiruvchi 2-3 jumla",
  "recommendations": ["Tavsiya 1", "Tavsiya 2"]
}
`;
        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' },
        });

        const rawText = aiResponse.text;
        if (rawText) {
          const parsed = JSON.parse(rawText.trim());
          return res.json({
            ...parsed,
            url: fullUrl,
            domain: hostname,
            isHttps,
            aiPowered: true,
          });
        }
      } catch (err) {
        console.warn('Gemini link scan fallback:', err);
      }
    }

    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (riskScore >= 60) riskLevel = 'HIGH';
    else if (riskScore >= 30) riskLevel = 'MEDIUM';

    const explanation = riskLevel === 'HIGH'
      ? `Mazkur havola (${hostname}) jiddiy kiberxavf tug'diradi! Sayt O'zbekistondagi mashhur brendlarni soxtalashtirgan yoki phishing maqsadlarida ochilgan bo'lishi ehtimoli juda yuqori.`
      : riskLevel === 'MEDIUM'
      ? `Havolada ba'zi xavfsizlik kamchiliklari aniqlandi. Agar bu siz kutmagan noma'lum sayt bo'lsa, unda shaxsiy ma'lumotlarni qoldirmang.`
      : `Havola standart xavfsizlik talablariga javob beradi. HTTPS protokoli faol va domen tuzilishi odatiy.`;

    const recommendations = riskLevel === 'HIGH'
      ? [
          "Havolaga kirmang va saytga kirsangiz ham login/parolingizni kiritmang.",
          "Agarda bank kartasi ma'lumotlarini kiritib qo'ygan bo'lsangiz, zudlik bilan kartangizni bloklang!",
          "Rasmiy xizmatga faqat rasmiy ilovasi yoki tasdiqlangan domeni orqali kiring."
        ]
      : [
          "Brauzer manzil qatorida yashil qulf belgisi va domen to'g'ri yozilganini doim ko'zdan kechiring."
        ];

    return res.json({
      url: fullUrl,
      domain: hostname,
      isHttps,
      riskLevel,
      riskScore,
      domainReputation: riskLevel === 'HIGH' ? "Xavfli (Qora ro'yxat ehtimoli)" : riskLevel === 'MEDIUM' ? "Shubhali" : "Ishonchli",
      signals,
      explanation,
      recommendations,
      aiPowered: false,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Havolani tekshirishda xatolik yuz berdi" });
  }
});

// -------------------------------------------------------------
// API ROUTE 3: Code Security Scanner (/api/analyze/code)
// -------------------------------------------------------------
app.post('/api/analyze/code', async (req, res) => {
  try {
    const { code, language = 'kotlin' } = req.body;
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ error: "Tahlil qilish uchun dastur kodini kiriting." });
    }

    // Static code security checks
    const vulnerabilities: any[] = [];
    const lines = code.split('\n');

    lines.forEach((line, index) => {
      const lineNum = index + 1;

      // 1. Hardcoded password or secret
      if (/(password|passwd|secret|api_key|apikey|token|private_key)\s*[:=]\s*["'][^"']+["']/i.test(line)) {
        vulnerabilities.push({
          id: `HARDCODED_SECRET_${lineNum}`,
          title: "Kod ichida qat'iy yozilgan maxfiy ma'lumot (Hardcoded Credential)",
          severity: "CRITICAL",
          line: lineNum,
          codeSnippet: line.trim(),
          cwe: "CWE-798: Use of Hard-coded Credentials",
          description: "Parol, API kalit yoki token to'g'ridan-to'g'ri manba kodiga yozilgan. Kod dekompilyatsiya qilinganda tajovuzkorlar bu ma'lumotni osonlikcha o'g'irlashi mumkin.",
          recommendation: "Maxfiy ma'lumotlarni environment o'zgaruvchilari (ENV), BuildConfig yoki Android KeyStore / EncryptedSharedPreferences orqali saqlang."
        });
      }

      // 2. SQL Injection
      if (/(rawQuery|execSQL|executeQuery|SELECT\s+.*FROM|INSERT\s+INTO).*(\+|concat|\$\{)/i.test(line) && !/PreparedStatement|\?/i.test(line)) {
        vulnerabilities.push({
          id: `SQL_INJECTION_${lineNum}`,
          title: "SQL Injection zaifligi",
          severity: "CRITICAL",
          line: lineNum,
          codeSnippet: line.trim(),
          cwe: "CWE-89: SQL Injection",
          description: "SQL so'rovi satrlarni to'g'ridan-to'g'ri birlashtirish (string concatenation) orqali yasalgan. Foydalanuvchi kiritgan ma'lumotlar orqali butun bazani o'chirishi yoki o'g'irlashi mumkin.",
          recommendation: "Har doim Parametrlashtirilgan so'rovlar (PreparedStatements / Room ORM)dan foydalaning va '?' belgisi bilan bog'lang."
        });
      }

      // 3. Cleartext HTTP
      if (/["']http:\/\/[^"']+["']/i.test(line) && !/localhost|127\.0\.0\.1/.test(line)) {
        vulnerabilities.push({
          id: `CLEARTEXT_HTTP_${lineNum}`,
          title: "Shifrlanmagan HTTP orqali ma'lumot uzatish",
          severity: "HIGH",
          line: lineNum,
          codeSnippet: line.trim(),
          cwe: "CWE-319: Cleartext Transmission of Sensitive Information",
          description: "Tarmoq trafigi shifrlanmagan holda uzatilmoqda. Bir tarmoqdagi hakerlar (Wi-Fi sniffing, MITM) trafigi oson ushlab olishi mumkin.",
          recommendation: "Barcha API chaqiruvlari uchun faqat HTTPS protokolidan foydalaning va Network Security Config orqali cleartextTraffic ni o'chiring."
        });
      }

      // 4. Android WebView JavaScript enabled with Interface
      if (/setJavaScriptEnabled\s*\(\s*true\s*\)/i.test(line)) {
        vulnerabilities.push({
          id: `WEBVIEW_JS_${lineNum}`,
          title: "Xavfli WebView JavaScript sozlamasi",
          severity: "MEDIUM",
          line: lineNum,
          codeSnippet: line.trim(),
          cwe: "CWE-749: Exposed Dangerous Method or Function",
          description: "WebView da JavaScript to'liq yoqilgan. Agar tashqi ishonchsiz sahifalar ochilsa, XSS va dasturiy kodni ishga tushirish xavfi paydo bo'ladi.",
          recommendation: "Faqat ishonchli mahalliy domenlar uchun ruxsat bering va addJavascriptInterface ishlatganda ehtiyot bo'ling."
        });
      }

      // 5. Insecure cryptography (MD5 or SHA-1)
      if (/MessageDigest\.getInstance\s*\(\s*["'](MD5|SHA-1|SHA1)["']\s*\)/i.test(line)) {
        vulnerabilities.push({
          id: `WEAK_HASH_${lineNum}`,
          title: "Eskirgan va zaif xesh algoritmi (MD5 / SHA-1)",
          severity: "HIGH",
          line: lineNum,
          codeSnippet: line.trim(),
          cwe: "CWE-328: Use of Weak Hash",
          description: "MD5 va SHA-1 kolliziyalarga chidamsiz va zamonaviy kompyuterlarda bir necha soniyada buzilishi mumkin.",
          recommendation: "SHA-256, SHA-512 yoki parollar uchun maxsus bcrypt / argon2 algoritmlaridan foydalaning."
        });
      }
    });

    // Gemini deep code analysis
    if (aiClient) {
      try {
        const prompt = `
Siz UZ-CYBER AI dasturiy kod xavfsizligi auditi tizimisiz.
Quyidagi ${language} dastur kodini kiberxavfsizlik (OWASP, CWE, Mobile Security) bo'yicha tahlil qiling:
---
${code}
---

O'zbek tilida toza JSON qaytaring:
{
  "riskScore": 0 dan 100 gacha son (0 - xavfsiz, 100 - o'ta xavfli),
  "summary": "Kod xavfsizlik darajasi haqida 2-3 jumla xulosa",
  "vulnerabilities": [
    {
      "id": "VULN_ID",
      "title": "Zaiflik nomi o'zbek tilida",
      "severity": "CRITICAL" yoki "HIGH" yoki "MEDIUM" yoki "LOW",
      "line": qator raqami (yoki 1),
      "codeSnippet": "muammoli kod parchasi",
      "cwe": "CWE-XXX nomi",
      "description": "Nima uchun xavfli ekanligi haqida tushuntirish",
      "recommendation": "Qanday to'g'irlash kerakligi bo'yicha aniq tavsiya"
    }
  ],
  "cleanCodeSnippet": "Xatolari to'g'rilangan, xavfsiz holatga keltirilgan to'liq kod namunasi"
}
`;
        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' },
        });

        const rawText = aiResponse.text;
        if (rawText) {
          const parsed = JSON.parse(rawText.trim());
          return res.json({
            ...parsed,
            language,
            aiPowered: true,
          });
        }
      } catch (err) {
        console.warn('Gemini code scan fallback:', err);
      }
    }

    // Fallback response
    const calculatedScore = vulnerabilities.reduce((acc, v) => {
      if (v.severity === 'CRITICAL') return acc + 35;
      if (v.severity === 'HIGH') return acc + 25;
      if (v.severity === 'MEDIUM') return acc + 15;
      return acc + 5;
    }, 10);

    return res.json({
      riskScore: Math.min(calculatedScore, 98),
      summary: vulnerabilities.length > 0 
        ? `Kodda ${vulnerabilities.length} ta xavfsizlik zaifligi aniqlandi. Xususan maxfiy kalitlar va xavfsiz konfiguratsiyalarga e'tibor qaratish lozim.`
        : "Statik tekshiruvda jiddiy kiberxavfsizlik xatolari topilmadi. Kod xavfsiz ko'rinadi.",
      vulnerabilities,
      cleanCodeSnippet: "// Xavfsiz dasturlash amaliyotiga ko'ra kodni qayta ishlang\n// Environment o'zgaruvchilarini qo'llang",
      language,
      aiPowered: false,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Kodni tahlil qilishda xatolik yuz berdi" });
  }
});

// -------------------------------------------------------------
// API ROUTE 4: Android Security Scanner (/api/analyze/apk)
// -------------------------------------------------------------
app.post('/api/analyze/apk', async (req, res) => {
  try {
    const {
      permissions = [],
      isDebuggable = false,
      usesCleartextTraffic = false,
      exportedComponents = 0,
      appName = "Ilova",
      packageName = "com.example.app"
    } = req.body;

    const dangerousPermissions = [
      { name: "android.permission.READ_SMS", label: "SMS o'qish (Bank tasdiqlash kodlarini o'g'irlash xavfi)", weight: 30, severity: "CRITICAL" },
      { name: "android.permission.RECEIVE_SMS", label: "SMS qabul qilish (Kriptovalyuta va bank xabarlarini tutish)", weight: 30, severity: "CRITICAL" },
      { name: "android.permission.SEND_SMS", label: "Yashirin pullik SMS jo'natish", weight: 25, severity: "HIGH" },
      { name: "android.permission.SYSTEM_ALERT_WINDOW", label: "Ekran ustiga darcha ochish (Overlay Trojan xuruji)", weight: 25, severity: "HIGH" },
      { name: "android.permission.REQUEST_INSTALL_PACKAGES", label: "Noma'lum APK larni mustaqil o'rnatish", weight: 20, severity: "HIGH" },
      { name: "android.permission.RECORD_AUDIO", label: "Mikrofon orqali yozib olish (Tinglash)", weight: 15, severity: "MEDIUM" },
      { name: "android.permission.CAMERA", label: "Kamera orqali surat/video olish", weight: 15, severity: "MEDIUM" },
      { name: "android.permission.ACCESS_FINE_LOCATION", label: "Aniq GPS koordinatalarini kuzatish", weight: 15, severity: "MEDIUM" },
      { name: "android.permission.READ_CONTACTS", label: "Kontaktlar ro'yxatini to'liq ko'chirish", weight: 15, severity: "MEDIUM" },
      { name: "android.permission.BIND_ACCESSIBILITY_SERVICE", label: "Maxsus imkoniyatlar (Accessibility) orqali telefonni to'liq boshqarish", weight: 35, severity: "CRITICAL" },
    ];

    let riskScore = 15;
    const findings: any[] = [];
    const detectedDangerousPerms: any[] = [];

    // Analyze permissions
    for (const p of permissions) {
      const match = dangerousPermissions.find(dp => dp.name === p || p.includes(dp.name.split('.').pop() || ''));
      if (match) {
        riskScore += match.weight;
        detectedDangerousPerms.push(match);
      }
    }

    // Critical combination check: Overlay + SMS
    const hasSms = permissions.some((p: string) => p.includes("SMS"));
    const hasOverlay = permissions.some((p: string) => p.includes("SYSTEM_ALERT_WINDOW"));
    if (hasSms && hasOverlay) {
      riskScore += 25;
      findings.push({
        type: "DANGEROUS_COMBO",
        title: "Klassik Bank Troyani Kombinatsiyasi (Overlay + SMS)",
        description: "Ilova bir vaqtning o'zida SMS o'qish va boshqa ilovalar ustiga soxta darcha (overlay) chizish ruxsatiga ega. Bu Click/Payme oynalarini soxtalashtirish uchun ishlatiladi.",
        severity: "CRITICAL"
      });
    }

    if (isDebuggable) {
      riskScore += 20;
      findings.push({
        type: "DEBUGGABLE_FLAG",
        title: "Ilova Debuggable rejimida (android:debuggable='true')",
        description: "Ilova xotirasi va ichki fayllarini USB orqali ADB yordamida oson ochish va o'zgartirish mumkin.",
        severity: "HIGH"
      });
    }

    if (usesCleartextTraffic) {
      riskScore += 15;
      findings.push({
        type: "CLEARTEXT_TRAFFIC",
        title: "Shifrlanmagan HTTP ochiq (usesCleartextTraffic='true')",
        description: "Tarmoqdagi shifrlanmagan trafigi MITM (Man-in-the-Middle) xurujlariga ochiq qoladi.",
        severity: "MEDIUM"
      });
    }

    if (exportedComponents > 3) {
      riskScore += 10;
      findings.push({
        type: "EXPORTED_COMPONENTS",
        title: `${exportedComponents} ta ochiq eksport qilingan komponentlar`,
        description: "Tashqi ilovalar himoyalanmagan Activity yoki Service larni to'g'ridan-to'g'ri chaqirishi mumkin.",
        severity: "MEDIUM"
      });
    }

    riskScore = Math.min(riskScore, 99);

    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (riskScore >= 65) riskLevel = 'HIGH';
    else if (riskScore >= 35) riskLevel = 'MEDIUM';

    // AI summary if available
    let aiVerdict = "";
    if (aiClient) {
      try {
        const prompt = `
Siz Android xavfsizlik auditorisiz.
Quyidagi APK audit ma'lumotlarini tahlil qiling:
Ilova nomi: ${appName} (${packageName})
Xavfli ruxsatlar: ${JSON.stringify(detectedDangerousPerms.map(d => d.name))}
Debuggable: ${isDebuggable}
Cleartext HTTP: ${usesCleartextTraffic}
Risk ball: ${riskScore}

O'zbek tilida qisqa (2-3 jumlali) professional xavfsizlik xulosasini va tavsiyalarini yozing.
`;
        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
        });
        aiVerdict = aiResponse.text || "";
      } catch (err) {
        console.warn('Gemini APK scan fallback:', err);
      }
    }

    return res.json({
      appName,
      packageName,
      riskLevel,
      riskScore,
      permissionsScanned: permissions.length,
      dangerousPermissionsCount: detectedDangerousPerms.length,
      detectedDangerousPerms,
      findings,
      aiVerdict: aiVerdict || (riskLevel === 'HIGH' 
        ? "Ilova juda yuqori kiberxavfga ega! Unda shaxsiy SMS va ekran ustiga chizish kabi troyan belgilari mavjud."
        : "Ilova xavfsizlik auditi yakunlandi. Me'yoriy ruxsatlar aniqlandi."),
      recommendations: [
        "Faqat rasmiy Google Play Market orqali ilovalarni o'rnating.",
        "Noma'lum Telegram kanallaridan yuklab olingan .APK fayllarni ochmang.",
        "Ilovaga SMS va Maxsus Imkoniyatlar (Accessibility) ruxsatini bermang."
      ]
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "APK tahlilida xatolik yuz berdi" });
  }
});

// -------------------------------------------------------------
// API ROUTE 5: AI Cybersecurity Assistant (/api/assistant/ask)
// -------------------------------------------------------------
app.post('/api/assistant/ask', async (req, res) => {
  try {
    const { question, history = [] } = req.body;
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: "Savol kiritilmadi." });
    }

    if (aiClient) {
      try {
        const formattedHistory = history.slice(-6).map((m: any) => `${m.role === 'user' ? 'Foydalanuvchi' : 'Maslahatchi'}: ${m.text}`).join('\n');
        const prompt = `
Siz "UZ-CYBER AI" — O'zbekistondagi eng yetakchi kiberxavfsizlik shaxsiy maslahatchisisiz.
Vazifangiz: Foydalanuvchilarga o'zbek tilida (ravon, tushunarli, aniq va do'stona) kiberxavflar, firibgarliklar (phishing), Telegram xavfsizligi, bank kartalari (Uzcard, Humo), 2FA, parollar va Android xavfsizligi bo'yicha maslahat berish.

Oldingi suhbat:
${formattedHistory}

Foydalanuvchi savoli:
${question}

Javob berish qoidalari:
1. Faqat o'zbek tilida javob bering.
2. Aniq qadamlar va amaliy maslahatlar bering (masalan: qayerga kirish, nimani bosmaslik).
3. Foydalanuvchini qo'rqitmasdan, hushyorlikka o'rgating.
`;

        const aiResponse = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
        });

        return res.json({
          answer: aiResponse.text || "Kechirasiz, javob shakllantirishda xatolik yuz berdi.",
          aiPowered: true,
        });
      } catch (err) {
        console.warn('Gemini assistant fallback:', err);
      }
    }

    // Heuristic assistant answers for common Uzbek cyber queries
    const qLower = question.toLowerCase();
    let answer = "Xavfsizlik bo'yicha savolingiz qabul qilindi. Doimo ehtiyot bo'ling: shubhali havolalarga kirmang va bank kartangiz SMS kodlarini hech kimga bermang.";

    if (qLower.includes("ovoz") || qLower.includes("telegram")) {
      answer = "Diqqat! Telegramda 'Kichkintoyimizga ovoz bering' yoki 'Tanlovda qatnashyapmiz' degan xabarlar — 99% holatda akkauntni o'g'irlash tuzog'idir. Agar linkka kirsangiz, sizdan telefon raqam va Telegramdan kelgan tasdiqlash kodini so'raydi. Kodni kiritishingiz bilanoq firibgar akkauntingizga kirib oladi va barcha tanishlaringizga sizning nomingizdan qarz so'rab xabar yozadi. Zudlik bilan Telegram sozlamalaridan 'Qurilmalar' (Devices) bo'limiga o'ting va begona seanslarni o'chiring, hamda 'Ikki bosqichli tasdiqlash' (2FA) ni yoqing!";
    } else if (qLower.includes("karta") || qLower.includes("pul") || qLower.includes("payme") || qLower.includes("click")) {
      answer = "Bank kartangiz xavfsizligi bo'yicha oltin qoidalar:\n1. Kartangizning amal qilish muddati va orqasidagi 3 xonali kod (CVV) ni hech kimga ko'rsatmang.\n2. Telefoningizga kelgan 6 yoki 8 xonali SMS tasdiqlash kodini bank xodimi so'rasa ham MUTLAQO aytmang! Bank xodimlari kodni hech qachon so'ramaydi.\n3. Agar shubhali saytga kiritib qo'ygan bo'lsangiz, darhol bank ilovasida (Click, Payme, bank ilovasi) kartani bloklang.";
    } else if (qLower.includes("parol") || qLower.includes("password")) {
      answer = "Kuchli parol yaratish qoidasi: Kamida 12 ta belgidan iborat bo'lsin, unda Katta harflar (A-Z), kichik harflar (a-z), raqamlar (0-9) va maxsus belgilar (!@#$%^&*) qatnashsin. Hech qachon tug'ilgan yilingiz, ismingiz yoki telefon raqamingizni parol qilmang. Har bir ijtimoiy tarmoq va email uchun alohida parol ishlating!";
    } else if (qLower.includes("apk") || qLower.includes("virus") || qLower.includes("android")) {
      answer = "Android telefoningizga virus tushmasligi uchun:\n1. Telegram kanallardagi 'Mod APK', 'Premium bepul' yoki 'TikTok monetizatsiya' deb tarqatilayotgan .apk fayllarni o'rnatmang.\n2. Telefon sozlamalarida 'Noma'lum manbalardan o'rnatish'ni o'chirib qo'ying.\n3. Agar shubhali ilova o'rnatilgan bo'lsa, uni darhol 'Ilovalar' bo'limidan o'chiring va UZ-CYBER AI APK skanerida tekshiring.";
    }

    return res.json({
      answer,
      aiPowered: false,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Maslahatchi xatosi" });
  }
});

// -------------------------------------------------------------
// Vite integration for development & Express static for prod
// -------------------------------------------------------------
async function setupViteOrStatic() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🛡️ UZ-CYBER AI Server running on port ${PORT}`);
  });
}

setupViteOrStatic();
