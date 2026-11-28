/* Günlük test üreticisi: Türkiye saati, değişmeyen tarih setleri ve tekrar etmeyen soru kimlikleri. */
(function () {
  const START_DATE = "2026-11-26";
  const CONFIG = {
    traffic: { title: "Trafik", bank: "traffic", count: 10, premium: false, wrongs: true },
    firstAid: { title: "İlk Yardım", bank: "firstAid", count: 10, premium: false, wrongs: true },
    motor: { title: "Motor", bank: "motor", count: 10, premium: false, wrongs: true },
    manners: { title: "Trafik Adabı", bank: "manners", count: 10, premium: false, wrongs: true },
    exam: { title: "Deneme", bank: "exam", count: 50, premium: false, wrongs: false },
    premiumTraffic: { title: "Premium Trafik", bank: "premiumTraffic", count: 10, premium: true, wrongs: true },
    premiumFirstAid: { title: "Premium İlk Yardım", bank: "premiumFirstAid", count: 10, premium: true, wrongs: true },
    premiumMotor: { title: "Premium Motor", bank: "premiumMotor", count: 10, premium: true, wrongs: true },
    premiumManners: { title: "Premium Trafik Adabı", bank: "premiumTrafficManners", count: 10, premium: true, wrongs: true },
    premiumExam: { title: "Premium Deneme", bank: "premiumExam", count: 50, premium: true, wrongs: false }
  };

  function istanbulDate(date) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(date || new Date());
    const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  }

  function shiftDate(dateText, amount) {
    const [y, m, d] = dateText.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + amount, 12));
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
  }

  function hash(value) {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function dateLabel(dateText) {
    const [y, m, d] = dateText.split("-").map(Number);
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul"
    }).format(new Date(Date.UTC(y, m - 1, d, 12)));
  }

  function buildSet(category, targetDate) {
    const config = CONFIG[category];
    const pool = (window.SAHIN_QUESTION_BANKS || {})[config && config.bank];
    if (!config || !Array.isArray(pool) || targetDate < START_DATE) return null;

    const eligiblePool = pool.filter(q => q && q.id && (q.addedOn || START_DATE) <= targetDate);
    if (eligiblePool.length < config.count) return null;

    const used = new Set();
    let targetQuestions = null;
    const dayCount = Math.floor((Date.parse(targetDate + "T12:00:00Z") - Date.parse(START_DATE + "T12:00:00Z")) / 86400000);

    for (let offset = 0; offset <= dayCount; offset++) {
      const day = shiftDate(START_DATE, offset);
      const availablePool = pool.filter(q => q && q.id && (q.addedOn || START_DATE) <= day);
      if (availablePool.length < config.count) continue;

      let candidates = availablePool.filter(q => !used.has(q.id));

      // Havuzda yeni bir günlük test için yeterli kullanılmamış soru kalmadıysa
      // yeni döngü başlatılır. Böylece hiçbir gün test üretimi durmaz.
      if (candidates.length < config.count) {
        used.clear();
        candidates = availablePool.slice();
      }

      candidates.sort((a, b) => hash(`${category}|cycle|${day}|${a.id}`) - hash(`${category}|cycle|${day}|${b.id}`));
      const daily = candidates.slice(0, config.count)
        .sort((a, b) => hash(`${category}|order|${day}|${a.id}`) - hash(`${category}|order|${day}|${b.id}`));

      daily.forEach(q => used.add(q.id));
      if (day === targetDate) targetQuestions = daily;
    }

    if (!targetQuestions || targetQuestions.length !== config.count) return null;
    return {
      category,
      date: targetDate,
      label: `${dateLabel(targetDate)} ${config.title} Testi`,
      questions: targetQuestions,
      config
    };
  }

  function getAvailableTests(category, count = 10) {
    const today = istanbulDate();
    const rows = [];
    for (let i = 0; i < count; i++) {
      const date = shiftDate(today, -i);
      const test = buildSet(category, date);
      if (test) rows.push(test);
    }
    return rows;
  }

  window.SAHIN_DAILY_TESTS = { START_DATE, CONFIG, istanbulDate, shiftDate, dateLabel, buildSet, getAvailableTests };

  window.prepareDailyTest = function () {
    const params = new URLSearchParams(location.search);
    const category = params.get("category") || "traffic";
    const date = params.get("date") || istanbulDate();
    const test = buildSet(category, date);
    if (!test) {
      return { error: "Bu tarih için yeterli sayıda kullanılmamış soru bulunmuyor. Yeni sorular eklediğinde günlük testler otomatik olarak oluşacaktır." };
    }
    test.testKey = `daily-${category}-${date}`;
    return test;
  };
})();
