/* الكفالة: تُحفظ في طلب الصيانة نفسه (wdays, wterms, wstart) ولا تدخل في أي حساب مالي. */
export var W_DEFAULT_DAYS = 7;
export var W_PRESETS = [0, 3, 7, 14, 30, 90];
function dn(s){ return Math.floor(Date.UTC(+s.slice(0,4), +s.slice(5,7)-1, +s.slice(8,10)) / 864e5); }
export function wEnd(r){
  var d = new Date((dn(r.wstart) + r.wdays) * 864e5);
  return d.toISOString().slice(0,10);
}
export function hasWarranty(r){ return !!(r && r.status === "delivered" && r.wdays > 0 && r.wstart); }
/* الأيام المتبقية: 0 = تنتهي اليوم، وسالب = منتهية */
export function wLeft(r, today){ return r.wdays - (dn(today) - dn(r.wstart)); }
export function wLabel(days, en){
  if (!days) return en ? "No warranty" : "بدون كفالة";
  var ar = { 3: "3 أيام", 7: "أسبوع", 14: "أسبوعان", 30: "شهر", 90: "3 أشهر" };
  var e = { 3: "3 days", 7: "1 week", 14: "2 weeks", 30: "1 month", 90: "3 months" };
  return (en ? e[days] : ar[days]) || (days + (en ? " days" : " يوماً"));
}
function digits(x){ return String(x || "").replace(/\D/g, "").replace(/^(00)?(961|963)/, "").replace(/^0+/, ""); }
/* كفالات سارية تطابق رقم الهاتف أو IMEI */
export function findActive(rep, phone, imei, today){
  var p = digits(phone), m = String(imei || "").trim().toLowerCase();
  return rep.filter(function(r){
    if (!hasWarranty(r) || wLeft(r, today) < 0) return false;
    return (p.length >= 6 && digits(r.phone) === p) || (m.length >= 5 && String(r.imei || "").trim().toLowerCase() === m);
  });
}
