import { AcademyLesson } from '../types';

export const ACADEMY_LESSONS: AcademyLesson[] = [
  {
    id: 'lesson-1',
    title: "1-dars: Phishing (Fishing) nima va uni qanday fosh qilish mumkin?",
    duration: '4 daqiqa',
    icon: '🎣',
    summary: "Fishing — bu foydalanuvchini aldab, uning bank kartasi, paroli yoki shaxsiy ma'lumotlarini o'g'irlashga qaratilgan eng keng tarqalgan kiberxuruj turi.",
    content: {
      intro: "Fishing (inglizcha 'fishing' — baliq ovi so'zidan olingan) bo'lib, xuddi qarmog'iga xo'rak ilintirgan baliqchi kabi, firibgarlar ham odamlarga jozibali taklif (sovrin, pul, moddiy yordam) yoki qo'rqitish (hisob bloklanishi) orqali tuzoq qo'yishadi.",
      sections: [
        {
          heading: "O'zbekistondagi eng ko'p uchraydigan fishing turlari",
          body: "1. Soxta bank xabarlari: 'Sizning kartangiz bloklandi, faollashtirish uchun havolaga kiring'.\n2. Kutilmagan yutuqlar: 'Tabriklaymiz, siz 5 000 000 so'm yutdingiz!'.\n3. Davlat nomidan moddiy yordam: 'Prezident farmoniga ko'ra har bir fuqaroga 1 200 000 so'm nafaqa'.",
          example: "Xabar: 'Hurmatli mijoz! Humo kartangiz xavfsizlik sababli muzlatildi. 15 daqiqada tasdiqlamasangiz o'chiriladi: http://humo-tastiqlash.xyz'"
        },
        {
          heading: "Fishingning 4 ta asosiy qizil belgisi (Red Flags)",
          body: "1. Haddan tashqari shoshiltirish ('Faqat bugun!', '10 daqiqa vaqtingiz bor').\n2. Begona yoki soxta domenlar (.xyz, .click, .tk bilan tugaydigan havolalar).\n3. SMS orqali kelgan tasdiqlash kodini so'rash.\n4. Grammatik xatolar va aralash yozuv (Lotin va Kirill aralash)."
        }
      ],
      goldenRules: [
        "Haqiqiy bank xodimi hech qachon sizdan SMS tasdiqlash kodini yoki karta CVV kodini so'ramaydi!",
        "Har qanday havolani ochishdan oldin uning manzil qatoriga (URL) diqqat bilan qarang.",
        "Kutilmagan xabarlardagi havolalarni UZ-CYBER AI orqali tekshirmasdan bosmang."
      ]
    },
    quiz: {
      id: 'q1',
      question: "Sizga noma'lum raqamdan: 'Hisobingiz xavf ostida! Havolaga kiring va kartangizni tasdiqlang' deb SMS keldi. Qanday yo'l tutasiz?",
      options: [
        { id: 'a', text: "Darhol havolaga kirib kartam ma'lumotlarini kiritaman" },
        { id: 'b', text: "Havolaga kirmayman, xabarni tekshirish uchun bankimning rasmiy koll-markaziga telefon qilaman" },
        { id: 'c', text: "Xabardagi raqamga qo'ng'iroq qilib parolimni aytaman" },
        { id: 'd', text: "Xabarni barcha do'stlarimga jo'nataman" }
      ],
      correctOptionId: 'b',
      explanation: "To'g'ri javob: B! Banklar hech qachon havolaga kirib karta ma'lumotlarini kiritishni so'ramaydi. Shubhali vaziyatda faqat rasmiy raqamga bog'lanish lozim."
    },
    badge: {
      id: 'badge-phishing-hunter',
      name: "Fishing Ovchisi",
      description: "Fishing tuzoqlarini bir ko'rishda aniqlash qobiliyatiga ega bo'ldingiz!",
      icon: '🛡️'
    }
  },
  {
    id: 'lesson-2',
    title: "2-dars: Buzilmas parollar yaratish va 2FA (Ikki bosqichli himoya)",
    duration: '5 daqiqa',
    icon: '🔑',
    summary: "Nima uchun '123456', 'qwerty' yoki tug'ilgan yilingiz xavfli va haqiqiy xavfsiz parol qanday tuziladi?",
    content: {
      intro: "Statistikaga ko'ra, xakerlar buzib kiradigan akkauntlarning 80% dan ortig'i oddiy va bir xil parollar tufayli qo'ldan ketadi. Zamonaviy kompyuterlar 6-8 xonali oddiy parollarni bir necha soniyada topa oladi.",
      sections: [
        {
          heading: "Kuchsiz parollarning xavfi",
          body: "'parol123', 'admin', 'nodir2005' kabi parollar lug'at hujumi (Dictionary Attack) orqali soniyalar ichida ochiladi. Bitta paroldan barcha joyda (Telegram, Instagram, Email, Bank) foydalanish — bitta kalit bilan uyingiz, mashinangiz va seyfingizni qulflash bilan barobar.",
          example: "Zaif: 'samandar2006' -> Buzilish vaqti: 0.2 soniya!\nKuchli: 'Sam@ndar#Cyber_2026!' -> Buzilish vaqti: 4 000 000 yil!"
        },
        {
          heading: "2FA (Ikki bosqichli autentifikatsiya) nima?",
          body: "2FA — bu parolingiz oshkor bo'lgan taqdirda ham hisobingizni saqlab qoluvchi ikkinchi himoya devori. Masalan: Telegramda paroldan tashqari qo'shimcha bulutli parol (Cloud Password) yoki Google Authenticator orqali doimiy o'zgaruvchi kod."
        }
      ],
      goldenRules: [
        "Parol kamida 12-16 ta belgidan iborat bo'lsin: Katta harf, kichik harf, raqam va belgi (!?#$%).",
        "Hech qachon bir parolni ikkita muhim xizmatda qayta ishlatmang.",
        "Telegram va asosiy emailingizda bugunoq 2FA ni yoqing!"
      ]
    },
    quiz: {
      id: 'q2',
      question: "Quyidagi parollardan qaysi biri eng xavfsiz va buzilishga eng chidamli hisoblanadi?",
      options: [
        { id: 'a', text: "toshkent2024" },
        { id: 'b', text: "12345678Ab" },
        { id: 'c', text: "T0shk3nt#Kib3r_X@vfsiz!2026" },
        { id: 'd', text: "qwertyuiop" }
      ],
      correctOptionId: 'c',
      explanation: "To'g'ri javob: C! Bu parol uzunligi (25+ belgi), harflar registrining aralashmasi, raqamlar va maxsus belgilar jamlanganligi sababli bruteforce usulida buzib bo'lmas darajada mustahkamdir."
    },
    badge: {
      id: 'badge-password-master',
      name: "Parol Ustasi",
      description: "Buzilmas parollar tuzish va 2FA himoyasini to'liq o'zlashtirdingiz!",
      icon: '🔐'
    }
  },
  {
    id: 'lesson-3',
    title: "3-dars: Telegram firibgarliklarini fosh qilish (Ovoz berish, Soxta botlar)",
    duration: '5 daqiqa',
    icon: '✈️',
    summary: "O'zbekistonda Telegram eng ommabop tarmoq bo'lgani sababli, firibgarlar eng ko'p aynan shu yerda faoliyat yuritishadi.",
    content: {
      intro: "Har kuni minglab o'zbekistonliklar Telegramda 'Kichkintoyimizga ovoz bering', 'Telegram Premium sovg'a qilindi' yoki 'Sarmoyasiz kunlik 500 ming daromad' degan xabarlarga ishonib o'z akkauntlarini boy bermoqda.",
      sections: [
        {
          heading: "1-tuzoq: 'Ovoz berish' sxemasi qanday ishlaydi?",
          body: "Sizga tanishingizning buzilgan profilidan xabar keladi: 'Iltimos, jiyanim rasm tanlovida qatnashyapti, ovoz bering'. Havolaga kirsangiz, Telegram logotipi tushirilgan soxta sahifa chiqadi va telefon raqamingizni so'raydi. Keyin Telegramingizga kelgan 5 xonali kodni kiritishingizni talab qiladi. Kodni kiritishingiz bilan tajovuzkor akkauntingizga kirib, sizni chiqarib yuboradi!",
          example: "Havola ko'rinishi: https://telegram-vote-konkurs.online"
        },
        {
          heading: "2-tuzoq: Soxta to'lov va yutuqli botlar",
          body: "Kriptovalyuta, Click orqali pul ko'paytirib berish yoki soxta 'Payme Cashback' botlari orqali foydalanuvchilarning karta ma'lumotlari yig'ib olinadi."
        }
      ],
      goldenRules: [
        "Hech qachon Telegram orqali kelgan SMS yoki servis kodini hech qanday veb-saytga kiritmang!",
        "Agar tanishingiz shubhali iltimos qilsa, unga boshqa aloqa kanali orqali qo'ng'iroq qilib aniqlashtiring.",
        "Telegram -> Sozlamalar -> Maxfiylik -> Faol seanslar (Devices) bo'limini muntazam tekshirib turing."
      ]
    },
    quiz: {
      id: 'q3',
      question: "Telegramda yaqin do'stingiz sizga: 'Jiyanimga tanlovda ovoz berib yubor, mana havola' deb yozdi. Birinchi navbatda nima qilasiz?",
      options: [
        { id: 'a', text: "Darhol linkka kirib, so'ralgan SMS kodni kiritaman" },
        { id: 'b', text: "Do'stimga oddiy telefon orqali qo'ng'iroq qilib, haqiqatan u yozganmi yoki akkaunti o'g'irlanganmi tekshiraman" },
        { id: 'c', text: "Kodni kiritib, keyin do'stimdan pul so'rayman" },
        { id: 'd', text: "Telegram dasturini o'chirib tashlayman" }
      ],
      correctOptionId: 'b',
      explanation: "To'g'ri javob: B! Bu firibgarlarning eng klassik usuli. Do'stingizning profili buzilgan bo'lishi ehtimoli 99%. Telefon qilib ogohlantiring!"
    },
    badge: {
      id: 'badge-telegram-sentinel',
      name: "Telegram Qo'riqchisi",
      description: "Telegramdagi soxta ovoz berish va bot firibgarliklaridan to'liq himoyalangansiz!",
      icon: '⚡'
    }
  },
  {
    id: 'lesson-4',
    title: "4-dars: Soxta veb-saytlar va Typosquatting (Click, Payme nusxalari)",
    duration: '4 daqiqa',
    icon: '🌐',
    summary: "Hakerlar mashhur saytlarning bir harfini o'zgartirib yoki boshqa domen olib nusxa sayt yaratishadi. Ularni qanday farqlash mumkin?",
    content: {
      intro: "Typosquatting (xato yozishdan foydalanish) — firibgarlar mashhur domen nomidagi harflarni ataylab o'xshash qilib ro'yxatdan o'tkazishadi. Masalan: 'payme.uz' o'rniga 'payme-uz.click', 'click.uz' o'rniga 'cl1ck-uz.xyz' yoki kirillcha 'а' harfi bilan almashtirish (Gomoglif hujumi).",
      sections: [
        {
          heading: "Sayt manzilini (URL) to'g'ri o'qish sirlari",
          body: "Domen nomining oxirgi qismi eng muhim hisoblanadi. Masalan:\n- 'payme.uz' — Haqiqiy rasmiy sayt.\n- 'payme.uz.login-security.xyz' — Firibgar sayti! Bu yerda haqiqiy domen 'login-security.xyz', 'payme.uz' esa shunchaki chalg'ituvchi quyi nom!",
          example: "Soxta: http://uzum-aksiya-bonus.site\nHaqiqiy: https://uzum.uz"
        },
        {
          heading: "HTTPS va Yashil qulf qachon yetarli emas?",
          body: "Bugungi kunda hakerlar ham o'z soxta saytlariga bepul SSL sertifikat o'rnatib HTTPS qilishlari mumkin. Shuning uchun HTTPS borligi sayt 100% halol degani emas — asosiy diqqat DOMEN NOMIGA qaratilishi kerak!"
        }
      ],
      goldenRules: [
        "Bank va to'lov tizimlari manzilini qidiruv tizimidan emas, rasmiy xatcho'plar orqali oching.",
        "Domen kengaytmasiga e'tibor bering: O'zbekistondagi rasmiy tashkilotlar '.uz' zonasida bo'ladi.",
        "Shubhali domenlarni UZ-CYBER AI Link Scanner yordamida tekshiring."
      ]
    },
    quiz: {
      id: 'q4',
      question: "Quyidagi veb-manzillardan qaysi biri haqiqiy va ishonchli to'lov portali hisoblanadi?",
      options: [
        { id: 'a', text: "http://payme-bonus-yutuq.click/login" },
        { id: 'b', text: "https://payme.uz" },
        { id: 'c', text: "https://payme-kabinet.com.xyz" },
        { id: 'd', text: "http://click.uz.security-check.top" }
      ],
      correctOptionId: 'b',
      explanation: "To'g'ri javob: B! Faqat 'https://payme.uz' rasmiy va xavfsiz hisoblanadi. Qolgan variantlarda firibgarlar foydalanadigan xavfli domen kengaytmalari (.click, .xyz, .top) ishlatilgan."
    },
    badge: {
      id: 'badge-link-inspector',
      name: "Link Nazoratchisi",
      description: "Soxta havolalar va typosquatting nayranglarini osongina fosh qilasiz!",
      icon: '🔍'
    }
  },
  {
    id: 'lesson-5',
    title: "5-dars: Ochiq Wi-Fi va Tarmoq xavfsizligi (Man-in-the-Middle)",
    duration: '4 daqiqa',
    icon: '📶',
    summary: "Kafelar, metro va aeroportlardagi bepul ochiq Wi-Fi tarmoqlari orqali ma'lumotlar qanday o'g'irlanadi?",
    content: {
      intro: "Jamoat joylaridagi ochiq (parolsiz) Wi-Fi tarmoqlari qulay bo'lsa-da, kiberxavfsizlik nuqtai nazaridan eng xavfli hudud hisoblanadi. Xaker bir necha daqiqa ichida 'Free_Metro_WiFi' degan soxta kirish nuqtasi ochib, barcha trafigingizni o'z kompyuteridan o'tkazishi mumkin.",
      sections: [
        {
          heading: "Man-in-the-Middle (O'rtadagi odam) hujumi",
          body: "Siz telefoningizda brauzerni ochganingizda, ochiq Wi-Fi tarmog'idagi tajovuzkor siz va internet o'rtasida turib, parollaringiz, yozishmalaringiz va kiritayotgan kartangiz ma'lumotlarini ushlab oladi (Sniffing).",
          example: "Soxta kirish nuqtasi: 'Airport_Guest_WiFi_Free' (parolsiz, haker noutbuki orqali ulangan)"
        },
        {
          heading: "Ochiq Wi-Fi da o'zingizni asrash choralari",
          body: "1. Ochiq Wi-Fi da bank ilovalari yoki to'lov tizimlariga kirmang.\n2. Doimo ishonchli VPN xizmatidan foydalaning (VPN barcha trafigingizni shifrlaydi).\n3. 'Avtomatik ulanish' (Auto-connect to Wi-Fi) sozlamasini o'chirib qo'ying."
        }
      ],
      goldenRules: [
        "Muhim to'lovlar va bank operatsiyalari uchun mobil internetdan (4G/5G) foydalaning.",
        "Parolsiz notanish Wi-Fi larda VPN siz shaxsiy akkauntlarga kirmang.",
        "Brauzer 'Sertifikat ishonchsiz' desa, zudlik bilan sahifadan chiqing."
      ]
    },
    quiz: {
      id: 'q5',
      question: "Qahvaxonada ochiq (parolsiz) Wi-Fi ga ulangansiz. Bu vaqtda qaysi amalni bajarish eng xavfli hisoblanadi?",
      options: [
        { id: 'a', text: "Yangiliklar saytidagi maqolani o'qish" },
        { id: 'b', text: "Bank ilovasiga kirib katta miqdordagi pul o'tkazmasini bajarish" },
        { id: 'c', text: "Ob-havo ilovasini ko'rish" },
        { id: 'd', text: "Telefon kalkulyatoridan foydalanish" }
      ],
      correctOptionId: 'b',
      explanation: "To'g'ri javob: B! Ochiq Wi-Fi da shifrlanmagan tarmoq orqali to'lov operatsiyalari bajarilsa, tajovuzkorlar seansni ushlab olishi (session hijacking) mumkin. To'lovlar uchun mobil internetdan foydalaning!"
    },
    badge: {
      id: 'badge-network-shield',
      name: "Tarmoq Qalqoni",
      description: "Wi-Fi va jamoat tarmoqlaridagi xavflarni to'liq bartaraf etasiz!",
      icon: '🛡️'
    }
  },
  {
    id: 'lesson-6',
    title: "6-dars: Ijtimoiy muhandislik (Social Engineering) va Psixologik Manipulyatsiya",
    duration: '5 daqiqa',
    icon: '🧠',
    summary: "Eng mukammal antivirus ham odamning ishonuvchanligi va his-tuyg'ularini himoya qila olmaydi. Kiber-psixologiyani o'rganamiz.",
    content: {
      intro: "Ijtimoiy muhandislik — bu tizimni emas, insonni 'buzish' san'atidir. Tajovuzkorlar texnik zaiflik qidirib o'tirmaydi, balki insonning 4 ta kuchli hissiyotidan foydalanishadi: Qo'rquv, Shoshqaloqlik, Ochko'zlik (yutuq ilinji) va Hamdardlik.",
      sections: [
        {
          heading: "Firibgarlar ishlatadigan 4 ta psixologik tuzoq",
          body: "1. Qo'rquv: 'Prokuraturadan xat: Sizga nisbatan jinoyat ishi ochildi, tezda ma'lumot bering!'\n2. Shoshqaloqlik: 'Aksiya tugashiga 5 daqiqa qoldi, kech qolsangiz 10 mln so'mni yo'qotasiz!'\n3. Hamdardlik: 'Og'ir kasal bolaga yordam bering (soxta karta raqamlari bilan)'.\n4. Vakolatli shaxs niqobi: 'Men markaziy bank xavfsizlik xizmati kapitani falonchiyevman...'",
          example: "Qo'ng'iroq: 'Assalomu alaykum, bank xavfsizlik xizmatidanmiz. Kartangizdan shubhali pul yechilyapti. To'xtatish uchun SMS dagi kodni ayting!'"
        },
        {
          heading: "Qarshi kurashish: 'Kiber-pauza' qoidasi",
          body: "Agar sizdan kimdir shoshilinch pul o'tkazishni, kod aytishni yoki fayl ochishni talab qilsa — darhol 60 soniya PAUZA qiling. Sovuqqonlik bilan o'ylang: 'Nega meni shoshiltirishyapti?'. Psixologik bosim ostida qaror qabul qilmang!"
        }
      ],
      goldenRules: [
        "Hech qanday bank yoki davlat organi sizdan telefon orqali SMS kodini so'rashga haqli emas.",
        "Hissiyotlar jo'sh urgan paytda (qo'rquv yoki haddan tashqari quvonch) hech qanday kiber-qaror qabul qilmang.",
        "Har doim mustaqil ravishda rasmiy manbadan ma'lumotni qayta tekshiring."
      ]
    },
    quiz: {
      id: 'q6',
      question: "Sizga o'zini 'Markaziy bank xavfsizlik xodimi' deb tanishtirgan shaxs qo'ng'iroq qilib: 'Kartangiz xakerlar tomonidan xakerlik hujumiga uchradi, saqlab qolish uchun SMS kodni ayting' desa, nima qilasiz?",
      options: [
        { id: 'a', text: "Qo'rqib ketib darhol SMS kodni aytaman" },
        { id: 'b', text: "Go'shakni qo'yaman, kodni bermayman va bankimning rasmiy raqamiga o'zim qo'ng'iroq qilaman" },
        { id: 'c', text: "Karta parolimni ham qo'shib beraman" },
        { id: 'd', text: "Unga ko'proq pul tashlab berishini so'rayman" }
      ],
      correctOptionId: 'b',
      explanation: "To'g'ri javob: B! Bank yoki Markaziy bank xodimlari hech qachon telefon orqali SMS kod so'ramaydi. Bu 100% ijtimoiy muhandislik firibgarligidir."
    },
    badge: {
      id: 'badge-mind-shield',
      name: "Aql Qalqoni",
      description: "Ijtimoiy muhandislik va psixologik manipulyatsiyalarga qarshi immunitet hosil qildingiz!",
      icon: '🧠'
    }
  }
];
