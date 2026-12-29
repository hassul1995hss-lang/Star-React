/* التصنيفات داخل الفئة (شواحن، وصلات…). تُحفظ في الصنف بالحقل sub ولا تدخل في أي حساب. */
export var SUB_DEFAULTS = {
  "إكسسوار": ["شواحن", "وصلات", "سماعات", "سبيكرات", "كفرات", "لصقات حماية", "باور بنك"],
  "جهاز": ["هواتف", "تابلت", "ساعات"],
  "قطع غيار": ["شاشات", "بطاريات", "مداخل شحن"]
};
var EN = {
  "شواحن": "Chargers", "وصلات": "Cables", "سماعات": "Earphones", "سبيكرات": "Speakers", "كفرات": "Cases",
  "لصقات حماية": "Screen protectors", "باور بنك": "Power banks", "هواتف": "Phones", "تابلت": "Tablets",
  "ساعات": "Watches", "شاشات": "Screens", "بطاريات": "Batteries", "مداخل شحن": "Charging ports"
};
export function subLabel(s, en){ return en && EN[s] ? EN[s] : s; }

function norm(x){
  return String(x || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
/* الترتيب مهم: أول قاعدة مطابقة هي المعتمدة */
var RULES = {
  "إكسسوار": [
    ["باور بنك", /باور ?بن[كق]|power ?bank/],
    ["لصقات حماية", /لصق|لزق|حمايه شاشه|زجاج|اسكرين|protector|tempered/],
    ["كفرات", /كفر|جراب|غطا|cover|case/],
    ["وصلات", /وصله|كابل|كيبل|سلك|cable/],
    ["شواحن", /شاحن|راس شحن|charger|adapter/],
    ["سبيكرات", /سبي?ي?كر|مكبر|speaker/],
    ["سماعات", /سماع|ايربود|headset|earphone|airpod|earbud/]
  ],
  "جهاز": [
    ["ساعات", /ساعه|watch/],
    ["تابلت", /تابلت|تاب |ايباد|ipad|tablet|\btab\b/],
    ["هواتف", /هاتف|موبايل|جوال|تلفون|ايفون|iphone|سامسونج|samsung|galaxy|شاومي|xiaomi|redmi|ريدمي|poco|oppo|اوبو|realme|ريلمي|huawei|هواوي|honor|هونر|nokia|نوكيا|infinix|انفنكس|tecno|تكنو|vivo|itel/]
  ],
  "قطع غيار": [
    ["مداخل شحن", /مدخل|سوكت|فلاته شحن|بورده شحن|charging port/],
    ["بطاريات", /بطاري|battery/],
    ["شاشات", /شاشه|lcd|screen|display/]
  ]
};
export function guessSub(name, cat){
  var n = norm(name), r = RULES[cat] || [];
  for (var i = 0; i < r.length; i++) if (r[i][1].test(n)) return r[i][0];
  return "";
}
/* الأسماء الافتراضية + ما أضافه المستخدم على أصنافه */
export function subsFor(cat, inv){
  var out = (SUB_DEFAULTS[cat] || []).slice();
  inv.forEach(function(i){ if (i.cat === cat && i.sub && out.indexOf(i.sub) < 0) out.push(i.sub); });
  return out;
}
