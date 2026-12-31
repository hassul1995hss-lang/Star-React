/* منطق التحليل الذكي: نوع المنتج من اسمه، مدة البطء حسب الفئة، وتجميع الموديلات. لا يغيّر أي حساب في التطبيق. */
export var SLOW_DAYS = { "إكسسوار": 45, "جهاز": 90, "قطع غيار": 120 };
export function slowDays(cat){ return SLOW_DAYS[cat] || 60; }

function norm(x){
  return String(x || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
/* [العربية، الإنكليزية، النمط] — الترتيب مهم: أول قاعدة مطابقة هي المعتمدة */
var RULES = {
  "إكسسوار": [
    ["باور بنك","Power banks",/باور ?بن[كق]|power ?bank/],
    ["لصقات حماية","Screen protectors",/لصق|لزق|حمايه شاشه|زجاج|اسكرين|protector|tempered/],
    ["كفرات","Cases",/كفر|جراب|غطا|cover|case/],
    ["وصلات","Cables",/وصله|وصلات|كابل|كيبل|سلك|cable/],
    ["شواحن","Chargers",/شاحن|راس شحن|charger|adapter/],
    ["سبيكرات","Speakers",/سبي?ي?كر|مكبر|speaker/],
    ["سماعات","Earphones",/سماع|ايربود|headset|earphone|airpod|earbud/]
  ],
  "جهاز": [
    ["ساعات","Watches",/ساعه|watch/],
    ["تابلت","Tablets",/تابلت|ايباد|ipad|tablet|\btab\b/],
    ["هواتف","Phones",/هاتف|موبايل|جوال|تلفون|ايفون|iphone|سامسونج|samsung|galaxy|شاومي|xiaomi|redmi|ريدمي|poco|oppo|اوبو|realme|ريلمي|huawei|هواوي|honor|هونر|nokia|نوكيا|infinix|انفنكس|tecno|تكنو|vivo|itel/]
  ],
  "قطع غيار": [
    ["مداخل شحن","Charging ports",/مدخل|سوكت|فلاته شحن|بورده شحن|charging port/],
    ["بطاريات","Batteries",/بطاري|battery/],
    ["شاشات","Screens",/شاشه|lcd|screen|display/]
  ]
};
/* ما لا تعرفه القواعد يُجمع حسب أول كلمة من اسمه */
export function typeOf(name, cat){
  var n = norm(name), r = RULES[cat] || [];
  for (var i = 0; i < r.length; i++) if (r[i][2].test(n)) return { key: cat + "|" + r[i][0], ar: r[i][0], en: r[i][1] };
  var w = String(name || "").trim().split(/\s+/)[0] || "—";
  return { key: cat + "|" + norm(w).replace(/^ال/, ""), ar: w, en: w };
}

/* حالة الصنف. manual = المدة التي اختارها المستخدم للراكد، أو 0 للتلقائي حسب الفئة */
export function itemState(o, manual, history){
  var slow = manual ? Math.round(manual / 2) : slowDays(o.cat), dead = manual || slow * 2;
  if (!o.last && o.idle !== null && o.idle < Math.min(30, slow)) return "new";
  if (o.idle === null) { if (history < slow) return "new"; return "dead"; }
  if (o.idle >= dead) return "dead";
  if (o.idle >= slow || (o.cover > 240 && o.cat !== "قطع غيار")) return "slow";
  if (o.sold90 >= 3 && o.cover < 14) return "low";
  return "ok";
}

/* تجميع آخر 90 يوماً حسب النوع. lines: {name,cat,qty,profit} والمرتجع بقيم سالبة */
export function groupTypes(items, lines, history){
  var map = {}, span = Math.max(30, Math.min(90, history));
  function get(name, cat){
    var t = typeOf(name, cat);
    return map[t.key] || (map[t.key] = { key: t.key, ar: t.ar, en: t.en, cat: cat, models: 0, pcs: 0, capital: 0, sold: 0, profit: 0, stalled: 0, low: 0 });
  }
  items.forEach(function(i){
    var g = get(i.name, i.cat);
    if (i.qty > 0) { g.models++; g.pcs += i.qty; g.capital += i.qty * i.cost; /* «واقف» = لم يُبع منذ مدة فئته، لا مجرد كمية زائدة */
      if (i.st === "dead" || (i.st === "slow" && i.idle >= slowDays(i.cat))) g.stalled++; }
    if (i.st === "low" || (i.qty <= 0 && i.sold90 >= 3)) g.low++;
  });
  lines.forEach(function(l){ var g = get(l.name, l.cat); g.sold += l.qty; g.profit += l.profit; });
  return Object.keys(map).map(function(k){
    var g = map[k];
    g.perMonth = Math.max(0, g.sold) * 30 / span;
    g.profitMonth = g.profit * 30 / span;
    g.ret = g.capital > 0 && g.cat !== "قطع غيار" ? g.profitMonth / g.capital : null;
    g.verdict = history < 30 ? "na" : g.low ? "reorder" : g.sold <= 0 ? "still" : (g.stalled && g.stalled * 2 >= g.models) ? "models" : "ok";
    return g;
  }).filter(function(g){ return g.models || g.sold > 0 || g.low; })
    .sort(function(a, b){ return (b.sold - a.sold) || (b.capital - a.capital); });
}
