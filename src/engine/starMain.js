/* eslint-disable */
let __starInitialized = false;

import { typeOf, itemState, groupTypes } from "./smart.js";

import { W_DEFAULT_DAYS, W_PRESETS, wEnd, hasWarranty, wLeft, wLabel, findActive } from "./warranty.js";

export function initStarPOS() {
  if (__starInitialized) return;
  __starInitialized = true;
  const THEMES = window.THEMES;
  const themeGet = window.themeGet;
  const themeResolve = window.themeResolve;
  const applyAppTheme = window.applyAppTheme;
  const StarDB = window.StarDB;

/* ===== قاموس اللغات الشامل ===== */
var I18N = {
  ar: {
    app_title: "محاسبة محل الاتصالات",
    lic_active: "مفعل",
    wk_open: "وضع العامل",
    wk_active: "وضع العامل مفعّل",
    wk_unlock: "فك التقييد",
    tab_sales: "المبيعات",
    tab_inv: "المخزون",
    tab_mnt: "الصيانة",
    tab_rep: "التقارير", sub_rep: "التقارير", sub_stat: "الإحصائيات", sub_ai: "التحليل", lbl_audit_sec: "نوع الجرد", lbl_audit_per: "الفترة",
    tab_notif: "الإشعارات", h2_notifs: "الإشعارات والتنبيهات", hint_notifs: "اضغط على أي إشعار لإخفائه وتأكيد قراءته.", btn_clear_notifs: "مسح الكل", empty_notifs: "لا توجد إشعارات جديدة حالياً",
    tab_stat: "الإحصائيات", tab_ai: "التحليل الذكي", ai_period: "فترة التحليل", ai_dead_th: "اعتبر المادة راكدة بعد", ai_tips: "نصائح مبنية على أرقامك", ai_radar: "رادار المواد الراكدة", ai_f_all: "الكل", ai_f_dead: "راكد", ai_f_slow: "بطيء", ai_f_low: "قارب النفاد", ai_top: "الأكثر جلباً للمال في الفترة", ai_now: "ماذا أفعل الآن", ai_types: "حسب نوع المنتج (آخر 90 يوماً)", ai_ret: "الأفضل لرأس مالك", ai_auto: "تلقائي حسب الفئة", ai_mon: "صافي الربح — آخر 12 شهراً", ai_export: "تصدير للتحليل بالذكاء الاصطناعي", ai_export_hint: "يُنشأ ملف نصي يحتوي التعليمات والبيانات جاهزاً للذكاء الاصطناعي (ChatGPT أو Claude أو Gemini): أرفقه في المحادثة بدل نسخ البيانات ولصقها. لا يتضمن أسماء الزبائن ولا أرقام هواتفهم.",
    ai_share: "مشاركة للذكاء الاصطناعي (ملف نصي)", ai_copy: "نسخ للذكاء الاصطناعي (تعليمات + بيانات)", ai_json: "تحميل ملف JSON", ai_csv_inv: "تحميل CSV: المخزون والراكد", ai_csv_s: "تحميل CSV: كل الحركات", h2_inv_arch: "أرشيف الفواتير", h2_stat_mon: "الأرباح الشهرية", h2_stat_yr: "الأرباح السنوية", h2_stat_top: "أكثر القطع مبيعاً", lbl_stat_year: "السنة", st_top_m: "هذا الشهر", st_top_y: "السنة المختارة", st_top_a: "كل الفترات",
    tab_set: "الإعدادات", sg_g_general: "عام", sg_g_data: "البيانات", sg_g_info: "حول", h_today: "مبيعات اليوم:", h_new: "إحصائيات اليوم", tab_cash: "الكاشير", h2_day_stats: "إحصائيات اليوم", tile_new_s: "بيع · مرتجع · مصروف", tab_home: "الرئيسية", home_s: "بيع ومصاريف ومرتجعات", home_m: "استلام ومتابعة الأجهزة", home_d: "الزبائن والدفعات", home_i: "الأصناف والكميات", home_r: "الأرباح والإحصائيات", home_b: "المحل والنسخ الاحتياطي",
    sg_adv: "ميزات متقدمة", sg_adv_d: "العملة الثانوية وتفعيل الباركود", lbl_barcode_toggle: "تفعيل الباركود", lbl_barcode_toggle_d: "إظهار أو إخفاء ميزة مسح الباركود في المبيعات والمخزون",
    sg_sec: "العملة الثانوية", sg_sec_d: "عرض الفاتورة بعملة ثانية وسعر الصرف",
    lbl_cart_sec: "بالعملة الثانوية",
    lbl_sec_on: "تفعيل العملة الثانوية", lbl_sec_sym: "العملة الثانوية:", lbl_sec_rate: "سعر الصرف: 1 من العملة الرئيسية =",
    desc_sec: "غيّر سعر الصرف متى شئت؛ الفواتير الجديدة تُحفظ بسعر اليوم، وتبقى الفواتير القديمة بسعرها وقت البيع.", btn_sec_save: "حفظ العملة الثانوية",
    lbl_date: "التاريخ",
    st_sales: "المبيعات",
    st_cost: "تكلفة البضاعة",
    st_gross: "الربح الإجمالي",
    st_exp: "المصاريف",
    st_ret: "المرتجعات (مردود)",
    st_dmg: "التالف (تكلفة)",
    btn_sale_tab: "+ عملية بيع",
    btn_exp_tab: "+ مصروف",
    btn_ret_tab: "مرتجع",
    lbl_scan_barcode: "مسح باركود المنتج (Barcode Scanner)",
    ph_scan_barcode: "اضغط هنا أو مرر الماسح الضوئي (قارئ الباركود)...",
    lbl_step1_cat: "1. اختر الفئة أولاً (لتصفية الأصناف):",
    lbl_step2_item: "2. اختر الصنف التابع للفئة:",
    lbl_name_desc: "اسم / تفصيل البيع:",
    ph_name_desc: "اسم الصنف أو وصف الخدمة",
    lbl_stock_avail: "الكمية المتوفرة بالمخزون:",
    opt_no_stock: "— بدون —",
    lbl_cat: "الفئة",
    lbl_ret_type: "نوع المرتجع",
    ret_back: "مرتجع — يعود للمخزون",
    ret_dmg: "تالف — لا يعود للمخزون",
    lbl_invoice_note: "السبب / ملاحظة (اختياري)",
    lbl_ret_inv: "رقم الفاتورة الأصلية (إلزامي) *",
    hint_ret_inv: "أدخل رقم الفاتورة التي بيعت بها القطعة: يتحقق البرنامج من وجود الصنف فيها، ثم يسجّل المرتجع بتاريخ الفاتورة ويُخصم من إيراداتها وأرباحها في ذلك اليوم، ويخرج المبلغ من صندوق اليوم فقط.",
    lbl_price: "سعر البيع",
    lbl_cost_price: "سعر الشراء",
    lbl_qty: "الكمية",
    lbl_min: "الحد الأدنى للتنبيه (اختياري)",
    lbl_amt: "المبلغ",
    lbl_exp_reason: "سبب المصروف",
    ph_exp_reason: "مثال: فاتورة كهرباء، أجرة نقل، شراء أدوات...",
    btn_add: "إضافة للفاتورة +",
    btn_add_ret: "تسجيل المرتجع",
    h2_today_ops: "عمليات اليوم (الوردية الحالية)",
    empty_today: "لا توجد عمليات في هذه الوردية",
    h2_last7: "آخر 7 أيام",
    th_day: "اليوم",
    th_sales: "مبيعات",
    th_exp: "مصاريف",
    th_net: "الصافي",
    th_cat: "الفئة",
    th_ret: "مرتجع",
    th_profit: "ربح",
    th_month: "الشهر",
    st_cap: "إجمالي رأس المال (سعر الجملة × الكمية)",
    st_cap_parts: "رأس مال قطع الغيار (الصيانة)",
    st_cap_rest: "رأس مال باقي المخزون",
    st_cash_cap: "رأس المال النقدي (المبيعات والصيانة)",
    st_stuck_cap: "رأس مال عالق بالديون",
    st_val: "قيمة البيع المتوقعة (مفرق)",
    st_prof: "الربح المتوقع",
    st_cnt: "عدد القطع",
    st_kinds: "عدد الأصناف",
    h2_add_stock: "إضافة قطع للمخزون",
    lbl_item_name: "اسم القطعة",
    ph_item_name: "مثال: شاحن أنكر",
    lbl_whole: "سعر الجملة",
    lbl_retail: "سعر المفرق",
    lbl_barcode: "رمز الباركود (امسحه بالماسح أو اكتبه يدوياً)",
    btn_add_stock: "إضافة للمخزون",
    hint_stock_add: "إذا كانت القطعة موجودة بنفس الاسم والفئة، تُضاف الكمية وتتحدّث الأسعار.",
    h2_curr_stock: "المخزون الحالي",
    empty_stock: "المخزون فارغ",
    h2_dmg: "التالف (خارج المخزون ورأس المال)",
    empty_dmg: "لا يوجد تالف",
    btn_p_d: "يومي",
    btn_p_w: "أسبوعي",
    btn_p_m: "شهري",
    btn_p_y: "سنوي",
    lbl_ref_date: "التاريخ المرجعي (الفترة تُحسب حوله)",
    st_r_net: "صافي الربح للفترة",
    h2_by_cat: "حسب الفئة",
    h2_top_sel: "الأكثر مبيعاً",
    empty_top: "لا توجد مبيعات",
    h2_breakdown: "التفصيل",
    h2_stock_audit: "جرد المخزون الحالي",
    st_r_cap: "رأس المال (جملة)",
    st_r_val: "قيمة المفرق",
    st_r_low: "قاربت على النفاد (≤ 2)",
    st_m_work: "قيد العمل",
    st_m_ready: "جاهزة للتسليم",
    st_m_due: "مستحق عند تسليم الأجهزة الجاهزة",
    btn_m_new: "+ استلام جهاز جديد",
    lbl_m_name: "اسم العميل",
    lbl_m_phone: "رقم الهاتف",
    ph_m_phone: "مثال: 70123456 أو 03123456",
    lbl_m_dev: "الجهاز (الموديل)",
    ph_m_dev: "مثال: Samsung A12",
    lbl_m_imei: "IMEI / الرقم التسلسلي (اختياري)",
    lbl_m_issue: "وصف العطل",
    lbl_m_acc: "ملحقات مستلمة (اختياري)",
    lbl_m_price: "السعر المتفق عليه",
    lbl_m_dep: "العربون المدفوع",
    btn_m_save: "استلام الجهاز",
    btn_cancel: "إلغاء",
    hint_m_dep: "العربون لا يدخل في المبيعات اليومية، وإنما يُحتسب مع السعر النهائي في يوم التسليم.",
    opt_m_act: "النشطة",
    w_tab_dev: "الأجهزة", w_tab_war: "الضمان", w_search: "بحث: اسم، هاتف، جهاز، IMEI، رقم الإيصال", w_on: "السارية", w_off: "المنتهية", w_dur: "مدة الكفالة", w_terms: "شروط الكفالة", w_custom_ph: "عدد الأيام", opt_m_all: "الكل",
    opt_m_rec: "مستلم",
    opt_m_wrk: "قيد الإصلاح",
    opt_m_rdy: "جاهز للتسليم",
    opt_m_del: "مُسلَّم",
    opt_m_unr: "غير قابل للإصلاح",
    ph_m_search: "بحث: اسم، هاتف، جهاز",
    empty_mnt: "لا توجد طلبات",
    lbl_m_fp: "السعر النهائي (شامل العربون)",
    btn_m_confirm_del: "تأكيد التسليم",
    wk_title: "وضع العامل",
    wk_desc: "عند التفعيل يبقى للعامل: تسجيل البيع، واستلام أجهزة الصيانة وتغيير حالتها وتسليمها. وتُخفى النسخ الاحتياطي والتفعيل وضبط المصنع دائماً، ولا يفك التقييد إلا كود المالك.",
    lbl_wk_p1: "أنشئ كود المالك (4 خانات على الأقل)",
    lbl_wk_p2: "أعد كتابة الكود",
    btn_wk_save_pin: "حفظ الكود",
    wk_perms_title: "صلاحيات إضافية للعامل (اختيارية)",
    perm_ret: "تسجيل المرتجعات والتالف",
    perm_exp: "تسجيل المصاريف",
    perm_del: "حذف عمليات البيع وطلبات الصيانة",
    perm_stk: "تعديل المخزون (إضافة وتعديل الكميات والحذف)",
    perm_prf: "رؤية الأرباح والتكلفة وسعر الجملة ورأس المال",
    perm_rep: "فتح تبويب الجرد والتقارير",
    perm_reg: "إغلاق وجرد الصندوق اليومي",
    btn_wk_on: "تفعيل وضع العامل الآن",
    sum_wk_chg: "تغيير كود المالك",
    lbl_wk_old: "الكود الحالي",
    lbl_wk_new: "الكود الجديد",
    btn_wk_chg: "تغيير الكود",
    btn_back: "رجوع",
    wk_dlg_title: "فك وضع العامل",
    lbl_wk_pin: "كود المالك",
    btn_wk_unlock_do: "فك التقييد",
    sum_wk_forgot: "نسيت الكود؟",
    lbl_wk_rec: "رمز الاسترجاع",
    btn_wk_rec_do: "استرجاع",
    h2_shop_profile: "بيانات المحل والفاتورة",
    lbl_shop_name: "اسم المحل / المتجر:",
    lbl_shop_phone: "رقم هاتف المحل:",
    lbl_shop_logo: "لوغو المحل (اختر صورة اللوغو):",
    btn_save_shop_profile: "حفظ بيانات المحل ",
    h2_currency: "عملة البرنامج",
    desc_currency: "اختر العملة قبل بدء التسجيل. تغييرها لاحقاً لا يحوّل المبالغ المسجلة.",
    lbl_curr_symbol: "رمز العملة:",
    btn_save_currency: "حفظ العملة ",
    h2_lang: "لغة التطبيق (Language)",
    lbl_lang: "لغة التطبيق:",
    h2_app_info: "معلومات التطبيق والإصدار",
    lbl_app_name: "اسم البرنامج:",
    lbl_app_ver: "رقم الإصدار (Version):",
    lbl_lic_status: "حالة الترخيص:",
    val_lic_status: "نشط ",
    h2_instant_bk: "النسخ الاحتياطي التلقائي الفوري",
    desc_instant_bk: "يحفظ نسخة في ذاكرة الهاتف بمجلد <b>Download/StarPhoneBackup</b> تلقائياً وفوراً بعد أي عملية بيع، شراء، تعديل مخزون أو صيانة دون الحاجة لجدولة أو تدخل منك.",
    lbl_auto_active: "الحفظ التلقائي بعد كل تعديل: نشط ومفعّل",
    btn_bk_now: "حفظ نسخة إضافية الآن يدوياً",
    lbl_last_bk: "آخر النسخ المحفوظة بالهاتف (اضغط استعادة للرجوع لأي نقطة):",
    h2_sync: "مزامنة ونقل بيانات (جوال / كمبيوتر)",
    desc_sync: "صدّر ملف نسخة احتياطية مشفّرة لحفظ حساباتك أو مشاركتها بين أجهزتك، ثم استوردها عبر «دمج» أو «استبدال».",
    btn_save_file: "تصدير ومشاركة ملف النسخة المشفّرة",
    btn_copy_txt: "نسخ كنص",
    lbl_import: "استيراد أو مزامنة بيانات من جهاز آخر:",
    btn_paste_clip: "لصق النسخة من الحافظة مباشرة",
    lbl_choose_file: "اختر ملف النسخة الاحتياطية (.json):",
    lbl_paste_manual: "أو الصق النص يدوياً هنا:",
    btn_merge: "دمج البيانات (مزامنة)",
    btn_replace: "استبدال شامل",
    hint_merge: "«دمج» يجمع العمليات الناقصة دون حذف ما لديك، ويحدث المخزون حسب آخر تعديل.",
    h2_factory: "ضبط المصنع وإعادة التهيئة",
    btn_factory: "مسح كافة البيانات (ضبط المصنع)",
    msg_factory_confirm: "سيتم مسح كافة المبيعات والمخزون والصيانة نهائياً. هل أنت متأكد؟",
    btn_yes_reset: "نعم، امسح كل شيء",
    btn_edit: "تعديل",
    btn_receipt: "إيصال",
    btn_del: "×",
    txt_profit: "ربح",
    txt_expense: "مصروف",
    txt_ret_back: "مرتجع — عاد للمخزون",
    txt_ret_dmg: "تالف — لم يعد للمخزون",
    txt_pieces: "قطعة",
    txt_available: "المتوفر:",
    btn_register_close: "إغلاق وجرد الصندوق",
    h2_reg_close: "إغلاق وجرد الصندوق وتصفير الوردية",
    desc_reg_close: "عند الإغلاق، يتم أرشفة جرد الوردية وتصفير المبيعات والأرباح الظاهرة بالواجهة لبدء يوم/وردية جديدة من الصفر.",
    reg_sales_total: "إجمالي المبيعات:",
    reg_returns_total: "إجمالي المرتجعات:",
    reg_expenses_total: "إجمالي المصاريف:",
    reg_net_cash: "الصافي المفترض بالصندوق:",
    lbl_actual_cash: "المبلغ الفعلي الموجود بالصندوق (العد اليدوي):",
    btn_save_register: "تأكيد الإغلاق وتصفير العمليات لليوم الجديد",
    h2_reg_archive: "أرشيف إغلاقات الصندوق",
    st_net: "صافي ربح المبيعات اليوم",
    st_mnt_today: "ربح الصيانة اليوم",
    st_tot_today: "الربح الكلي (مبيعات + صيانة)",
    hint_exp_monthly: "يُخصم المصروف من صافي ربح الشهر ويظهر في التقرير الشهري بتاريخه وسببه، ولا يؤثر على ربح اليوم.",
    st_sales_v: "قيمة المبيعات",
    st_mnt_v: "قيمة الصيانة",
    st_s_prof_today: "ربح المبيعات اليوم",
    m_rev: "إيراد الصيانة (اليوم)", m_pcost: "تكلفة القطع (اليوم)", m_prof: "ربح الصيانة (اليوم)",
    sec_g: "جرد عام للمحل", sec_s: "جرد المبيعات", sec_m: "جرد الصيانة",
    stock_audit_g: "الجرد العام للمحل (كل المخزون)", stock_audit_s: "جرد مخزون المبيعات", stock_audit_m: "جرد مخزون الصيانة (قطع الغيار)",
    h2_mnt_detail: "تفصيل أوامر الصيانة المسلّمة", h2_parts_used: "القطع المستخدمة من المخزون",
    lbl_m_pc: "تكلفة إضافية (قطع من خارج المخزون)",
    btn_parts: "قطع من المخزون", lbl_part_item: "اختر قطعة الغيار", parts_add: "إضافة القطعة للجهاز", parts_close: "إغلاق",
    reg_mnt_total: "إيراد الصيانة المقبوض:",
    th_mnt: "صيانة", th_rev: "الإيراد", th_cost: "التكلفة", th_dev: "الجهاز", th_qty: "الكمية",
    st_rev_all: "إجمالي الإيرادات", st_cost_all: "إجمالي التكاليف", st_s_prof: "صافي ربح المبيعات", st_m_prof: "ربح الصيانة", st_tot_net: "صافي ربح المحل الكلي",
    st_m_recv: "أجهزة مستلمة بالفترة", st_m_deliv: "أجهزة مسلّمة بالفترة", st_m_unrep: "غير قابلة للإصلاح",
    txt_invoice: "فاتورة",
    lic_tagline: "نظام متكامل لإدارة المبيعات والمخزون والصيانة والديون",
    pol_title: "سياسة الخصوصية وشروط الاستخدام", pol_agree: "لقد قرأت سياسة الخصوصية وشروط الاستخدام وأوافق عليها.", pol_accept: "أوافق وأتابع", pol_close: "إغلاق", pol_view: "سياسة الخصوصية وشروط الاستخدام",
    sg_look: "المظهر", lbl_mode: "وضع التطبيق:", mode_light: "فاتح", mode_dark: "داكن", mode_auto: "تلقائي", lbl_theme: "الثيم (لون التطبيق):", hint_theme: "يُطبَّق الثيم فوراً ويُحفظ تلقائياً على هذا الجهاز.",
    lic_step1: "اطلب كود التفعيل من المطوّر",
    lic_wa_buy: "للاشتراك أو التجديد: تواصل مع المطوّر",
    lic_wa_hint: "سيتم فتح واتساب برسالة جاهزة تتضمن كود جهازك تلقائياً.",
    lic_step2: "أدخل كود التفعيل",
    lbl_dev_code: "كود هذا الجهاز",
    lbl_act_code: "كود التفعيل",
    ph_act_code: "XXXXX-XXXXX-XXXXX-XXXXX",
    btn_activate: "تفعيل",
    st_d_defer: "ربح مؤجل (يُحتسب عند تجاوز رأس المال)",
    tab_debt: "الديون", st_d_total: "إجمالي الديون المستحقة", st_d_cust: "عدد الزبائن المدينين", st_d_sales: "ديون المبيعات", st_d_mnt: "ديون الصيانة",
    opt_d_all: "كل الديون", opt_d_sale: "ديون المبيعات", opt_d_mnt: "ديون الصيانة", ph_d_search: "بحث: اسم أو رقم",
    lbl_d_showpaid: "إظهار الديون المسددة", btn_d_new: "تسجيل دين يدوي (دين سابق)", lbl_d_payamt: "المبلغ المدفوع الآن", btn_d_payok: "تسجيل الدفعة", btn_d_save: "حفظ",
    lbl_d_name: "اسم الزبون", lbl_d_phone: "رقم الهاتف (للتذكير عبر واتساب)", lbl_d_kind: "نوع الدين", lbl_d_amt: "قيمة الدين", lbl_d_note: "ملاحظة (اختياري)",
    lbl_on_debt: "بيع بالدين / دفع جزئي", lbl_paid_now: "المبلغ المدفوع الآن (اتركه 0 إن كان كامل المبلغ دين)", lbl_remain_debt: "المتبقي دين على الزبون",
    hint_debt_name: "اسم الزبون مطلوب عند تسجيل دين.", lbl_m_pay: "المبلغ المقبوض الآن (الباقي يُسجَّل دين)",
    reg_new_debts: "ديون جديدة (غير مقبوضة):", reg_collected_debts: "ديون محصّلة:",

    sg_about: "حقوق الملكية والتواصل", sg_about_d: "المطوّر والدعم الفني",
    lbl_developer: "المطوّر", lbl_contact_phone: "رقم التواصل",
    about_rights: "© 2026 جميع الحقوق محفوظة للمطوّر. هذا البرنامج ملكية خاصة للمطوّر، ويُمنع نسخه أو توزيعه أو إعادة بيعه أو تعديله دون إذن خطي مسبق.",
    about_hint: "للدعم الفني أو تجديد الاشتراك أو طلب تطوير أو تخصيص البرنامج، تواصل مباشرة مع المطوّر.",
    btn_contact_wa: "تواصل مع المطوّر عبر واتساب",

    h2_cart: "الفاتورة الحالية",
    lbl_cart_total: "الإجمالي",
    ph_cust: "اسم العميل (اختياري)",
    btn_cart_done: "إتمام البيع ",
    btn_cart_clear: "إفراغ",
    btn_inv_pdf: "تصدير فاتورة",
    btn_inv_print: "طباعة",
    ph_part_find: "ابحث عن قطعة غيار...",
    ph_item_find: "🔍 بحث سريع: اكتب أول حرف من اسم الصنف...",
    hint_parts_only: "تظهر هنا قطع الغيار فقط (فئة «قطع غيار» في المخزون).",
    sg_shop: "المحل والفاتورة", sg_shop_d: "الاسم واللوغو وبيانات الفاتورة",
    sg_pref: "التفضيلات", sg_pref_d: "اللغة والعملة والمظهر",
    sg_bk: "النسخ الاحتياطي", sg_bk_d: "حفظ تلقائي واستعادة",
    sg_sync: "النسخ الاحتياطي والمزامنة", sg_sync_d: "تصدير واستيراد ملف نسخة مشفّرة بين الأجهزة",
    sg_app: "التطبيق والترخيص", sg_app_d: "الإصدار وتفعيل الاشتراك",
    sg_danger: "منطقة الخطر", sg_danger_d: "ضبط المصنع ومسح البيانات",
    sg_export: "① تصدير نسخة احتياطية مشفّرة", sg_import: "② استيراد نسخة إلى هذا الجهاز",
    lbl_shop_addr: "العنوان (اختياري):",
    lbl_inv_footer: "رسالة أسفل الفاتورة:",
    lbl_paper: "حجم ورق الطباعة (للطابعة الخارجية):",
    opt_paper_80: "إيصال حراري 80 ملم", opt_paper_58: "إيصال حراري 58 ملم", opt_paper_a4: "طابعة عادية A4",
    msg_factory_hint: "سيتم مسح كافة المبيعات والمخزون والصيانة نهائياً. يُنصح بحفظ نسخة احتياطية قبل المتابعة."
  },
  en: {
    app_title: "Star POS",
    lic_active: "Active",
    wk_open: "Worker Mode",
    wk_active: "Worker Mode Active",
    wk_unlock: "Unlock Restrictions",
    tab_sales: "Sales",
    tab_inv: "Inventory",
    tab_mnt: "Repairs",
    tab_rep: "Reports", sub_rep: "Reports", sub_stat: "Stats", sub_ai: "Analysis", lbl_audit_sec: "Audit Type", lbl_audit_per: "Period",
    tab_notif: "Alerts", h2_notifs: "Notifications & Alerts", hint_notifs: "Tap any notification to dismiss it.", btn_clear_notifs: "Clear All", empty_notifs: "No new notifications right now",
    tab_stat: "Stats", tab_ai: "Smart Analysis", ai_period: "Analysis period", ai_dead_th: "Mark dead after", ai_tips: "Tips from your numbers", ai_radar: "Dead-Stock Radar", ai_f_all: "All", ai_f_dead: "Dead", ai_f_slow: "Slow", ai_f_low: "Running low", ai_top: "Biggest money makers", ai_now: "What to do now", ai_types: "By product type (last 90 days)", ai_ret: "Best for your capital", ai_auto: "Automatic by category", ai_mon: "Net profit — last 12 months", ai_export: "Export for AI analysis", ai_export_hint: "Creates a text file with a ready prompt and your data for AI (ChatGPT, Claude or Gemini): attach it to the chat instead of copy-pasting. No customer names or phone numbers are included.",
    ai_share: "Share for AI (text file)", ai_copy: "Copy for AI (prompt + data)", ai_json: "Download JSON file", ai_csv_inv: "Download CSV: stock & dead items", ai_csv_s: "Download CSV: all transactions", h2_inv_arch: "Invoice Archive", h2_stat_mon: "Monthly Profit", h2_stat_yr: "Yearly Profit", h2_stat_top: "Top Selling Items", lbl_stat_year: "Year", st_top_m: "This month", st_top_y: "Selected year", st_top_a: "All time",
    tab_set: "Settings", sg_g_general: "General", sg_g_data: "Data", sg_g_info: "About", h_today: "Today:", h_new: "Today's stats", tab_cash: "Cashier", h2_day_stats: "Daily stats", tile_new_s: "Sale · Return · Expense", tab_home: "Home", home_s: "Sales, expenses, returns", home_m: "Repair jobs", home_d: "Customers & payments", home_i: "Items & stock", home_r: "Profits & statistics", home_b: "Shop & backups",
    sg_adv: "Advanced Features", sg_adv_d: "Secondary currency & barcode scanner", lbl_barcode_toggle: "Enable Barcode", lbl_barcode_toggle_d: "Show or hide barcode scanning in Sales and Inventory",
    sg_sec: "Secondary Currency", sg_sec_d: "Show invoices in a second currency with exchange rate",
    lbl_cart_sec: "In secondary currency",
    lbl_sec_on: "Enable secondary currency", lbl_sec_sym: "Secondary currency:", lbl_sec_rate: "Exchange rate: 1 of main currency =",
    desc_sec: "Change the rate any time; new invoices are saved at today's rate and old invoices keep the rate used at sale time.", btn_sec_save: "Save secondary currency",
    lbl_date: "Date",
    st_sales: "Sales",
    st_cost: "Cost of Goods",
    st_gross: "Gross Profit",
    st_exp: "Expenses",
    st_ret: "Returns (Refunded)",
    st_dmg: "Damaged (at Cost)",
    btn_sale_tab: "+ Sale",
    btn_exp_tab: "+ Expense",
    btn_ret_tab: "Return",
    lbl_scan_barcode: "Barcode Scanner",
    ph_scan_barcode: "Scan barcode here or press Enter...",
    lbl_step1_cat: "1. Select Category First (to filter items):",
    lbl_step2_item: "2. Select Item from Category:",
    lbl_name_desc: "Item Name / Description:",
    ph_name_desc: "Item name or service description",
    lbl_stock_avail: "Available Stock:",
    opt_no_stock: "— None —",
    lbl_cat: "Category",
    lbl_ret_type: "Return Type",
    ret_back: "Return — Back to Stock",
    ret_dmg: "Damaged — Scrap (No Stock)",
    lbl_invoice_note: "Reason / note (optional)",
    lbl_ret_inv: "Original invoice # (required) *",
    hint_ret_inv: "Enter the invoice the item was sold in: the app checks the item is on it, then records the return on the invoice date, deducts it from that day's revenue and profit, and takes the refund from today's cash only.",
    lbl_price: "Sale Price",
    lbl_cost_price: "Cost Price",
    lbl_qty: "Quantity",
    lbl_min: "Low-stock alert level (optional)",
    lbl_amt: "Amount",
    lbl_exp_reason: "Expense reason",
    ph_exp_reason: "e.g. Electricity bill, transport, supplies...",
    btn_add: "Add to Invoice +",
    btn_add_ret: "Record Return",
    h2_today_ops: "Today's Operations (Current Shift)",
    empty_today: "No transactions in this shift",
    h2_last7: "Last 7 Days",
    th_day: "Date",
    th_sales: "Sales",
    th_exp: "Expenses",
    th_net: "Net",
    th_cat: "Category",
    th_ret: "Returns",
    th_profit: "Profit",
    th_month: "Month",
    st_cap: "Total Capital (Cost × Qty)",
    st_cap_parts: "Spare Parts Capital (Repairs)",
    st_cap_rest: "Other Inventory Capital",
    st_cash_cap: "Cash Capital (Sales & Repairs)",
    st_stuck_cap: "Capital Stuck in Debts",
    st_val: "Expected Retail Value",
    st_prof: "Expected Profit",
    st_cnt: "Total Units",
    st_kinds: "Item Types",
    h2_add_stock: "Add Items to Inventory",
    lbl_item_name: "Item Name",
    ph_item_name: "e.g., Anker Fast Charger",
    lbl_whole: "Wholesale Price",
    lbl_retail: "Retail Price",
    lbl_barcode: "Barcode (Scan or Type)",
    btn_add_stock: "Add to Inventory",
    hint_stock_add: "If the item already exists with the same name & category, quantity is added and prices updated.",
    h2_curr_stock: "Current Inventory",
    empty_stock: "Inventory is empty",
    h2_dmg: "Damaged / Scrap (Excluded from Capital)",
    empty_dmg: "No damaged items",
    btn_p_d: "Daily",
    btn_p_w: "Weekly",
    btn_p_m: "Monthly",
    btn_p_y: "Annual",
    lbl_ref_date: "Reference Date",
    st_r_net: "Net Profit for Period",
    h2_by_cat: "By Category",
    h2_top_sel: "Top Selling",
    empty_top: "No sales recorded",
    h2_breakdown: "Detailed Breakdown",
    h2_stock_audit: "Current Stock Audit",
    st_r_cap: "Capital (Wholesale)",
    st_r_val: "Retail Value",
    st_r_low: "Low Stock (≤ 2)",
    st_m_work: "In Progress",
    st_m_ready: "Ready for Pickup",
    st_m_due: "Amount Due on Ready Devices",
    btn_m_new: "+ Receive New Device",
    lbl_m_name: "Customer Name",
    lbl_m_phone: "Phone Number",
    ph_m_phone: "e.g., 70123456",
    lbl_m_dev: "Device Model",
    ph_m_dev: "e.g., Samsung Galaxy A12",
    lbl_m_imei: "IMEI / Serial Number (Optional)",
    lbl_m_issue: "Issue Description",
    lbl_m_acc: "Received Accessories (Optional)",
    lbl_m_price: "Agreed Price",
    lbl_m_dep: "Deposit Paid",
    btn_m_save: "Receive Device",
    btn_cancel: "Cancel",
    hint_m_dep: "Deposit is not counted in daily sales until device delivery day.",
    opt_m_act: "Active",
    w_tab_dev: "Devices", w_tab_war: "Warranty", w_search: "Search: name, phone, device, IMEI, receipt no.", w_on: "Active", w_off: "Expired", w_dur: "Warranty duration", w_terms: "Warranty terms", w_custom_ph: "Number of days", opt_m_all: "All",
    opt_m_rec: "Received",
    opt_m_wrk: "In Progress",
    opt_m_rdy: "Ready for Pickup",
    opt_m_del: "Delivered",
    opt_m_unr: "Unrepairable",
    ph_m_search: "Search: name, phone, device...",
    empty_mnt: "No repair orders found",
    lbl_m_fp: "Final Price (incl. deposit)",
    btn_m_confirm_del: "Confirm Delivery",
    wk_title: "Worker Mode",
    wk_desc: "When enabled, worker can: record sales, receive and update repairs. Backup, settings, and factory reset are hidden.",
    lbl_wk_p1: "Create Owner PIN (min 4 digits)",
    lbl_wk_p2: "Confirm Owner PIN",
    btn_wk_save_pin: "Save PIN",
    wk_perms_title: "Extra Worker Permissions (Optional)",
    perm_ret: "Record Returns & Damaged",
    perm_exp: "Record Expenses",
    perm_del: "Delete Sales & Repair Orders",
    perm_stk: "Modify Inventory (Add/Edit/Delete)",
    perm_prf: "View Profit, Cost & Capital",
    perm_rep: "View Reports & Inventory Count",
    perm_reg: "Close Daily Register & Shift",
    btn_wk_on: "Enable Worker Mode Now",
    sum_wk_chg: "Change Owner PIN",
    lbl_wk_old: "Current PIN",
    lbl_wk_new: "New PIN",
    btn_wk_chg: "Change PIN",
    btn_back: "Back",
    wk_dlg_title: "Unlock Worker Mode",
    lbl_wk_pin: "Owner PIN",
    btn_wk_unlock_do: "Unlock",
    sum_wk_forgot: "Forgot PIN?",
    lbl_wk_rec: "Recovery Code",
    btn_wk_rec_do: "Recover",
    h2_shop_profile: "Shop & Invoice Details",
    lbl_shop_name: "Shop / Store Name:",
    lbl_shop_phone: "Shop phone:",
    lbl_shop_logo: "Shop Logo (Choose image):",
    btn_save_shop_profile: "Save Shop Details ",
    h2_currency: "App Currency",
    desc_currency: "Choose the currency before recording. Changing it later does not convert existing amounts.",
    lbl_curr_symbol: "Currency Symbol:",
    btn_save_currency: "Save Currency ",
    h2_lang: "Interface Language",
    lbl_lang: "App language:",
    h2_app_info: "Application & Version Info",
    lbl_app_name: "App Name:",
    lbl_app_ver: "Version:",
    lbl_lic_status: "License Status:",
    val_lic_status: "Active ",
    h2_instant_bk: "Instant Automatic Backup",
    desc_instant_bk: "Saves a copy in phone storage at <b>Download/StarPhoneBackup</b> instantly after every sale, purchase, stock update, or repair without scheduling.",
    lbl_auto_active: "Instant auto-save: Active & Running",
    btn_bk_now: "Save Manual Backup Snapshot Now",
    lbl_last_bk: "Recent Snapshots on Device (Click Restore to revert):",
    h2_sync: "Sync & Data Transfer (Mobile / PC)",
    desc_sync: "Export an encrypted backup file to protect your accounts or share between devices, then import via Merge or Replace.",
    btn_save_file: "Export & Share Encrypted Backup",
    btn_copy_txt: "Copy as Text",
    lbl_import: "Import / Sync from Another Device:",
    btn_paste_clip: "Paste Directly from Clipboard",
    lbl_choose_file: "Choose Backup File (.json):",
    lbl_paste_manual: "Or Paste Backup Text Here:",
    btn_merge: "Merge Data (Sync)",
    btn_replace: "Total Replace (Overwrite)",
    hint_merge: "«Merge» adds missing operations without deleting existing data and updates stock to latest.",
    h2_factory: "Factory Reset & Data Wipe",
    btn_factory: "Factory Reset (Wipe All Data)",
    msg_factory_confirm: "All sales, inventory, and repair data will be permanently wiped. Are you sure?",
    btn_yes_reset: "Yes, Wipe Everything",
    btn_edit: "Edit",
    btn_receipt: "Receipt",
    btn_del: "×",
    txt_profit: "Profit",
    txt_expense: "Expense",
    txt_ret_back: "Return — Restocked",
    txt_ret_dmg: "Damaged — Scrapped",
    txt_pieces: "pcs",
    txt_available: "Available:",
    btn_register_close: "Close Register",
    h2_reg_close: "Close Register & Reset Shift",
    desc_reg_close: "Closing register archives current shift and resets active operations and profits to 0 for a new shift.",
    reg_sales_total: "Total Cash Sales:",
    reg_returns_total: "Total Returns:",
    reg_expenses_total: "Total Expenses:",
    reg_net_cash: "Expected Net Cash:",
    lbl_actual_cash: "Actual Cash Count in Drawer:",
    btn_save_register: "Confirm Close & Start New Shift",
    h2_reg_archive: "Register Closures Archive",
    st_net: "Net Sales Profit Today",
    st_mnt_today: "Repair Profit Today",
    st_tot_today: "Total Profit (Sales + Repairs)",
    hint_exp_monthly: "An expense is deducted from the monthly net profit and listed in the monthly report with its date and reason. It does not affect the day's profit.",
    st_sales_v: "Sales Value",
    st_mnt_v: "Repair Value",
    st_s_prof_today: "Sales Profit Today",
    m_rev: "Repair Revenue (Today)", m_pcost: "Parts Cost (Today)", m_prof: "Repair Profit (Today)",
    sec_g: "Shop-wide Audit", sec_s: "Sales Audit", sec_m: "Repairs Audit",
    stock_audit_g: "Shop-wide Stock Audit (All Inventory)", stock_audit_s: "Sales Stock Audit", stock_audit_m: "Repairs Stock Audit (Spare Parts)",
    h2_mnt_detail: "Delivered Repair Orders", h2_parts_used: "Parts Used From Stock",
    lbl_m_pc: "Extra cost (parts not from stock)",
    btn_parts: "Stock Parts", lbl_part_item: "Choose spare part", parts_add: "Add Part to Device", parts_close: "Close",
    reg_mnt_total: "Repair Cash Collected:",
    th_mnt: "Repairs", th_rev: "Revenue", th_cost: "Cost", th_dev: "Device", th_qty: "Qty",
    st_rev_all: "Total Revenue", st_cost_all: "Total Costs", st_s_prof: "Net Sales Profit", st_m_prof: "Repair Profit", st_tot_net: "Total Shop Net Profit",
    st_m_recv: "Devices Received", st_m_deliv: "Devices Delivered", st_m_unrep: "Unrepairable",
    txt_invoice: "Invoice",
    lic_tagline: "A complete system for sales, inventory, repairs and debts",
    pol_title: "Privacy Policy & Terms of Use", pol_agree: "I have read and agree to the Privacy Policy and Terms of Use.", pol_accept: "Agree & Continue", pol_close: "Close", pol_view: "Privacy Policy & Terms of Use",
    sg_look: "Appearance", lbl_mode: "App mode:", mode_light: "Light", mode_dark: "Dark", mode_auto: "Auto", lbl_theme: "Theme (app colors):", hint_theme: "The theme is applied instantly and saved on this device.",
    lic_step1: "Request your activation code",
    lic_wa_buy: "To subscribe or renew: contact the developer",
    lic_wa_hint: "WhatsApp opens with a ready message that includes your device code.",
    lic_step2: "Enter the activation code",
    lbl_dev_code: "This device code",
    lbl_act_code: "Activation code",
    ph_act_code: "XXXXX-XXXXX-XXXXX-XXXXX",
    btn_activate: "Activate",
    st_d_defer: "Deferred profit (counted after capital is recovered)",
    tab_debt: "Debts", st_d_total: "Total Outstanding Debts", st_d_cust: "Customers in Debt", st_d_sales: "Sales Debts", st_d_mnt: "Repair Debts",
    opt_d_all: "All debts", opt_d_sale: "Sales debts", opt_d_mnt: "Repair debts", ph_d_search: "Search: name or phone",
    lbl_d_showpaid: "Show settled debts", btn_d_new: "Add manual debt (previous debt)", lbl_d_payamt: "Amount paid now", btn_d_payok: "Record Payment", btn_d_save: "Save",
    lbl_d_name: "Customer name", lbl_d_phone: "Phone (for WhatsApp reminders)", lbl_d_kind: "Debt type", lbl_d_amt: "Debt amount", lbl_d_note: "Note (optional)",
    lbl_on_debt: "Sell on credit / partial payment", lbl_paid_now: "Amount paid now (leave 0 if fully on credit)", lbl_remain_debt: "Remaining debt",
    hint_debt_name: "Customer name is required to record a debt.", lbl_m_pay: "Amount collected now (rest becomes debt)",
    reg_new_debts: "New debts (not collected):", reg_collected_debts: "Debts collected:",

    sg_about: "Copyright & Contact", sg_about_d: "Developer and support",
    lbl_developer: "Developer", lbl_contact_phone: "Contact number",
    about_rights: "© 2026 All rights reserved by the developer. This software is the private property of the developer. Copying, distributing, reselling or modifying it without prior written permission is prohibited.",
    about_hint: "For support, subscription renewal, or customization requests, contact the developer directly.",
    btn_contact_wa: "Contact Developer on WhatsApp",

    h2_cart: "Current Invoice",
    lbl_cart_total: "Total",
    ph_cust: "Customer name (optional)",
    btn_cart_done: "Complete Sale ",
    btn_cart_clear: "Clear",
    btn_inv_pdf: "Export Invoice",
    btn_inv_print: "Print",
    ph_part_find: "Search spare parts...",
    ph_item_find: "🔍 Quick search: type the first letters of the item...",
    hint_parts_only: "Only spare parts are listed here (inventory category “Spare Parts”).",
    sg_shop: "Shop & Invoice", sg_shop_d: "Name, logo and invoice details",
    sg_pref: "Preferences", sg_pref_d: "Language, currency & theme",
    sg_bk: "Backup", sg_bk_d: "Auto-save & restore",
    sg_sync: "Backup & Sync", sg_sync_d: "Export & import encrypted backup file",
    sg_app: "App & License", sg_app_d: "Version & activation",
    sg_danger: "Danger Zone", sg_danger_d: "Factory reset & data wipe",
    sg_export: "① Export Encrypted Backup", sg_import: "② Import Backup File",
    lbl_shop_addr: "Address (optional):",
    lbl_inv_footer: "Invoice footer message:",
    lbl_paper: "Print paper size (external printer):",
    opt_paper_80: "Thermal receipt 80mm", opt_paper_58: "Thermal receipt 58mm", opt_paper_a4: "Regular printer A4",
    msg_factory_hint: "All sales, inventory and repairs will be permanently erased. Save a backup first."
  }
};

var CATEGORIES_DATA = {
  ar: ["إكسسوار", "جهاز", "شريحة", "بطاقة شحن / رصيد", "قطع غيار", "أخرى", "صيانة"],
  en: ["Accessory", "Device", "SIM Card", "Top-up / Balance", "Spare Parts", "Other", "Repair"]
};

var MS_LANG = {
  ar: {received:"مستلم", working:"قيد الإصلاح", ready:"جاهز للتسليم", delivered:"مُسلَّم", unrep:"غير قابل للإصلاح"},
  en: {received:"Received", working:"In Repair", ready:"Ready for Pickup", delivered:"Delivered", unrep:"Unrepairable"}
};

var currentLang = localStorage.getItem("telecom_lang") || "ar";
function t(k){ return (I18N[currentLang] && I18N[currentLang][k]) || (I18N.ar[k] || k); }

// إعدادات المتجر وهوية الفاتورة
var shopProfile = {
  name: localStorage.getItem("star_shop_name") || "",
  phone: localStorage.getItem("star_shop_phone") || "",
  logo: localStorage.getItem("star_shop_logo") || "",
  addr: localStorage.getItem("star_shop_addr") || "",
  footer: localStorage.getItem("star_inv_footer") || "",
  paper: localStorage.getItem("star_paper") || "80"
};

// عملة البرنامج المحددة فقط
var curSymbol = localStorage.getItem("star_curr_sym") || "$";

var PG={day:20,debt:15,mnt:15,inv:30,reg:15,arch:15,dmg:10}; /* حجم الصفحة الأولى = حجم الزيادة */
var DAY_LIMIT=PG.day, DEBT_LIMIT=PG.debt, MNT_LIMIT=PG.mnt, REG_LIMIT=PG.reg, INVA_LIMIT=PG.arch, DMG_LIMIT=PG.dmg;
function _deb(fn,ms){ var t0=null; return function(){ var a=arguments, th=this; clearTimeout(t0); t0=setTimeout(function(){ fn.apply(th,a); },ms); }; }
function _moreBtn(rest,onclick){
  var mb=document.createElement("button"); mb.className="add sec"; mb.type="button";
  mb.textContent=(isEn()?"Show more (":"عرض المزيد (")+rest+(isEn()?" remaining)":" متبقٍ)");
  mb.onclick=onclick; return mb;
}
var KEY="telecom_acc_v1", data=[], mode="sale", cart=[];
var INV="telecom_inv_v1", inv=[];
try{ data=StarDB.loadArr(KEY); }catch(e){ data=[]; }
try{ inv=StarDB.loadArr(INV); }catch(e){ inv=[]; }
var REPK="telecom_rep_v1", rep=[];
try{ rep=StarDB.loadArr(REPK); }catch(e){ rep=[]; }
var REG_ARCHIVE_KEY = "telecom_reg_closes_v1", regArchive = [];
try{ regArchive=StarDB.loadArr(REG_ARCHIVE_KEY); }catch(e){ regArchive=[]; }
if(!Array.isArray(data)) data=[]; if(!Array.isArray(inv)) inv=[]; if(!Array.isArray(rep)) rep=[]; if(!Array.isArray(regArchive)) regArchive=[];
var DEBTK="star_debts_v1", debts=[];
try{ debts=StarDB.loadArr(DEBTK); }catch(e){ debts=[]; } if(!Array.isArray(debts)) debts=[];

/* الفئات تُخزَّن دائماً بقيمتها العربية (مستقلة عن لغة الواجهة) ويُترجم العرض فقط */
var PARTS = "قطع غيار", REPAIR_CAT = "صيانة";
function normCat(c){ var i=CATEGORIES_DATA.en.indexOf(c); return i>=0?CATEGORIES_DATA.ar[i]:c; }
function catName(c){ var i=CATEGORIES_DATA.ar.indexOf(c); return i>=0?CATEGORIES_DATA[currentLang||"ar"][i]:c; }
function isPart(i){ return i.cat===PARTS; }
/* ترحيل البيانات القديمة: توحيد الفئات + فصل مبيعات الصيانة عن المبيعات */
function migrate(o){
  o.data.forEach(function(e){
    if(e.cat) e.cat=normCat(e.cat);
    if(e.type==="sale" && (e.rid || e.cat===REPAIR_CAT)){ e.type="mnt"; e.cat=REPAIR_CAT; if(!e.parts) e.parts=[]; }
  });
  o.inv.forEach(function(i){ i.cat=normCat(i.cat); if(i.cat===REPAIR_CAT) i.cat=PARTS; });
  o.rep.forEach(function(r){ if(!Array.isArray(r.parts)) r.parts=[]; });
}
migrate({data:data,inv:inv,rep:rep});
function markBackup(){ try{ localStorage.setItem(LB,new Date().toISOString()); }catch(e){} try{ bkInfo(); }catch(e){} }

// توقيت بداية الوردية النشطة الحالية (لتصفير الشاشة عند الإغلاق اليومي)
var currentShiftStart = parseInt(localStorage.getItem("star_current_shift_start")) || 0;

var MS = MS_LANG[currentLang] || MS_LANG.ar;
var WKK="telecom_wk", WK={on:false,perms:{}};
try{ var _w=JSON.parse(localStorage.getItem(WKK)||"null"); if(_w) WK=_w; }catch(e){}

function wkHidePrf(){ return !!(WK.on&&!(WK.perms&&WK.perms.prf)); }
var _stateVer=0, _serCache={}, _dataVer=0;
function saveCol(storeKey, arr){
  try{
    if(StarDB.recOn(storeKey)){ if(StarDB.recSave(storeKey, arr) && storeKey===KEY) _dataVer++; return; }
    var s = JSON.stringify(arr);
    if(_serCache[storeKey] !== s){
      _serCache[storeKey] = s;
      if(storeKey===KEY) _dataVer++;
      StarDB.setItem(storeKey, s);
    }
  }catch(e){}
}
function save(){
  _stateVer++;
  stamp();
  saveCol(KEY, data);
  saveCol(INV, inv);
  saveCol(TOMB, tomb);
  saveCol(REPK, rep);
  saveCol(REG_ARCHIVE_KEY, regArchive);
  saveCol(DEBTK, debts);
  try{ archQueue(); }catch(e){}
}
function today(){ var d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function fmt(n){ return Number(n||0).toLocaleString("en-US",{maximumFractionDigits:2}) + " " + curSymbol; }
function $(id){ return document.getElementById(id); }
/* ===== العملة الثانوية ===== */
var secCfg={on:localStorage.getItem("star_sec_on")==="1", sym:localStorage.getItem("star_sec_sym")||"ل.س", rate:parseFloat(localStorage.getItem("star_sec_rate"))||0, print:localStorage.getItem("star_sec_print")||"both"};
function secOn(){ return secCfg.on && secCfg.rate>0 && secCfg.sym!==curSymbol; }
function secFmt(n,rate){ var r=rate||secCfg.rate, v=Number(n||0)*r; return v.toLocaleString("en-US",{maximumFractionDigits:(r>=50?0:2)})+" "+secCfg.sym; }
function secLine(n,rate){ return secOn()?secFmt(n,rate):""; }
function secBoth(n){ return secOn()?(fmt(n)+" = "+secFmt(n)):fmt(n); }
$("day").value=today();
$("day").onchange=function(){
  DAY_LIMIT=PG.day;
  if(WK&&WK.on){ var td=today(); if($("day").value!==td) $("day").value=td; }
  renderAll();
};
$("day").addEventListener("input",function(){
  if(WK&&WK.on){ var td=today(); if($("day").value!==td){ $("day").value=td; renderAll(); } }
},true);
setInterval(function(){
  if(WK&&WK.on&&$("day")&&$("day").value!==today()) syncWorkerDateLock(false);
},60000);

// تصفية عمليات اليوم: التصفير بعد إغلاق الصندوق يخص "اليوم الحالي" فقط ولا يخفي الأيام السابقة
/* فهرس حسب التاريخ: يُبنى مرة واحدة ويُعاد بناؤه فقط عند تغيّر البيانات (بدل فلترة كل السجلات في كل رسم) */
var _dIdx={ver:-1,len:-1,arr:null,map:null};
function dateIdx(){
  if(_dIdx.map && _dIdx.ver===_stateVer && _dIdx.len===data.length && _dIdx.arr===data) return _dIdx.map;
  var m={}, i, e;
  for(i=0;i<data.length;i++){ e=data[i]; if(!e) continue; (m[e.date]||(m[e.date]=[])).push(e); }
  _dIdx={ver:_stateVer,len:data.length,arr:data,map:m};
  return m;
}
function getActiveShiftData(day){
  var L=dateIdx()[day]||[], cut=(day===today() && currentShiftStart>0)?currentShiftStart:0;
  return cut ? L.filter(function(e){ return !(e.id < cut); }) : L.slice();
}
/* ===== الربح حسب التحصيل (استرداد رأس المال أولاً) =====
   لكل بيع/صيانة بالدين: لا يُحتسب ربح حتى يتجاوز المحصَّل تكلفة البضاعة، ثم يُحتسب الفائض فقط.
   عند البيع يُخصم الربح المؤجل، وعند كل دفعة يُضاف الجزء الذي صار ربحاً فعلياً في يوم القبض. */
var _refCache={ver:-1,dLen:-1,dbLen:-1,mnt:{},sale:{},byRef:{}};
function _ensureRefIdx(){
  if(_refCache.ver===_stateVer && _refCache.dLen===data.length && _refCache.dbLen===debts.length) return _refCache;
  var mnt={}, sale={}, byRef={}, i, x, k, rec, d;
  for(i=0;i<data.length;i++){
    x=data[i];
    if(x.type==="mnt" && !x.adj && x.rid!=null){
      k="r"+x.rid;
      if(!mnt[k]){
        var T=x.price*x.qty, C=x.cost*x.qty;
        mnt[k]={T:T,C:C,PT:T-C,eid:x.id};
      }
    } else if(x.type==="sale"){
      k=x.bid!=null?("b"+x.bid):("s"+x.id);
      rec=sale[k];
      if(!rec){ rec=sale[k]={T:0,C:0,PT:0,eid:x.id}; }
      if(!x.adj){ rec.T+=x.price*x.qty; rec.C+=x.cost*x.qty; rec.PT=rec.T-rec.C; }
    }
  }
  var lineKey={};
  for(i=0;i<data.length;i++){ x=data[i]; if(x.type==="sale"&&!x.adj) lineKey[x.id]=x.bid!=null?("b"+x.bid):("s"+x.id); }
  for(i=0;i<data.length;i++){
    x=data[i]; if(x.type!=="ret"||x.rln==null||x.v!==2) continue; /* المرتجعات القديمة تبقى بحسابها */
    rec=sale[lineKey[x.rln]]; if(!rec) continue;
    rec.T-=(x.orig!=null?x.orig:x.price)*x.qty; rec.C-=x.cost*x.qty; rec.PT=rec.T-rec.C;
  }
  for(i=0;i<debts.length;i++){
    d=debts[i]; if(!d.ref) continue;
    (byRef[d.ref]=byRef[d.ref]||[]).push(d);
  }
  _refCache={ver:_stateVer,dLen:data.length,dbLen:debts.length,mnt:mnt,sale:sale,byRef:byRef};
  return _refCache;
}
function dCalc(d){
  if(!d.ref) return null;
  var idx=_ensureRefIdx();
  return d.kind==="mnt"?(idx.mnt[d.ref]||null):(idx.sale[d.ref]||null);
}
function dRec(f,K){ return f.PT<=0 ? f.PT : Math.min(f.PT,Math.max(0,K-f.C)); }
function profitNow(ref,def){
  var d=dFor(ref)[0]; if(!d) return def;
  var f=dCalc(d); return f?dRec(f,f.T-dRem(d)):def;
}
function debtAdj(ids,o){
  var r={s:0,m:0};
  debts.forEach(function(d){
    var f=dCalc(d); if(!f) return;
    var key=d.kind==="mnt"?"m":"s", P0=f.T-(d.amt-(d.off||0)), R0=dRec(f,P0);
    if(ids[f.eid]) r[key]-=(f.PT-R0);
    var K=P0;
    (d.pays||[]).slice().sort(function(a,b){ return a.id-b.id; }).forEach(function(p){
      var b=dRec(f,K); K+=p.amt; var dl=dRec(f,K)-b, pd=ymd(new Date(p.id));
      if(pd<o.lo||pd>o.hi) return;
      if(o.shift && pd===today() && currentShiftStart>0 && p.id<currentShiftStart) return;
      r[key]+=dl;
    });
  });
  return r;
}
function debtPayDates(lo,hi,sec){
  var out=[];
  debts.forEach(function(d){
    if(!d.ref) return;
    if(sec==="s"&&d.kind==="mnt") return; if(sec==="m"&&d.kind!=="mnt") return;
    (d.pays||[]).forEach(function(p){ var pd=ymd(new Date(p.id)); if(pd>=lo&&pd<=hi) out.push(pd); });
  });
  return out;
}
/* إجمالي الربح المؤجل حالياً (لم يُحصَّل بعد) */
function debtDeferred(){
  var r={s:0,m:0};
  debts.forEach(function(d){
    var f=dCalc(d); if(!f||f.PT<=0) return;
    r[d.kind==="mnt"?"m":"s"]+=f.PT-dRec(f,f.T-dRem(d));
  });
  return r;
}
/* حساب رأس المال النقدي المسترد من المبيعات والصيانة ورأس المال العالق بالديون */
function calcCashAndStuckCapital(){
  var grossSaleCost=0, retCost=0, grossMntCost=0;
  data.forEach(function(e){
    if(e.type==="sale") grossSaleCost+=(e.cost||0)*(e.qty||0);
    else if(e.type==="mnt") grossMntCost+=(e.cost||0)*(e.qty||0);
    else if(e.type==="ret") retCost+=(e.cost||0)*(e.qty||0);
  });
  var netSaleCost=Math.max(0,grossSaleCost-retCost);
  var stuckSale=0, stuckMnt=0, seenRef={};
  debts.forEach(function(d){
    if(!d.ref||seenRef[d.ref]) return;
    seenRef[d.ref]=1;
    var f=dCalc(d); if(!f||f.C<=0) return;
    var R=dRemFor(d.ref); if(R<=0) return;
    var K=Math.max(0,f.T-R);
    var stuck=Math.min(R,Math.max(0,f.C-K));
    if(d.kind==="mnt") stuckMnt+=stuck; else stuckSale+=stuck;
  });
  var cashSale=Math.max(0,netSaleCost-stuckSale);
  var cashMnt=Math.max(0,grossMntCost-stuckMnt);
  return {
    cashSale:cashSale,
    cashMnt:cashMnt,
    cashTotal:cashSale+cashMnt,
    stuckSale:stuckSale,
    stuckMnt:stuckMnt,
    stuckTotal:stuckSale+stuckMnt
  };
}
function spanDays(a,b){ var p=function(v){ var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(v||""); return m?(+m[1])*372+(+m[2]-1)*31+(+m[3]):0; }, x=p(a), y=p(b); return (x&&y)?(y-x+1):999; }
function calc(list,o){
  var s=0,c=0,x=0,rt=0,dm=0,ms=0,mc=0;
  list.forEach(function(e){
    if(e.type==="sale"){ s+=e.price*e.qty; c+=e.cost*e.qty; }
    else if(e.type==="mnt"){ ms+=e.price*e.qty; mc+=e.cost*e.qty; }
    else if(e.type==="ret"){ rt+=e.price*e.qty; c-=e.cost*e.qty; if(e.kind!=="back") dm+=e.cost*e.qty; }
    else if(e.type==="exp") x+=e.amt;
  });
  var aS=0, aM=0;
  if(o){
    var ids={}; list.forEach(function(e){ ids[e.id]=1; });
    var a=debtAdj(ids,o); aS=a.s; aM=a.m;
    if(o.sec==="s") aM=0; else if(o.sec==="m") aS=0;
  }
  var nx=x; if(o && o.lo && o.hi && spanDays(o.lo,o.hi)<28) nx=0; /* المصاريف تُخصم من صافي الشهر لا من ربح اليوم/الأسبوع */
  var g=s-rt-c+aS, n=g-nx, mp=ms-mc+aM;
  return {s:s,rt:rt,c:c,x:x,dm:dm,ms:ms,mc:mc,mp:mp,g:g,n:n,tn:n+mp,adjS:aS,adjM:aM};
}
var _sumC={};
function sums(day){
  var key=_stateVer+"|"+data.length+"|"+debts.length+"|"+currentShiftStart+"|"+today(), c=_sumC[day];
  if(c && c.k===key) return c.v;
  var v=calc(getActiveShiftData(day),{lo:day,hi:day,shift:true});
  _sumC[day]={k:key,v:v}; return v;
}

/* بحث ذكي: تطبيع الحروف العربية + مطابقة بداية الاسم أو بداية أي كلمة فيه */
function normAr(x){
  return String(x==null?"":x).toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g,"")
    .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
}
/* توحيد الباركود: أرقام عربية/فارسية ← إنجليزية، مع حذف المسافات وعلامات الاتجاه المخفية */
function normCode(x){
  return String(x==null?"":x)
    .replace(/[\u0660-\u0669]/g,function(d){ return d.charCodeAt(0)-0x0660; })
    .replace(/[\u06F0-\u06F9]/g,function(d){ return d.charCodeAt(0)-0x06F0; })
    .replace(/[\s\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,"")
    .toLowerCase();
}
function findByBarcode(code){
  var c=normCode(code); if(!c) return null;
  return inv.filter(function(i){ return i.barcode && normCode(i.barcode)===c; })[0]||null;
}
/* هل يوجد باركود أطول يبدأ بنفس الأرقام؟ (حتى لا نختار صنفاً قبل اكتمال الكتابة) */
function longerBarcodeExists(code){
  var c=normCode(code);
  return inv.some(function(i){ var b=normCode(i.barcode); return b.length>c.length && b.indexOf(c)===0; });
}
function smartMatch(name,q){
  q=normAr(q).trim(); if(!q) return true;
  var n=normAr(name);
  if(n.indexOf(q)===0) return true;
  var words=n.split(/[\s\-_\/\.,()]+/);
  var qs=q.split(/\s+/);
  return qs.every(function(w){
    return words.some(function(x){ return x.indexOf(w)===0; });
  });
}
function updateItemsForSelectedCategory(){
  var selectedCat = $("cat") ? $("cat").value : "";
  var stockSel = $("stockSel");
  if(!stockSel) return;

  var currentVal = stockSel.value;
  var findQ = $("itemFind") ? $("itemFind").value.trim() : "";
  var filteredItems = inv.filter(function(item){
    if(selectedCat && item.cat !== selectedCat) return false;
    if(findQ && !smartMatch(item.name,findQ) && !(item.barcode && normCode(item.barcode).indexOf(normCode(findQ))===0)) return false;
    return mode === "ret" || item.qty > 0;
  });

  var h = '<option value="">' + t("opt_no_stock") + '</option>';
  var shownItems = filteredItems, extraN = 0;
  if(!findQ && filteredItems.length > 120){
    shownItems = filteredItems.slice(0,120);
    var curIt = filteredItems.filter(function(i){ return String(i.id) === currentVal; })[0];
    if(curIt && shownItems.indexOf(curIt) < 0) shownItems.push(curIt);
    extraN = filteredItems.length - shownItems.length;
  }
  shownItems.forEach(function(i){
    h += '<option value="' + i.id + '">' + esc(i.name) + ' [' + t("txt_available") + ' ' + i.qty + ']</option>';
  });
  if(extraN > 0) h += '<option value="" disabled>' + (isEn() ? ('… +' + extraN + ' more — type in the search box') : ('… +' + extraN + ' صنف آخر — اكتب في خانة البحث')) + '</option>';

  stockSel.innerHTML = h;
  /* أثناء البحث تظهر النتائج مباشرة كقائمة مفتوحة */
  if(findQ && filteredItems.length) stockSel.size = Math.min(filteredItems.length+1,7);
  else stockSel.removeAttribute("size");

  // إذا كان الصنف المختار سابقاً لا يزال ضمن القائمة المختارة نحافظ عليه
  var exists = filteredItems.some(function(i){ return String(i.id) === currentVal; });
  if(exists) stockSel.value = currentVal;
  else stockSel.value = "";

  /* نتيجة واحدة فقط: اخترها تلقائياً */
  if(findQ && filteredItems.length===1 && stockSel.value!==String(filteredItems[0].id)){
    stockSel.value = String(filteredItems[0].id);
    if(stockSel.onchange) stockSel.onchange();
    return;
  }
  updateStockDisplay();
}
if($("itemFind")) $("itemFind").oninput = _deb(function(){
  /* باركود كامل في خانة البحث: يُختار الصنف حتى لو كان من فئة أخرى */
  var q=$("itemFind").value, m=findByBarcode(q);
  if(m && !longerBarcodeExists(q) && (mode==="ret" || m.qty>0)){ selectByBarcode(m); return; }
  updateItemsForSelectedCategory();
},350);

function updateStockDisplay(){
  var sid=$("stockSel").value;
  var box=$("stockInfoBox"), badge=$("stockBadge"), countTxt=$("stockCountTxt"), hint=$("qtyStockHint");
  if(!sid || mode==="exp"){
    if(box) box.style.display="none";
    if(badge) badge.style.display="none";
    if(hint) hint.textContent="";
    return;
  }
  var it=inv.filter(function(i){return String(i.id)===sid})[0];
  if(it){
    if(box) box.style.display="flex";
    if(badge) badge.style.display="inline-block";
    if(countTxt){
      countTxt.textContent=it.qty + " " + t("txt_pieces");
      countTxt.className=it.qty<=0?"bad":(it.qty<=invMin(it)?"low":"ok");
    }
    if(badge){
      badge.textContent=t("txt_available")+" "+it.qty;
      badge.style.background=it.qty<=0?"rgba(214,60,60,0.15)":(it.qty<=invMin(it)?"rgba(255,107,107,0.15)":"rgba(20,145,90,0.15)");
      badge.style.color=it.qty<=0?"var(--bad)":(it.qty<=invMin(it)?"var(--bad)":"var(--ok)");
    }
    if(hint){
      hint.textContent="("+t("txt_available")+" "+it.qty+")";
      hint.style.color=it.qty<=0?"var(--bad)":(it.qty<=invMin(it)?"var(--bad)":"var(--mut)");
    }
  } else {
    if(box) box.style.display="none";
    if(badge) badge.style.display="none";
    if(hint) hint.textContent="";
  }
}

function setMode(m){
  mode=m;
  $("tSale").className=m==="sale"?"on":"";
  $("tExp").className=m==="exp"?"on":"";
  $("tRet").className=m==="ret"?"on":"";
  $("saleRow").style.display=m!=="exp"?"":"none";
  $("catWrap").style.display=m!=="exp"?"":"none";
  $("expRow").style.display=m==="exp"?"":"none";
  $("retWrap").style.display=m==="ret"?"":"none";
  $("addBtn").textContent=m==="ret"?t("btn_add_ret"):t("btn_add");
  updateItemsForSelectedCategory();
  renderCart();
}
$("tSale").onclick=function(){setMode("sale"); if(typeof focusSaleBarcode==="function") focusSaleBarcode();};
$("tExp").onclick=function(){setMode("exp")};
$("tRet").onclick=function(){setMode("ret")};

// عند تغيير الفئة نقوم بتصفية الأصناف فوراً
$("cat").onchange = function(){
  updateItemsForSelectedCategory();
};

$("stockSel").onchange=function(){
  var it=inv.filter(function(i){return String(i.id)===$("stockSel").value})[0];
  if(it){
    $("name").value=it.name;
    $("price").value=it.retail;
    $("cost").value=it.whole;
    $("stockSel").removeAttribute("size");
  }
  updateStockDisplay();
};

$("addBtn").onclick=function(){
  var name=$("name").value.trim(), day=(WK&&WK.on)?today():($("day").value||today());
  var catVal=$("cat").value, en=(currentLang==="en");

  if(mode==="ret"){
    var p=parseFloat($("price").value), c=parseFloat($("cost").value)||0, q=Math.max(1,parseInt($("qty").value)||1), k=$("kind").value;
    if(isNaN(p)||p<0) p=0; /* السعر يُؤخذ من الفاتورة الأصلية أدناه، فلا نمنع التسجيل بسببه */
    var sid=$("stockSel").value, it=sid?inv.filter(function(i){return String(i.id)===sid})[0]:null;
    var rDate=day, rNote=$("inote").value.trim(), rInv=($("retInv")?$("retInv").value:"").trim(), rLn=null, rMsg="";
    var nm=(name||"").trim(), normN=function(v){ return String(v||"").trim().toLowerCase(); };
    /* رقم الفاتورة إلزامي */
    if(!rInv){
      alert(en?"⚠ The original invoice number is required to record a return.\nEnter it in the “Original invoice #” field.":"⚠ رقم الفاتورة الأصلية إلزامي لتسجيل المرتجع.\nأدخل رقم الفاتورة في حقل «رقم الفاتورة الأصلية».");
      if($("retInv")) $("retInv").focus(); return;
    }
    if(!/^\d+$/.test(rInv)||parseInt(rInv,10)<1){
      alert(en?"⚠ Invalid invoice number. Enter digits only (e.g. 125).":"⚠ رقم الفاتورة غير صالح. أدخل أرقاماً فقط (مثال: 125).");
      if($("retInv")) $("retInv").focus(); return;
    }
    rInv=String(parseInt(rInv,10));
    if(!it&&!nm){
      alert(en?"⚠ Choose the returned item (or type its name) so it can be checked against the invoice.":"⚠ اختر الصنف المُرجَع (أو اكتب اسمه) ليتم التحقق من وجوده في الفاتورة.");
      return;
    }
    var lines=data.filter(function(e){ return e.type==="sale"&&!e.adj&&e.ino!=null&&String(parseInt(e.ino,10))===rInv; });
    if(!lines.length){
      alert(en?("⚠ No invoice with number "+rInv+" was found.\nCheck the number and try again."):("⚠ لا توجد فاتورة بالرقم "+rInv+".\nتأكد من الرقم وحاول مرة أخرى."));
      if($("retInv")) $("retInv").focus(); return;
    }
    /* مقارنة الصنف بأصناف الفاتورة */
    rLn=lines.filter(function(l){ return (it&&l.sid!=null&&l.sid===it.id)||(nm&&normN(l.name)===normN(nm)); })[0]||null;
    if(!rLn){
      var list=lines.map(function(l){ return "• "+l.name+" × "+l.qty; }).join("\n");
      alert(en?("⚠ The item “"+(nm||(it&&it.name)||"")+"” is NOT in invoice #"+rInv+".\nThe return was not recorded.\n\nItems in this invoice:\n"+list):("⚠ الصنف «"+(nm||(it&&it.name)||"")+"» غير موجود في الفاتورة رقم "+rInv+".\nلم يتم تسجيل المرتجع.\n\nأصناف هذه الفاتورة:\n"+list));
      return;
    }
    var doneQ=data.filter(function(e){ return e.type==="ret"&&e.rln===rLn.id; }).reduce(function(a2,e){ return a2+e.qty; },0), leftQ=Math.max(0,rLn.qty-doneQ);
    if(q>leftQ){
      alert(en?("⚠ Cannot return "+q+" of “"+rLn.name+"”.\nSold in the invoice: "+rLn.qty+" · Already returned: "+doneQ+" · Remaining: "+leftQ+"."):("⚠ لا يمكن إرجاع "+q+" من «"+rLn.name+"».\nالمباع في الفاتورة: "+rLn.qty+" · أُرجع سابقاً: "+doneQ+" · المتبقي: "+leftQ+"."));
      return;
    }
    /* نفس سعر وتكلفة البيع الأصلي، وبتاريخ الفاتورة */
    p=rLn.price; c=rLn.cost; rDate=lines[0].date;
    /* الحسم على الفاتورة يوزَّع على أصنافها: يُرجع ما دُفع فعلاً */
    var orig=p, goods=0, disc=0;
    if(rLn.bid) data.forEach(function(e){
      if(e.type!=="sale"||e.bid!==rLn.bid) return;
      if(!e.adj) goods+=e.price*e.qty; else if(e.price<0) disc-=e.price;
    });
    if(disc>0&&goods>0) p=Math.round(orig*Math.max(0,goods-disc)/goods*10000)/10000;
    /* فاتورة بالدين: يُخصم المرتجع من الدين أولاً والباقي يُعاد نقداً */
    var refK=rLn.bid?("b"+rLn.bid):("s"+rLn.id), off=0, offs=[], left=Math.round(p*q*10000)/10000;
    dFor(refK).forEach(function(d){
      var take=Math.min(left,dRem(d)); if(!(take>0)) return;
      d.off=Math.round(((d.off||0)+take)*10000)/10000; d.upd=Date.now();
      offs.push([d.id,take]); off=Math.round((off+take)*10000)/10000; left=Math.round((left-take)*10000)/10000;
    });
    rNote=(en?("Invoice #"+rInv):("فاتورة #"+rInv))+(rNote?" · "+rNote:"");
    rMsg=en?("Return recorded on the invoice date "+rDate+"."):("سُجّل المرتجع بتاريخ الفاتورة "+rDate+".");
    if(off>0) rMsg+=en?(" Deducted from debt: "+fmt(off)+" · Cash back: "+fmt(left)):(" خُصم من الدين: "+fmt(off)+" · يُعاد نقداً: "+fmt(left));
    if(it){ if(k==="back") it.qty+=q; else it.dmg=(it.dmg||0)+q; }
    data.push({id:Date.now(),date:rDate,type:"ret",name:name||catVal,cat:catVal,price:p,cost:c,qty:q,kind:k,note:rNote,sid:it?it.id:null,rino:rInv||undefined,rln:rLn?rLn.id:undefined,orig:orig!==p?orig:undefined,off:off||undefined,offs:offs.length?offs:undefined,v:2,curr:curSymbol});
    if(rMsg){ var tt=document.createElement("div"); tt.textContent=rMsg; tt.style.cssText="position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#0f172a;color:#fff;padding:11px 18px;border-radius:14px;font-size:13px;font-weight:700;z-index:99998;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:88vw;text-align:center"; document.body.appendChild(tt); setTimeout(function(){ tt.remove(); },3200); }
    $("stockSel").value=""; $("inote").value=""; if($("retInv")) $("retInv").value=""; if($("itemFind")){$("itemFind").value="";} updateItemsForSelectedCategory();
  } else if(mode==="sale"){
    /* البيع: إضافة الصنف إلى سلة الفاتورة الحالية (يمكن إضافة عدة أصناف) */
    var p=parseFloat($("price").value), c=parseFloat($("cost").value)||0, q=Math.max(1,parseInt($("qty").value)||1);
    if(isNaN(p)||p<0){ $("price").focus(); return; }
    var sid=$("stockSel").value, it=sid?(inv.filter(function(i){return String(i.id)===sid})[0]||null):null;
    /* اسم مكتوب يدوياً ويطابق صنفاً واحداً بالمخزون: يُربط به ليُخصم ويُنبَّه */
    if(!it&&name){
      var same=inv.filter(function(i){ return normAr(i.name).trim()===normAr(name).trim() && (!catVal||i.cat===catVal); });
      if(same.length===1) it=same[0];
    }
    if(it&&!stockOk(it,q)) return;
    cartAdd({sid:it?it.id:null,name:name||catName(catVal),cat:catVal,price:p,cost:c,qty:q});
    $("stockSel").value="";
    if($("itemFind")){ $("itemFind").value=""; updateItemsForSelectedCategory(); if($("stockSel")) $("stockSel").value=""; }
    ["name","price","cost"].forEach(function(i){$(i).value=""});
    $("qty").value=1;
    updateStockDisplay(); renderCart();
    if($("saleBarcode") && isBarcodeEnabled() && document.body.classList.contains("is-desktop")) $("saleBarcode").focus();
    return;
  } else {
    var a=parseFloat($("amt").value);
    if(isNaN(a)||a<0){ $("amt").focus(); return; }
    data.push({id:Date.now(),date:day,type:"exp",name:name||t("txt_expense"),amt:a,reason:($("expReason").value||"").trim(),curr:curSymbol});
    toast(en?"Expense saved":"تم حفظ المصروف");
  }
  save();
  ["name","price","cost","amt","expReason"].forEach(function(i){$(i).value=""});
  $("qty").value=1;
  renderAll();
};
$("qty").addEventListener("keydown",function(e){
  if(e.key==="Enter" && mode==="sale"){ e.preventDefault(); $("addBtn").click(); }
});

/* إلغاء أثر خصم المرتجع من الدين */
function undoOff(r){
  (r.offs||[]).forEach(function(o){
    var d=debts.filter(function(x){ return x.id===o[0]; })[0]; if(!d) return;
    d.off=Math.max(0,Math.round(((d.off||0)-o[1])*10000)/10000); d.upd=Date.now();
  });
}
/* عند حذف بيع: تُحذف مرتجعاته ويُعكس أثرها على المخزون */
function dropReturns(lines){
  var ids={}; lines.forEach(function(l){ if(l.type==="sale"&&!l.adj) ids[l.id]=1; });
  var R=data.filter(function(x){ return x.type==="ret"&&x.rln!=null&&ids[x.rln]; });
  if(!R.length) return;
  R.forEach(function(r){
    var it=r.sid?inv.filter(function(i){ return i.id===r.sid; })[0]:null;
    if(it){ if(r.kind==="back") it.qty-=r.qty; else it.dmg=Math.max(0,(it.dmg||0)-r.qty); }
    tomb[r.id]=Date.now();
  });
  data=data.filter(function(x){ return R.indexOf(x)<0; });
}

function del(id){
  var confirmMsg = (currentLang==="en") ? "Delete this transaction?" : "حذف هذه العملية؟";
  if(!confirm(confirmMsg)) return;
  var e=data.filter(function(x){return x.id===id})[0];
  if(e&&e.type==="sale"&&!e.bid){ archMarkDel([e]); dropReturns([e]); }
  if(e&&e.type==="ret") undoOff(e);
  if(e&&e.sid){
    var it=inv.filter(function(i){return i.id===e.sid})[0];
    if(it){
      if(e.type==="ret"){
        if(e.kind==="back") it.qty=Math.max(0,it.qty-e.qty);
        else it.dmg=Math.max(0,(it.dmg||0)-e.qty);
      } else it.qty+=e.tk||0;
    }
  }
  data=data.filter(function(x){return x.id!==id});
  dRemove("s"+id);
  tomb[id]=Date.now();
  save();
  renderAll();
}

/* ===================== سلة البيع والفواتير متعددة الأصناف ===================== */
function isEn(){ return currentLang==="en"; }
function saleNote(msg){ toast(msg); }
function cartTotal(){ return cart.reduce(function(a,l){ return a+l.price*l.qty; },0); }
/* تنبيه عند تجاوز الكمية المتوفرة (مع احتساب ما في السلة) */
function stockOk(it,extra){
  var inCart=cart.filter(function(l){ return l.sid===it.id; }).reduce(function(a,l){ return a+l.qty; },0);
  if(inCart+extra<=it.qty) return true;
  var q=Math.max(0,it.qty);
  return confirm(isEn()?("Available stock is only "+q+". Continue?"):("الكمية المتوفرة "+q+" فقط. متابعة؟"));
}
function cartAdd(x){
  var ex=x.sid?cart.filter(function(l){ return l.sid===x.sid && l.price===x.price && l.cost===x.cost; })[0]:null;
  if(ex) ex.qty+=x.qty; else cart.push(x);
  window._cartFlash=ex||x;
}
function renderCart(){
  var card=$("cartCard"); if(!card) return;
  card.style.display=(cart.length && mode==="sale")?"":"none";
  /* الحاسوب: السلة ظاهرة دائماً بجانب الإدخال (التنسيق في app.css) */
  card.classList.toggle("cart-empty", !cart.length);
  card.classList.toggle("cart-off", mode!=="sale");
  var L=$("cartList"); L.innerHTML="";
  cart.forEach(function(l,ix){
    var d=document.createElement("div"); d.className="item"+(l===window._cartFlash?" flash":"");
    d.innerHTML='<div><b>'+esc(l.name)+'</b><small>'+fmt(l.price)+' × '+l.qty+'</small></div>'+
      '<div class="ctl"><button class="qb" data-a="m">−</button><b>'+l.qty+'</b><button class="qb" data-a="p">+</button>'+
      '<b class="ok" style="min-width:70px;text-align:end">'+fmt(l.price*l.qty)+'</b><button class="del" aria-label="Remove">'+ic("x")+'</button></div>';
    d.querySelector('[data-a="m"]').onclick=function(){ if(l.qty>1){ l.qty--; renderCart(); } };
    d.querySelector('[data-a="p"]').onclick=function(){
      var it=l.sid?inv.filter(function(i){ return i.id===l.sid; })[0]:null;
      if(it&&!stockOk(it,1)) return;
      l.qty++; renderCart(); };
    d.querySelector(".del").onclick=function(){ cart.splice(ix,1); renderCart(); };
    L.appendChild(d);
  });
  window._cartFlash=null;
  $("cartTotal").textContent=fmt(cartTotal());
  $("cartTotalSecRow").style.display=secOn()?"":"none"; if(secOn()) $("cartTotalSec").textContent=secFmt(cartTotal());
  $("cartCount").textContent=cart.length?("("+cart.length+")"):"";
  updateDebtBox();
}
function nextInvNo(){
  var n=0; try{ n=parseInt(localStorage.getItem("star_inv_no"))||0; }catch(e){}
  /* بعد استيراد نسخة: نتابع من أعلى رقم موجود حتى لا تتكرر الأرقام */
  data.forEach(function(e){ var v=parseInt(e.ino,10); if(v>n) n=v; });
  n++; try{ localStorage.setItem("star_inv_no",String(n)); }catch(e){}
  return n;
}
function cartCheckout(){
  if(!cart.length) return;
  /* فحص أخير قبل البيع: أي صنف في الفاتورة أكثر من المتوفر */
  var need={}; cart.forEach(function(l){ if(l.sid) need[l.sid]=(need[l.sid]||0)+l.qty; });
  var over=[];
  inv.forEach(function(i){
    if(need[i.id]>i.qty) over.push("• "+i.name+": "+(isEn()?("requested "+need[i.id]+" · available "+Math.max(0,i.qty)):("المطلوب "+need[i.id]+" · المتوفر "+Math.max(0,i.qty))));
  });
  if(over.length && !confirm((isEn()?"Quantity exceeds stock:":"الكمية أكبر من المتوفر بالمخزون:")+"\n"+over.join("\n")+"\n\n"+(isEn()?"Complete the sale anyway?":"إتمام البيع رغم ذلك؟"))) return;
  if(!secOn() || $("cartDebt").checked){ cartCheckoutDo(0); return; }
  var tot=cartTotal(); if(!(tot>0)){ cartCheckoutDo(0); return; }
  payOpen(tot,cartCheckoutDo,false);
}
var payActual=0, payCtx=null;
function payOpen(tot,done,isRepair){
  var en=isEn(); payCtx={tot:tot,done:done};
  $("payT").textContent=en?"Actual amount received":"المقبوض الفعلي";
  $("payTot").textContent=(isRepair?(en?"Amount due now: ":"المستحق الآن: "):(en?"Invoice total: ":"قيمة الفاتورة: "))+fmt(tot)+" = "+secFmt(tot);
  $("payUL").textContent=(en?"Received in ":"المقبوض بـ ")+curSymbol; $("paySL").textContent=(en?"Received in ":"المقبوض بـ ")+secCfg.sym;
  $("payOk").textContent=en?"Confirm with received amount":"تأكيد بالمقبوض الفعلي";
  $("payNo").textContent=en?"Complete as is":"إتمام بدون تعديل"; $("payX").textContent=en?"Cancel":"إلغاء";
  payActual=tot; $("payUsd").value=Math.round(tot*10000)/10000; $("paySec").value=Math.round(tot*secCfg.rate*100)/100; payDiffShow();
  $("payDlg").style.display="flex";
}
function payDiffShow(){
  var tot=payCtx?payCtx.tot:0, adj=payActual-tot, en=isEn(), b=$("payDiff");
  if(Math.abs(adj)<0.00005){ b.textContent=en?"No difference.":"لا يوجد فرق."; b.style.color=""; return; }
  b.textContent=(adj<0?(en?"Discount: ":"الحسم: "):(en?"Extra received: ":"زيادة مقبوضة: "))+Math.abs(adj).toLocaleString("en-US",{maximumFractionDigits:4})+" "+curSymbol+" ("+secFmt(Math.abs(adj))+")";
  b.style.color=adj>0?"var(--ok)":"var(--bad)";
}
$("payUsd").oninput=function(){ var u=parseFloat($("payUsd").value); if(isNaN(u)||u<0){ return; } payActual=u; $("paySec").value=Math.round(u*secCfg.rate*100)/100; payDiffShow(); };
$("paySec").oninput=function(){ var v=parseFloat($("paySec").value); if(isNaN(v)||v<0){ return; } payActual=v/secCfg.rate; $("payUsd").value=Math.round(payActual*10000)/10000; payDiffShow(); };
$("payX").onclick=function(){ $("payDlg").style.display="none"; payCtx=null; };
$("payNo").onclick=function(){ $("payDlg").style.display="none"; var c=payCtx; payCtx=null; if(c) c.done(0); };
$("payOk").onclick=function(){
  var u=parseFloat($("payUsd").value); if(isNaN(u)||u<0||!payCtx){ $("payUsd").focus(); return; }
  var adj=Math.round((payActual-payCtx.tot)*10000)/10000; if(Math.abs(adj)<0.00005) adj=0;
  $("payDlg").style.display="none"; var c=payCtx; payCtx=null; c.done(adj);
};
function cartCheckoutDo(adj){
  var en=isEn(), day=(WK&&WK.on)?today():($("day").value||today()), base=Date.now(), cust=$("cartCust").value.trim(), total=Math.round((cartTotal()+adj)*10000)/10000;
  var onDebt=$("cartDebt").checked, phone=$("cartPhone").value.trim(), rem=onDebt?Math.max(0,remR(total-cartDebtVals().paid)):0;
  if(rem>0 && !cust){ $("cartCust").focus(); saleNote(en?"Customer name is required to record a debt.":"اسم الزبون مطلوب لتسجيل الدين."); return; }
  var no=nextInvNo();
  cart.forEach(function(l,ix){
    var it=l.sid?(inv.filter(function(i){ return i.id===l.sid; })[0]||null):null, tk=0;
    if(it){ tk=Math.min(l.qty,it.qty); it.qty-=tk; }
    data.push({id:base+ix,date:day,type:"sale",name:l.name,cat:l.cat,price:l.price,cost:l.cost,qty:l.qty,sid:it?it.id:null,tk:tk,curr:curSymbol,bid:base,ino:no,cust:cust,sr:secOn()?secCfg.rate:0,ss:secOn()?secCfg.sym:""});
  });
  if(adj!==0) data.push({id:base+cart.length+5,date:day,type:"sale",name:adj<0?(en?"Discount":"حسم"):(en?"Extra received":"زيادة مقبوضة"),cat:adj<0?"حسم":"زيادة مقبوضة",adj:1,price:adj,cost:0,qty:1,sid:null,tk:0,curr:curSymbol,bid:base,ino:no,cust:cust,sr:secOn()?secCfg.rate:0,ss:secOn()?secCfg.sym:""});
  if(rem>0) dAdd({id:base+cart.length+1,cust:cust,phone:phone,kind:"sale",amt:rem,ref:"b"+base,date:day,desc:(en?"Invoice #":"فاتورة #")+no});
  cart=[]; $("cartCust").value=""; cartResetDebt();
  save(); renderAll(); renderCart(); focusSaleBarcode();
  saleNote(en?("Invoice #"+no+" recorded — Total "+secBoth(total)+(rem>0?(" — Debt "+fmt(rem)):"")):("تم تسجيل الفاتورة #"+no+" — الإجمالي "+secBoth(total)+(rem>0?(" — دين "+fmt(rem)):"")));
}
$("cartDone").onclick=cartCheckout;
$("cartClear").onclick=function(){
  if(!cart.length) return;
  if(!confirm(isEn()?"Clear the current invoice?":"إفراغ الفاتورة الحالية؟")) return;
  cart=[]; cartResetDebt(); renderCart();
};

/* ===== فواتير متعددة: فتح أكثر من فاتورة والتنقل بينها ===== */
var MI_KEY="star_open_invs_v1";
var invs=[{n:1,cart:cart,cust:"",debt:false,phone:"",paid:"0",paidSec:"0"}], curI=0, invSeq=1;
function miBlank(n){ return {n:n,cart:[],cust:"",debt:false,phone:"",paid:"0",paidSec:"0"}; }
function miSnap(){ var o=invs[curI]; if(!o) return; o.cart=cart; o.cust=$("cartCust").value; o.debt=$("cartDebt").checked; o.phone=$("cartPhone").value; o.paid=$("cartPaid").value; o.paidSec=$("cartPaidSec").value; }
function miLoad(){ var o=invs[curI]; cart=o.cart; $("cartCust").value=o.cust||""; $("cartDebt").checked=!!o.debt; $("cartPhone").value=o.phone||""; $("cartPaid").value=o.paid||0; $("cartPaidSec").value=o.paidSec||0; }
function miSave(){ try{ miSnap(); if(invs.length===1&&!invs[0].cart.length&&!invs[0].cust){ localStorage.removeItem(MI_KEY); return; }
  localStorage.setItem(MI_KEY,JSON.stringify({cur:curI,seq:invSeq,list:invs.map(function(o){ return {n:o.n,cart:o.cart,cust:o.cust,debt:o.debt,phone:o.phone,paid:o.paid,paidSec:o.paidSec}; })})); }catch(e){} }
function miLabel(o){ return (o.cust&&o.cust.trim())?o.cust.trim():((isEn()?"Invoice ":"فاتورة ")+o.n); }
function miTot(o){ return o.cart.reduce(function(a,l){ return a+l.price*l.qty; },0); }
function miRender(){
  var h=""; invs.forEach(function(o,i){
    h+='<button class="mi-tab'+(i===curI?' on':'')+'" data-i="'+i+'"><span><b>'+esc(miLabel(o))+'</b><small>'+o.cart.length+(isEn()?' items · ':' صنف · ')+fmt(miTot(o))+'</small></span>'+((invs.length>1||o.cart.length)?'<span class="mi-x" data-x="'+i+'" title="'+(isEn()?'Close':'إغلاق')+'">&times;</span>':'')+'</button>';
  });
  $("invTabs").innerHTML=h;
  var a=$("invTabs").querySelector(".on"); if(a&&a.scrollIntoView){ try{ a.scrollIntoView({block:"nearest",inline:"nearest"}); }catch(e){} }
  if(!cart.length) $("cartList").innerHTML='<div class="mi-empty">'+(isEn()?"This invoice is empty — add items from the sale form.":"هذه الفاتورة فارغة — أضف أصنافاً من نموذج البيع.")+'</div>';
}
function miSwitch(i){ if(i===curI||!invs[i]) return; miSnap(); curI=i; miLoad(); renderCart(); }
function miNew(){ miSnap(); invSeq++; invs.push(miBlank(invSeq)); curI=invs.length-1; miLoad(); renderCart(); try{ $("cartCust").focus(); }catch(e){} }
function miClose(i){
  if(i===curI) miSnap(); var o=invs[i]; if(!o) return;
  if(o.cart.length && !confirm(isEn()?"Close this invoice and discard its items?":"إغلاق هذه الفاتورة وحذف أصنافها؟")) return;
  if(invs.length===1){ cart=[]; $("cartCust").value=""; cartResetDebt(); invs[0].cart=cart; invs[0].cust=""; renderCart(); return; }
  invs.splice(i,1); if(i<curI) curI--; else if(i===curI) curI=Math.min(i,invs.length-1);
  miLoad(); renderCart();
}
var _rc0=renderCart;
renderCart=function(){
  _rc0();
  try{ invs[curI].cart=cart; if(mode==="sale"&&invs.length>1) $("cartCard").style.display=""; miRender(); miSave(); }catch(e){}
};
var _cd0=cartCheckoutDo;
cartCheckoutDo=function(adj){
  var had=cart.length; _cd0(adj);
  if(had&&!cart.length){
    if(invs.length>1){ invs.splice(curI,1); curI=Math.min(curI,invs.length-1); miLoad(); renderCart(); }
    else { invs[0]=miBlank(invs[0].n+0); invSeq=Math.max(invSeq,invs[0].n); try{ miSave(); }catch(e){} }
  }
};
$("invBar").addEventListener("click",function(e){
  var x=e.target.closest("[data-x]"); if(x){ e.stopPropagation(); miClose(+x.getAttribute("data-x")); return; }
  var t=e.target.closest(".mi-tab"); if(t){ miSwitch(+t.getAttribute("data-i")); return; }
  if(e.target.closest("#miNew")){ miNew(); }
});
["cartCust","cartPhone","cartPaid","cartPaidSec"].forEach(function(id){ $(id).addEventListener("input",function(){ miSnap(); miRender(); miSave(); }); });
$("cartDebt").addEventListener("change",function(){ miSnap(); miSave(); });
try{ var _sv=JSON.parse(localStorage.getItem(MI_KEY)||"null");
  if(_sv&&_sv.list&&_sv.list.length){ invs=_sv.list; curI=Math.min(_sv.cur||0,invs.length-1); invSeq=Math.max(_sv.seq||0,invs.length); miLoad(); } }catch(e){}
renderCart();



function delInv(bid){
  var L=data.filter(function(x){ return x.bid===bid; });
  if(!L.length) return;
  if(!confirm(isEn()?"Delete this whole invoice?":"حذف هذه الفاتورة بالكامل؟")) return;
  archMarkDel(L.filter(function(x){ return x.type==="sale"; }));
  L.forEach(function(e){
    if(e.sid){ var it=inv.filter(function(i){ return i.id===e.sid; })[0]; if(it) it.qty+=e.tk||0; }
    tomb[e.id]=Date.now();
  });
  dropReturns(L);
  data=data.filter(function(x){ return x.bid!==bid; });
  dRemove("b"+bid);
  save(); renderAll();
}

/* ---------- بيانات الفاتورة ---------- */
function isAdjE(e){ return !!(e.adj||e.cat==="تقريب"); }
function invData(lines){ return invMode(invData0(lines)); }
function invData0(lines){
  lines=lines.filter(function(l){ return !(isAdjE(l)&&l.price>0); }); if(!lines.length) lines=[{id:0,price:0,qty:0,name:"",date:today()}];
  var f=lines[0], d=new Date(f.bid||f.id), tot=0, ref=f.bid?("b"+f.bid):("s"+f.id), ds=dFor(ref);
  lines.forEach(function(l){ tot+=l.price*l.qty; });
  var rem=ds.reduce(function(a,x){ return a+dRem(x); },0);
  return {
    no:f.ino?String(f.ino):String(f.id).slice(-6), date:f.date, time:pad(d.getHours())+":"+pad(d.getMinutes()),
    cust:f.cust||"", curr:f.curr||curSymbol, total:tot, hasDebt:ds.length>0, rem:rem, paid:dRound(Math.max(0,tot-rem-ds.reduce(function(a,x){ return a+(x.off||0); },0))),
    lines:lines.map(function(l){ return {name:(isAdjE(l)?(isEn()?"Discount":"حسم"):l.name),qty:l.qty,price:l.price}; }),
    sec:(f.sr>0&&f.ss&&f.ss!==(f.curr||curSymbol))?{r:f.sr,s:f.ss}:((f.sr===undefined&&secOn())?{r:secCfg.rate,s:secCfg.sym}:null)
  };
}
function invMode(d){
  var m=secCfg.print||"both";
  if(!d.sec||m==="both") return d;
  if(m==="sec"){
    var r=d.sec.r; d.lines=d.lines.map(function(l){ return {name:l.name,qty:l.qty,price:l.price*r}; });
    d.total*=r; d.paid*=r; d.rem*=r; d.curr=d.sec.s;
  }
  d.sec=null; return d;
}
function IV(k){
  var D={title:["فاتورة مبيعات","Sales Invoice"],no:["رقم الفاتورة","Invoice No."],date:["التاريخ","Date"],cust:["العميل","Customer"],
    item:["الصنف","Item"],qty:["الكمية","Qty"],price:["السعر","Price"],total:["المجموع","Total"],grand:["الإجمالي","Grand Total"],
    paid:["المدفوع","Paid"],remain:["المتبقي (دين)","Balance Due"],thanks:["شكراً لتعاملكم معنا","Thank you for your business"],page:["صفحة","Page"],secTot:["بالعملة الثانوية","In Secondary Currency"],rate:["سعر الصرف","Exchange Rate"]};
  return D[k][isEn()?1:0];
}
function num(n){ return Number(n||0).toLocaleString("en-US",{maximumFractionDigits:2}); }
function money(n,c){ return num(n)+" "+c; }

/* ---------- رسم الفاتورة على Canvas (يدعم العربية بشكل صحيح) ---------- */
var INV_W=1240, INV_H=1754, INV_M=80, INV_FONT='"Segoe UI",Tahoma,Arial,"Noto Sans Arabic",sans-serif';
function invCanvas(){
  var c=document.createElement("canvas"); c.width=INV_W; c.height=INV_H;
  var x=c.getContext("2d"); x.fillStyle="#ffffff"; x.fillRect(0,0,INV_W,INV_H);
  x.direction=isEn()?"ltr":"rtl"; x.textBaseline="middle";
  return c;
}
function invText(x,s,px,py,align,size,weight,color){
  x.font=(weight||"400")+" "+size+"px "+INV_FONT; x.fillStyle=color||"#1b2433"; x.textAlign=align; x.fillText(s,px,py);
}
function fitText(x,s,maxW){
  s=String(s); if(x.measureText(s).width<=maxW) return s;
  while(s.length>1 && x.measureText(s+"…").width>maxW) s=s.slice(0,-1);
  return s+"…";
}
function rr(x,x0,y0,w,h,r){
  x.beginPath(); x.moveTo(x0+r,y0); x.arcTo(x0+w,y0,x0+w,y0+h,r); x.arcTo(x0+w,y0+h,x0,y0+h,r);
  x.arcTo(x0,y0+h,x0,y0,r); x.arcTo(x0,y0,x0+w,y0,r); x.closePath();
}
function loadImg(src){
  return new Promise(function(res){
    if(!src) return res(null);
    var im=new Image(); im.onload=function(){ res(im); }; im.onerror=function(){ res(null); }; im.src=src;
  });
}
function paintInvoice(d,logo){
  var rtl=!isEn(), S=rtl?"right":"left", E=rtl?"left":"right";
  var xs=rtl?INV_W-INV_M:INV_M, xe=rtl?INV_M:INV_W-INV_M, cw=INV_W-2*INV_M, PRI="#1d6fe0";
  var pages=[], x=null, y=0;
  function newPage(){ var c=invCanvas(); pages.push(c); x=c.getContext("2d"); }
  function colBox(a,b){ return rtl?[INV_M+(1-b)*cw,INV_M+(1-a)*cw]:[INV_M+a*cw,INV_M+b*cw]; }
  var cols=[[0,0.07],[0.07,0.50],[0.50,0.64],[0.64,0.82],[0.82,1]];
  var heads=["#",IV("item"),IV("qty"),IV("price")+" ("+d.curr+")",IV("total")+" ("+d.curr+")"];
  var RH=68;
  function tableHead(){
    x.fillStyle=PRI; rr(x,INV_M,y,cw,64,12); x.fill();
    cols.forEach(function(c,i){
      var b=colBox(c[0],c[1]);
      if(i===1) invText(x,heads[i],rtl?b[1]-16:b[0]+16,y+32,S,26,"700","#fff");
      else{ x.font="700 24px "+INV_FONT; invText(x,fitText(x,heads[i],b[1]-b[0]-8),(b[0]+b[1])/2,y+32,"center",24,"700","#fff"); }
    });
    y+=64;
  }
  newPage();
  /* الترويسة: لوغو + اسم المحل */
  var lg=0;
  if(logo){
    var ls=130, lx=rtl?xs-ls:xs;
    x.save(); rr(x,lx,80,ls,ls,22); x.clip();
    var sc=Math.max(ls/logo.width,ls/logo.height), iw=logo.width*sc, ih=logo.height*sc;
    x.drawImage(logo,lx+(ls-iw)/2,80+(ls-ih)/2,iw,ih); x.restore(); lg=ls+30;
  }
  var tx=rtl?xs-lg:xs+lg, wMax=cw-lg-360, nm=shopProfile.name||"", fs=54;
  x.font="700 "+fs+"px "+INV_FONT;
  while(fs>32 && x.measureText(nm).width>wMax){ fs-=2; x.font="700 "+fs+"px "+INV_FONT; }
  if(nm) invText(x,fitText(x,nm,wMax),tx,112,S,fs,"700","#0f172a");
  var yy=nm?168:120;
  if(shopProfile.phone){ invText(x,shopProfile.phone,tx,yy,S,28,"400","#64748b"); yy+=40; }
  if(shopProfile.addr){ x.font="400 26px "+INV_FONT; invText(x,fitText(x,shopProfile.addr,wMax),tx,yy,S,26,"400","#64748b"); }
  invText(x,IV("title"),xe,112,E,46,"700",PRI);
  invText(x,IV("no")+": #"+d.no,xe,172,E,30,"600","#0f172a");
  invText(x,d.date+"  "+d.time,xe,214,E,26,"400","#64748b");
  x.fillStyle=PRI; x.fillRect(INV_M,262,cw,4);
  y=300;
  if(d.cust){ invText(x,IV("cust")+": "+d.cust,xs,y+10,S,30,"600","#0f172a"); y+=60; }
  y+=10;
  tableHead();
  d.lines.forEach(function(l,i){
    if(y+RH>INV_H-300){ newPage(); y=100; tableHead(); }
    if(i%2===0){ x.fillStyle="#f4f6fa"; x.fillRect(INV_M,y,cw,RH); }
    var cy=y+RH/2, b;
    b=colBox(0,0.07); invText(x,String(i+1),(b[0]+b[1])/2,cy,"center",24,"400","#64748b");
    b=colBox(0.07,0.5); x.font="500 27px "+INV_FONT; invText(x,fitText(x,l.name,b[1]-b[0]-32),rtl?b[1]-16:b[0]+16,cy,S,27,"500","#1b2433");
    b=colBox(0.5,0.64); invText(x,String(l.qty),(b[0]+b[1])/2,cy,"center",27,"500","#1b2433");
    b=colBox(0.64,0.82); invText(x,num(l.price),(b[0]+b[1])/2,cy,"center",27,"400","#1b2433");
    b=colBox(0.82,1); invText(x,num(l.price*l.qty),(b[0]+b[1])/2,cy,"center",27,"700","#1b2433");
    x.fillStyle="#e2e7ef"; x.fillRect(INV_M,y+RH-1,cw,1);
    y+=RH;
  });
  if(y+(d.hasDebt?340:200)+(d.sec?90:0)>INV_H-200){ newPage(); y=100; }
  y+=30;
  x.fillStyle="#eaf2ff"; rr(x,INV_M,y,cw,100,16); x.fill();
  invText(x,IV("grand"),rtl?xs-30:xs+30,y+50,S,34,"700","#0f172a");
  invText(x,money(d.total,d.curr),rtl?xe+30:xe-30,y+50,E,46,"700",PRI);
  var ry0=y+100;
  if(d.sec){
    ry0+=44;
    invText(x,IV("secTot"),rtl?xs-30:xs+30,ry0,S,30,"600","#0f172a"); invText(x,num(d.total*d.sec.r)+" "+d.sec.s,rtl?xe+30:xe-30,ry0,E,34,"700",PRI);
    ry0+=34; invText(x,IV("rate")+": 1 "+d.curr+" = "+num(d.sec.r)+" "+d.sec.s,INV_W/2,ry0,"center",22,"400","#64748b");
  }
  if(d.hasDebt){
    var ry=ry0+36;
    invText(x,IV("paid"),rtl?xs-30:xs+30,ry,S,30,"600","#0f172a"); invText(x,money(d.paid,d.curr),rtl?xe+30:xe-30,ry,E,30,"600","#0f172a");
    ry+=56;
    invText(x,IV("remain"),rtl?xs-30:xs+30,ry,S,32,"700","#c93232"); invText(x,money(d.rem,d.curr),rtl?xe+30:xe-30,ry,E,36,"700","#c93232");
  }
  var last=pages.length-1;
  pages.forEach(function(c,i){
    var g=c.getContext("2d");
    if(i===last){
      g.fillStyle="#e2e7ef"; g.fillRect(INV_M,INV_H-190,cw,2);
      g.direction=rtl?"rtl":"ltr"; g.textBaseline="middle";
      invText(g,fitText(g,shopProfile.footer||IV("thanks"),cw),INV_W/2,INV_H-140,"center",30,"600","#475569");
    }
    if(pages.length>1){ g.direction=rtl?"rtl":"ltr"; g.textBaseline="middle"; invText(g,IV("page")+" "+(i+1)+" / "+pages.length,INV_W/2,INV_H-70,"center",22,"400","#94a3b8"); }
  });
  return pages;
}

/* ---------- بناء ملف PDF (صفحات JPEG) بدون أي مكتبات خارجية ---------- */
function buildPdf(jp){
  var chunks=[], offs=[], len=0, n=jp.length, PWt=595.28, PHt=841.89;
  function addStr(s){ var b=new Uint8Array(s.length); for(var i=0;i<s.length;i++) b[i]=s.charCodeAt(i)&255; chunks.push(b); len+=b.length; }
  function addBytes(b){ chunks.push(b); len+=b.length; }
  function obj(num,fn){ offs[num]=len; addStr(num+" 0 obj\n"); fn(); addStr("endobj\n"); }
  addStr("%PDF-1.4\n");
  obj(1,function(){ addStr("<< /Type /Catalog /Pages 2 0 R >>\n"); });
  var kids=[]; for(var i=0;i<n;i++) kids.push((3+3*i)+" 0 R");
  obj(2,function(){ addStr("<< /Type /Pages /Kids ["+kids.join(" ")+"] /Count "+n+" >>\n"); });
  jp.forEach(function(p,i){
    var pg=3+3*i, ct=4+3*i, im=5+3*i;
    obj(pg,function(){ addStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+PWt+" "+PHt+"] /Resources << /XObject << /Im0 "+im+" 0 R >> >> /Contents "+ct+" 0 R >>\n"); });
    var cs="q "+PWt+" 0 0 "+PHt+" 0 0 cm /Im0 Do Q";
    obj(ct,function(){ addStr("<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream\n"); });
    obj(im,function(){
      addStr("<< /Type /XObject /Subtype /Image /Width "+p.w+" /Height "+p.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+p.b.length+" >>\nstream\n");
      addBytes(p.b); addStr("\nendstream\n");
    });
  });
  var total=3+3*n, xr=len, s="xref\n0 "+total+"\n0000000000 65535 f \n";
  for(var k=1;k<total;k++) s+=("0000000000"+offs[k]).slice(-10)+" 00000 n \n";
  s+="trailer\n<< /Size "+total+" /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF";
  addStr(s);
  var out=new Uint8Array(len), pos=0; chunks.forEach(function(c){ out.set(c,pos); pos+=c.length; });
  return out;
}
function canvasToJpeg(c){
  var b=atob(c.toDataURL("image/jpeg",0.92).split(",")[1]), u=new Uint8Array(b.length);
  for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i);
  return u;
}
function bytesToB64(u){
  var s="", step=0x8000; for(var i=0;i<u.length;i+=step) s+=String.fromCharCode.apply(null,u.subarray(i,i+step));
  return btoa(s);
}

/* ---------- المنصة والإضافات الأصلية ---------- */
function isElectron(){ return /electron/i.test(navigator.userAgent||"") || !!(window.__TAURI__||window.__TAURI_INTERNALS__); }
function isAndroidApp(){ return !!FS && !isElectron(); }
function plug(n){ try{ return (CAP&&CAP.Plugins&&CAP.Plugins[n])||null; }catch(e){ return null; } }
function isCancel(e){ return !!e && (e.name==="AbortError" || /cancel|dismiss/i.test(String(e.message||e))); }

/* ---------- حفظ الملف في مجلد التنزيلات (احتياطي) ---------- */
function writeBinTry(name,b64){
  var tries=[["Download/StarPhoneInvoices","EXTERNAL_STORAGE","Download/StarPhoneInvoices"],["StarPhoneInvoices","DOCUMENTS","Documents/StarPhoneInvoices"],["StarPhoneInvoices","EXTERNAL","StarPhoneInvoices"]], i=0;
  function go(){
    var tr=tries[i];
    return FS.writeFile({path:tr[0]+"/"+name,data:b64,directory:tr[1],recursive:true}).then(function(){
      return {path:tr[0]+"/"+name,dir:tr[1],where:tr[2]};
    }).catch(function(e){ i++; if(i>=tries.length) throw e; return go(); });
  }
  return go();
}
function downloadOrSave(bytes,name){
  var en=isEn();
  if(isAndroidApp()){
    return askPerm().then(function(){ return writeBinTry(name,bytesToB64(bytes)); }).then(function(r){
      saleNote(en?("Share is unavailable. File saved to "+r.where):("تعذّرت المشاركة المباشرة. حُفظ الملف في "+r.where));
    }).catch(function(){ saleNote(en?"Could not save the file.":"تعذّر حفظ الملف."); });
  }
  try{
    var u=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"})), a=document.createElement("a");
    a.href=u; a.download=name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(u); },4000);
    saleNote(en?("Invoice saved: "+name):("تم حفظ الفاتورة: "+name));
  }catch(e){ saleNote(en?"Could not save the file.":"تعذّر حفظ الملف."); }
  return Promise.resolve();
}

/* ---------- تصدير الفاتورة = نافذة المشاركة مباشرة ---------- */
function webShareOrSave(bytes,name){
  var f=null; try{ f=new File([bytes],name,{type:"application/pdf"}); }catch(e){}
  if(f && !isElectron() && navigator.share && navigator.canShare && navigator.canShare({files:[f]})){
    return navigator.share({files:[f],title:name}).catch(function(e){ if(!isCancel(e)) return downloadOrSave(bytes,name); });
  }
  return downloadOrSave(bytes,name);
}
function sharePdf(bytes,name){
  var en=isEn(), SH=isAndroidApp()?plug("Share"):null;
  if(SH){
    var p="invoices/"+name;
    return FS.writeFile({path:p,data:bytesToB64(bytes),directory:"CACHE",recursive:true})
      .then(function(){ return FS.getUri({path:p,directory:"CACHE"}); })
      .then(function(u){ return SH.share({title:name,dialogTitle:en?"Share invoice":"مشاركة الفاتورة",url:u.uri}); })
      .catch(function(e){ if(isCancel(e)) return; return webShareOrSave(bytes,name); });
  }
  return webShareOrSave(bytes,name);
}
function exportInvoicePdf(d){
  loadImg(shopProfile.logo).then(function(logo){
    var pages=paintInvoice(d,logo);
    var jp=pages.map(function(c){ return {b:canvasToJpeg(c),w:c.width,h:c.height}; });
    return sharePdf(buildPdf(jp),"Invoice-"+d.no+"-"+d.date+".pdf");
  }).catch(function(){ saleNote(isEn()?"PDF creation failed.":"فشل إنشاء ملف PDF."); });
}

/* ---------- الطباعة على طابعة خارجية (إيصال حراري 58/80 ملم أو A4) ---------- */
function receiptHtml(d){
  var en=isEn(), paper=shopProfile.paper||"80", a4=(paper==="a4");
  var w=a4?"186mm":(paper==="58"?"48mm":"72mm"), pg=a4?"A4":(paper==="58"?"58mm":"80mm")+" auto";
  var rows=d.lines.map(function(l){
    return '<tr><td class="n">'+esc(l.name)+'</td><td class="c">'+l.qty+'</td><td class="c">'+num(l.price)+'</td><td class="c b">'+num(l.price*l.qty)+'</td></tr>';
  }).join("");
  return '<!DOCTYPE html><html lang="'+(en?"en":"ar")+'" dir="'+(en?"ltr":"rtl")+'"><head><meta charset="utf-8"><title>'+IV("title")+' #'+esc(d.no)+'</title><style>'+
    '@page{size:'+pg+';margin:'+(a4?"12mm":"0")+'}*{box-sizing:border-box}'+
    'body{margin:0;padding:'+(a4?"0":"3mm")+';width:'+w+';font-family:Tahoma,"Segoe UI",Arial,sans-serif;font-size:'+(a4?"14px":"12px")+';color:#000}'+
    '.c0{text-align:center}.lg{max-height:'+(a4?"28mm":"16mm")+';max-width:'+(a4?"60mm":"40mm")+';margin-bottom:2mm}'+
    'h1{font-size:'+(a4?"22px":"16px")+';margin:0 0 1mm}.m{font-size:'+(a4?"13px":"11px")+';color:#333;margin:0.5mm 0}'+
    'hr{border:0;border-top:1px dashed #000;margin:2.5mm 0}table{width:100%;border-collapse:collapse}'+
    'th{font-size:'+(a4?"13px":"11px")+';border-bottom:1px solid #000;padding:1mm 0;text-align:center}th.n,td.n{text-align:start}'+
    'td{padding:1.2mm 0;vertical-align:top;border-bottom:1px dotted #bbb}.c{text-align:center;white-space:nowrap}.b{font-weight:700}'+
    '.t{display:flex;justify-content:space-between;font-size:'+(a4?"18px":"14px")+';font-weight:700;margin-top:2mm}.f{margin-top:4mm;font-size:'+(a4?"13px":"11px")+'}'+
    '</style></head><body><div class="c0">'+
    (shopProfile.logo?'<img class="lg" src="'+shopProfile.logo+'">':'')+
    (shopProfile.name?'<h1>'+esc(shopProfile.name)+'</h1>':'')+
    (shopProfile.phone?'<div class="m">'+esc(shopProfile.phone)+'</div>':'')+
    (shopProfile.addr?'<div class="m">'+esc(shopProfile.addr)+'</div>':'')+
    '</div><hr><div class="m"><b>'+IV("no")+':</b> #'+esc(d.no)+'</div><div class="m"><b>'+IV("date")+':</b> '+esc(d.date)+' '+esc(d.time)+'</div>'+
    (d.cust?'<div class="m"><b>'+IV("cust")+':</b> '+esc(d.cust)+'</div>':'')+
    '<hr><table><tr><th class="n">'+IV("item")+'</th><th>'+IV("qty")+'</th><th>'+IV("price")+'</th><th>'+IV("total")+'</th></tr>'+rows+'</table>'+
    '<div class="t"><span>'+IV("grand")+'</span><span>'+esc(money(d.total,d.curr))+'</span></div>'+
    (d.sec?'<div class="t" style="margin-top:1mm"><span>'+IV("secTot")+'</span><span>'+esc(num(d.total*d.sec.r)+" "+d.sec.s)+'</span></div><div class="m" style="text-align:center;margin-top:1mm">'+IV("rate")+': 1 '+esc(d.curr)+' = '+esc(num(d.sec.r)+" "+d.sec.s)+'</div>':'')+
    (d.hasDebt?'<div class="m" style="display:flex;justify-content:space-between;margin-top:1.5mm"><span>'+IV("paid")+'</span><b>'+esc(money(d.paid,d.curr))+'</b></div><div class="t" style="font-size:'+(a4?"15px":"12px")+';color:#b00020"><span>'+IV("remain")+'</span><span>'+esc(money(d.rem,d.curr))+'</span></div>':'')+'<hr>'+
    '<div class="c0 f">'+esc(shopProfile.footer||IV("thanks"))+'</div></body></html>';
}
function printInvoice(d){
  var html=receiptHtml(d);
  if(isAndroidApp()){
    /* أندرويد: الطباعة المباشرة تتطلب إضافة طباعة أصلية، وإلا تُفتح مشاركة PDF */
    var P=plug("Printer")||plug("CapacitorPrinter");
    if(P && P.print){
      P.print({content:html}).catch(function(e){ if(!isCancel(e)) exportInvoicePdf(d); });
      return;
    }
    saleNote(isEn()?"Print plugin not installed — opening share instead.":"إضافة الطباعة غير مثبتة — تم فتح المشاركة بدلاً منها.");
    exportInvoicePdf(d); return;
  }
  var f=document.createElement("iframe");
  f.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
  document.body.appendChild(f);
  var w=f.contentWindow; w.document.open(); w.document.write(html); w.document.close();
  setTimeout(function(){
    try{ w.focus(); w.print(); }catch(e){ saleNote(isEn()?"Printing failed. Use Export Invoice.":"تعذّرت الطباعة. استخدم تصدير فاتورة."); }
    setTimeout(function(){ try{ document.body.removeChild(f); }catch(e){} },60000);
  },500);
}


function openWhatsAppMessage(phone, text){
  var p = String(phone||"").replace(/\D/g, "");
  if(p.startsWith("00")) p = p.slice(2);
  if(/^0[3-9]\d{6}$/.test(p)) p = "961" + p.slice(1);
  else if(/^[378]\d{6,7}$/.test(p)) p = "961" + p;
  else if(/^09\d{8}$/.test(p)) p = "963" + p.slice(1);
  
  var enc = encodeURIComponent(text);
  var waUrl = p ? ("https://api.whatsapp.com/send?phone=" + p + "&text=" + enc) : ("https://api.whatsapp.com/send?text=" + enc);
  window.open(waUrl, "_blank");
}

function render(){
  var day=$("day").value||today(), s=sums(day);
  $("sSales").textContent=fmt(s.s);
  $("sCost").textContent=fmt(s.c);
  $("sGross").textContent=fmt(s.g);
  $("sExp").textContent=fmt(s.x);
  $("sRet").textContent=fmt(s.rt);
  $("sDmg").textContent=fmt(s.dm);
  $("sNet").textContent=fmt(s.n);
  $("sNet").className=s.n>=0?"ok":"bad";
  $("sMnt").textContent=fmt(s.mp); $("sMnt").className=s.mp>=0?"ok":"bad";
  if($("sMntV")) $("sMntV").textContent=fmt(s.ms);
  $("sTot").textContent=fmt(s.tn); $("sTot").className=s.tn>=0?"ok":"bad";
  
  var items=getActiveShiftData(day).filter(function(e){return e.type!=="mnt";}).reverse();
  $("list").innerHTML=items.length?"":'<div class="empty">'+t("empty_today")+'</div>';
  
  var shownInv={}, byBid={}, rendered=0, restN=0;
  items.forEach(function(x){ if(x.type==="sale" && x.bid){ (byBid[x.bid]||(byBid[x.bid]=[])).push(x); } });
  items.forEach(function(e){
    var d=document.createElement("div"), cur=e.curr||curSymbol;
    if(e.type==="sale"){
      var key=e.bid?("b"+e.bid):("s"+e.id);
      if(shownInv[key]) return; shownInv[key]=1;
      if(rendered>=DAY_LIMIT){ restN++; return; } rendered++;
      var lines=e.bid?byBid[e.bid].slice().reverse():[e];
      var tot=0, prof=0, h="";
      lines.forEach(function(l){
        tot+=l.price*l.qty; prof+=(l.price-l.cost)*l.qty;
        h+='<div class="invc-l"><span>'+esc(l.name)+' <small>'+esc(catName(l.cat))+'</small></span><span>'+l.qty+' × '+fmt(l.price)+'</span><b>'+fmt(l.price*l.qty)+'</b></div>';
      });
      prof=profitNow(key,prof);
      d.className="invc";
      d.innerHTML='<div class="invc-h"><div><b>'+ic("receipt")+' '+t("txt_invoice")+(e.ino?' #'+e.ino:'')+'</b>'+(e.cust?'<small style="display:block;color:var(--mut)">'+esc(e.cust)+'</small>':'')+'</div>'+
        '<div style="display:flex;align-items:center;gap:8px"><b class="ok">'+fmt(tot)+'</b><button class="del" aria-label="Delete">'+ic("x")+'</button></div></div>'+h+
        (wkHidePrf()?'':'<small style="color:var(--mut)">'+t("txt_profit")+(dFor(key).length?(isEn()?" (collected) ":" (محتسب) "):" ")+fmt(prof)+'</small>')+
        dTag(e.bid?("b"+e.bid):("s"+e.id))+'<div class="invc-a"><button class="inv-btn" data-act="pdf">'+ic("share")+'<span>'+t("btn_inv_pdf")+'</span></button><button class="inv-btn" data-act="print">'+ic("printer")+'<span>'+t("btn_inv_print")+'</span></button></div>';
      d.querySelector(".del").onclick=function(){ if(e.bid) delInv(e.bid); else del(e.id); };
      d.querySelector('[data-act="pdf"]').onclick=function(){ exportInvoicePdf(invData(lines)); };
      d.querySelector('[data-act="print"]').onclick=function(){ printInvoice(invData(lines)); };
      $("list").appendChild(d); return;
    }
    if(rendered>=DAY_LIMIT){ restN++; return; } rendered++;
    d.className="item";
    var left=e.type==="ret"
      ? '<div><b>'+ic("undo")+' '+esc(e.name)+'</b><small>'+(e.kind==="back"?t("txt_ret_back"):t("txt_ret_dmg"))+' · '+e.qty+' × '+fmt(e.price)+(e.note?' · '+esc(e.note):'')+'</small></div><b class="bad">-'+fmt(e.price*e.qty)+'</b>'
      : '<div><b>'+esc(e.name)+'</b><small>'+t("txt_expense")+(e.reason?' · '+esc(e.reason):'')+'</small></div><b class="bad">-'+Number(e.amt||0).toLocaleString("en-US",{maximumFractionDigits:2})+' '+cur+'</b>';
    d.innerHTML=left+'<button class="del" aria-label="Delete">'+ic("x")+'</button>';
    d.querySelector(".del").onclick=function(){del(e.id)};
    $("list").appendChild(d);
  });
  
  if(restN>0) $("list").appendChild(_moreBtn(restN,function(){ DAY_LIMIT+=PG.day; render(); }));
  var h='<tr><th>'+t("th_day")+'</th><th>'+t("th_sales")+'</th><th>'+t("th_exp")+'</th><th>'+t("th_net")+'</th><th>'+t("th_mnt")+'</th></tr>', d0=new Date();
  var dayKeys=[], dayBuckets={}, daySet={};
  for(var i=0;i<7;i++){
    var d=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-i);
    var k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
    dayKeys.push(k); dayBuckets[k]=[]; daySet[k]=1;
  }
  var _di=dateIdx();
  for(var j=0;j<dayKeys.length;j++){ dayBuckets[dayKeys[j]]=_di[dayKeys[j]]||[]; }
  for(var i=0;i<dayKeys.length;i++){
    var k=dayKeys[i];
    var r=calc(dayBuckets[k],{lo:k,hi:k});
    h+='<tr><td>'+k.slice(5)+'</td><td>'+fmt(r.s-r.rt)+'</td><td>'+fmt(r.x)+'</td><td class="'+(r.n>=0?"ok":"bad")+'">'+fmt(r.n)+'</td><td class="'+(r.mp>=0?"ok":"bad")+'">'+fmt(r.mp)+'</td></tr>';
  }
  $("hist").innerHTML=h;
  $("histHint").textContent=isEn()?"Expenses are deducted from the monthly net profit, not from each day.":"المصاريف تُخصم من صافي ربح الشهر وليس من ربح كل يوم.";
}

var repSub = "rep";
function setRepSub(sub){
  repSub = (sub === "stat" || sub === "ai") ? sub : "rep";
  document.querySelectorAll("#repSubTabs button").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-sub") === repSub);
  });
  if($("vRepBody")) $("vRepBody").style.display = (repSub === "rep") ? "" : "none";
  if($("vStat")) $("vStat").style.display = (repSub === "stat") ? "" : "none";
  if($("vAI")) $("vAI").style.display = (repSub === "ai") ? "" : "none";
  if(repSub === "rep") renderRep();
  else if(repSub === "stat"){ try{ renderStats(); }catch(e){} }
  else if(repSub === "ai"){ try{ renderAI(); }catch(e){} }
}
document.querySelectorAll("#repSubTabs button").forEach(function(b){
  b.onclick = function(){ setRepSub(b.getAttribute("data-sub")); };
});

function renderHome(){
  var box=$("vHome"); if(!box) return;
  var en=isEn(), wk=!!WK.on, td=today();
  var put=function(id,v){ var el=$(id); if(el) el.textContent=v; };
  /* وضع العامل: لا مبالغ ولا نسب على الشاشة الرئيسية */
  if($("hSalesRow")) $("hSalesRow").style.display=wk?"none":"";
  /* نفس نطاق شاشة المبيعات: منذ آخر إغلاق للصندوق */
  var shift=getActiveShiftData(td), bills={};
  shift.forEach(function(e){ if(e.type==="sale"&&!e.adj) bills[e.bid||("s"+e.id)]=1; });
  var n=Object.keys(bills).length;
  put("hSalesInfo", wk ? (en?"Sales, expenses, returns":"بيع ومصاريف ومرتجعات") : (en?(n+" invoices today"):("فواتير اليوم: "+n)));
  var trend=$("hTrend"), spark=$("hSpark");
  if(spark) spark.style.display="none";
  if(!wk){
    var cur=sums(td), amount=cur.s-cur.rt;
    put("hSales", fmt(amount));
    var d=new Date(); d.setDate(d.getDate()-1);
    var yd=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
    var r=calc(dateIdx()[yd]||[]), y=r.s-r.rt;
    /* بعد إغلاق الصندوق اليوم تكون الأرقام جزءاً من اليوم فلا تصح المقارنة */
    var closed=currentShiftStart>0 && ymd(new Date(currentShiftStart))===td;
    var p=(y>0&&!closed)?Math.round((amount-y)/y*1000)/10:null;
    trend.style.display=p===null?"none":"";
    if(p!==null){ trend.textContent=(p>=0?"▲ +":"▼ ")+p+"%"; trend.className="hero-trend"+(p<0?" down":""); }
    /* رسم مبيعات آخر 7 أيام (للعرض فقط) */
    if(spark){
      var vals=[];
      for(var i=6;i>0;i--){
        var dd=new Date(); dd.setDate(dd.getDate()-i);
        var c7=calc(dateIdx()[ymd(dd)]||[]); vals.push(Math.max(0,c7.s-c7.rt));
      }
      vals.push(Math.max(0,amount));
      var max=Math.max.apply(null,vals);
      if(max>0){
        spark.style.display="";
        spark.innerHTML=vals.map(function(v){ return '<i style="height:'+Math.max(8,Math.round(v/max*100))+'%"></i>'; }).join("");
      }
    }
  } else { put("hSales",""); trend.textContent=""; trend.style.display="none"; }
  var work=0, ready=0;
  rep.forEach(function(x){ if(x.status==="received"||x.status==="working") work++; else if(x.status==="ready") ready++; });
  put("hMnt", en?(work+" in progress · "+ready+" ready"):("قيد العمل: "+work+" · جاهز: "+ready));
  var due=0; if(!wk) debts.forEach(function(x){ var r=dRem(x); if(r>0) due+=r; });
  put("hDebt", wk ? (en?"Customers & payments":"الزبائن والدفعات") : ((en?"Due: ":"المستحقات: ")+fmt(due)));
  var pcs=0, low=0;
  inv.forEach(function(x){ var q=Number(x.qty||0); pcs+=q; if(q<=invMin(x)) low++; });
  put("hInv", en?(pcs+" pcs · "+low+" alerts"):(pcs+" قطعة · تنبيهات: "+low));
}

function renderAll(){
  renderShopProfile();
  if($("vHome") && $("vHome").style.display!=="none") renderHome();
  var vS=$("vSales"), vD=$("vDebt"), vI=$("vInv"), vM=$("vMnt"), vR=$("vRep"), vN=$("vNotif");
  if(!vS || vS.style.display!=="none"){ render(); updateItemsForSelectedCategory(); renderCart(); }
  if(vD && vD.style.display!=="none") renderDebts();
  if(vI && vI.style.display!=="none") renderInv();
  if(vM && vM.style.display!=="none") renderMnt();
  if(vR && vR.style.display!=="none"){
    if(repSub==="stat"){ try{ renderStats(); }catch(e){} }
    else if(repSub==="ai"){ try{ renderAI(); }catch(e){} }
    else renderRep();
  }
  if(typeof refreshNotifications==="function") refreshNotifications(vN && vN.style.display!=="none");
}

function esc(s){ return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }

function setView(v){
  if(v==="x"){ repSub="stat"; v="r"; }
  else if(v==="a"){ repSub="ai"; v="r"; }
  if(v==="b") settingsMenu();
  else document.body.classList.remove("in-settings-sub");
  document.body.classList.toggle("in-subpage", v==="b"||v==="n"||v==="d");
  document.body.classList.remove("day-stats");
  [["s","vSales","nS"],["m","vMnt","nM"],["d","vDebt","nD"],["i","vInv","nI"],["r","vRep","nR"],["n","vNotif","nN"],["b","vBak","nB"],["h","vHome","nH"]].forEach(function(a){
    $(a[1]).style.display=v===a[0]?"":"none";
    $(a[2]).classList.toggle("on", v===a[0]);
  });
  if($("nN")) $("nN").setAttribute("aria-pressed", v==="n" ? "true" : "false");
  if($("nB")) $("nB").setAttribute("aria-pressed", v==="b" ? "true" : "false");
  if(v==="s" && $("day") && $("day").value!==today()){ $("day").value=today(); $("day").dispatchEvent(new Event("change",{bubbles:true})); }
  if(v==="h") renderHome();
  else if(v==="s"){ render(); updateItemsForSelectedCategory(); renderCart(); }
  else if(v==="d") renderDebts();
  else if(v==="i") renderInv();
  else if(v==="m") renderMnt();
  else if(v==="r") setRepSub(repSub);
  else if(v==="n" && typeof refreshNotifications==="function") refreshNotifications(true);
  try{ window.scrollTo(0,0); }catch(e){}
}
function isBarcodeEnabled(){
  var v=null; try{ v=localStorage.getItem("star_barcode_on"); }catch(e){}
  if(v==="1") return true;
  if(v==="0") return false;
  return !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
}
function applyBarcodeToggle(){
  var on=isBarcodeEnabled();
  document.body.classList.toggle("barcode-on",on);
  var chk=$("chkBarcodeOn");
  if(chk) chk.checked=on;
}
function focusSaleBarcode(){
  var b=$("saleBarcode");
  if(!b||!isBarcodeEnabled()||!document.body.classList.contains("is-desktop")) return;
  setTimeout(function(){ try{ b.focus(); }catch(e){} },30);
}
$("nS").onclick=function(){setView("s"); focusSaleBarcode();};
$("nI").onclick=function(){setView("i")};
$("nM").onclick=function(){setView("m")};
$("nR").onclick=function(){setView("r")};
$("nN").onclick=function(){ if($("vNotif") && $("vNotif").style.display!=="none"){ setView("h"); } else { setView("n"); } };
$("nB").onclick=function(){ setView("b"); };
$("nH").onclick=function(){ setView("h"); };
if($("appTitle")) $("appTitle").onclick=function(){ setView("h"); };
document.querySelectorAll("#vHome [data-go]").forEach(function(b){
  b.addEventListener("click", function(){
    var t=$(b.getAttribute("data-go")); if(!t) return;
    t.click();
    /* بطاقة المبيعات وزرها: صفحة الإحصائيات. بطاقة الكاشير: صفحة البيع */
    if(b.getAttribute("data-go")==="nS" && !b.getAttribute("data-inv")){
      document.body.classList.add("day-stats");
      $("nS").classList.remove("on");
    }
  });
});

$("iAdd").onclick=function(){
  var n=$("iname").value.trim(), q=parseInt($("iqty").value), w=parseFloat($("iwhole").value), r=parseFloat($("iretail").value);
  if(!n){ $("iname").focus(); return; }
  if(isNaN(q)||q<0){ $("iqty").focus(); return; }
  if(isNaN(w)){ $("iwhole").focus(); return; }
  if(isNaN(r)){ $("iretail").focus(); return; }
  var c=$("icat").value, bc=($("ibarcode")?$("ibarcode").value.trim():"");
  var mn=parseInt(($("imin")?$("imin").value:"")); if(isNaN(mn)||mn<0) mn=null;
  var ex=inv.filter(function(i){return (bc&&i.barcode===bc)||(i.name===n&&i.cat===c)})[0];
  var edited=!!ex;
  if(ex){
    ex.qty+=q; ex.whole=w; ex.retail=r; if(bc) ex.barcode=bc;
    if(mn!==null) ex.min=mn;
  } else {
    var ni={id:Date.now(),name:n,cat:c,qty:q,whole:w,retail:r,barcode:bc};
    if(mn!==null) ni.min=mn;
    inv.push(ni);
  }
  save();
  ["iname","iwhole","iretail","ibarcode","imin"].forEach(function(i){var el=$(i);if(el)el.value=""});
  $("iqty").value=1;
  renderAll();
  updateItemsForSelectedCategory();
  toast(edited?(isEn()?"Item updated":"تم تعديل الصنف"):(isEn()?"Item saved":"تم حفظ الصنف"));
};

/* الحد الأدنى للتنبيه: قيمة الصنف إن وُجدت، وإلا 2 (السلوك الافتراضي السابق) */
function invMin(it){ var m=it&&it.min; return (typeof m==="number"&&isFinite(m)&&m>=0)?m:2; }
function stk(id,d){ var it=inv.filter(function(i){return i.id===id})[0]; if(!it) return; it.qty=Math.max(0,it.qty+d); save(); renderAll(); }

/* ===== تعديل صنف في المخزون ===== */
var _invEditId=null;
function invEditBuild(){
  if($("invEditDlg")) return;
  var d=document.createElement("div"); d.id="invEditDlg";
  d.style.cssText="display:none;position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(0,0,0,.5);z-index:56;align-items:center;justify-content:center;padding:16px";
  d.innerHTML='<div class="card" style="width:100%;max-width:420px;margin:0;max-height:90vh;overflow:auto">'
    +'<h2 id="ieT"></h2>'
    +'<label id="ieLn" style="margin-top:0"></label><input id="ieName" autocomplete="off">'
    +'<label id="ieLc"></label><select id="ieCat"></select>'
    +'<div class="row"><div><label id="ieLq"></label><input id="ieQty" type="number" inputmode="numeric" min="0"></div>'
    +'<div id="ieWBox"><label id="ieLw"></label><input id="ieWhole" type="number" inputmode="decimal" min="0"></div>'
    +'<div><label id="ieLr"></label><input id="ieRetail" type="number" inputmode="decimal" min="0"></div></div>'
    +'<label id="ieLm"></label><input id="ieMin" type="number" inputmode="numeric" min="0" placeholder="2">'
    +'<label id="ieLb"></label><input id="ieBc" autocomplete="off">'
    +'<p class="hint" id="ieErr" style="color:var(--bad);display:none"></p>'
    +'<button class="add" id="ieSave"></button>'
    +'<button class="add sec" id="ieCancel"></button></div>';
  document.body.appendChild(d);
  $("ieCancel").onclick=function(){ d.style.display="none"; _invEditId=null; };
  d.addEventListener("click",function(e){ if(e.target===d){ d.style.display="none"; _invEditId=null; } });
  $("ieSave").onclick=invEditSave;
}
function invEdit(id){
  var it=inv.filter(function(i){ return i.id===id; })[0]; if(!it) return;
  invEditBuild(); _invEditId=id;
  var en=isEn();
  $("ieT").textContent=en?"Edit item":"تعديل الصنف";
  $("ieLn").textContent=en?"Item name":"اسم الصنف";
  $("ieLc").textContent=en?"Category":"الفئة";
  $("ieLq").textContent=en?"Quantity":"الكمية";
  $("ieLw").textContent=en?"Cost price":"سعر الجملة";
  $("ieLr").textContent=en?"Retail price":"سعر المفرق";
  $("ieLb").textContent=en?"Barcode (optional)":"الباركود (اختياري)";
  $("ieLm").textContent=en?"Low-stock alert level (optional, default 2)":"الحد الأدنى للتنبيه (اختياري، الافتراضي 2)";
  $("ieSave").textContent=en?"Save changes":"حفظ التعديلات";
  $("ieCancel").textContent=en?"Cancel":"إلغاء";
  var cs=$("ieCat"); cs.innerHTML=$("icat").innerHTML;
  if(!Array.prototype.some.call(cs.options,function(o){ return o.value===it.cat; })){
    var o=document.createElement("option"); o.value=it.cat; o.textContent=catName(it.cat); cs.appendChild(o);
  }
  cs.value=it.cat;
  $("ieName").value=it.name||""; $("ieQty").value=it.qty; $("ieWhole").value=it.whole; $("ieRetail").value=it.retail; $("ieBc").value=it.barcode||""; $("ieMin").value=(it.min===undefined||it.min===null)?"":it.min;
  $("ieWBox").style.display=wkHidePrf()?"none":"";
  $("ieErr").style.display="none";
  $("invEditDlg").style.display="flex";
  setTimeout(function(){ try{ $("ieName").focus(); }catch(e){} },30);
}
function invEditSave(){
  var it=inv.filter(function(i){ return i.id===_invEditId; })[0]; if(!it){ $("invEditDlg").style.display="none"; return; }
  var en=isEn(), err=$("ieErr");
  function bad(msg,el){ err.textContent=msg; err.style.display=""; try{ el.focus(); }catch(e){} }
  var n=$("ieName").value.trim(), q=parseInt($("ieQty").value), r=parseFloat($("ieRetail").value);
  var hideW=wkHidePrf(), w=hideW?it.whole:parseFloat($("ieWhole").value);
  var c=$("ieCat").value, bc=$("ieBc").value.trim();
  if(!n) return bad(en?"Enter the item name":"أدخل اسم الصنف",$("ieName"));
  if(isNaN(q)||q<0) return bad(en?"Invalid quantity":"كمية غير صالحة",$("ieQty"));
  if(isNaN(w)||w<0) return bad(en?"Invalid cost price":"سعر الجملة غير صالح",$("ieWhole"));
  if(isNaN(r)||r<0) return bad(en?"Invalid retail price":"سعر المفرق غير صالح",$("ieRetail"));
  var dup=inv.filter(function(i){ return i.id!==it.id && ((bc&&i.barcode===bc)||(i.name===n&&i.cat===c)); })[0];
  if(dup) return bad(bc&&dup.barcode===bc?(en?"This barcode belongs to another item":"هذا الباركود مستخدم لصنف آخر"):(en?"Another item has the same name and category":"يوجد صنف آخر بنفس الاسم والفئة"),$("ieName"));
  it.name=n; it.cat=c; it.qty=q; it.whole=w; it.retail=r; it.barcode=bc;
  var mn=parseInt($("ieMin").value); if(isNaN(mn)||mn<0) delete it.min; else it.min=mn;
  save();
  $("invEditDlg").style.display="none"; _invEditId=null;
  renderAll(); updateItemsForSelectedCategory();
}
function delItem(id){
  var confirmMsg = (currentLang==="en") ? "Delete this item from inventory?" : "حذف هذه القطعة من المخزون؟";
  if(!confirm(confirmMsg)) return;
  inv=inv.filter(function(i){return i.id!==id});
  tomb[id]=Date.now();
  save();
  renderAll();
  updateItemsForSelectedCategory();
}

var INV_LIMIT=PG.inv, _invT=null;
function renderInv(){
  var cap=0,val=0,cnt=0,capP=0;
  inv.forEach(function(i){ var c=i.qty*i.whole; cap+=c; if(isPart(i)) capP+=c; val+=i.qty*i.retail; cnt+=i.qty; });
  var cs=calcCashAndStuckCapital(), en=isEn();
  $("iCap").textContent=fmt(cap);
  $("iCapP").textContent=fmt(capP);
  $("iCapR").textContent=fmt(cap-capP);
  $("iCashCap").textContent=fmt(cs.cashTotal);
  $("iCashCap").className=cs.cashTotal>0?"ok":"";
  if($("iCashCapSub")){
    $("iCashCapSub").textContent=(cs.cashSale>0||cs.cashMnt>0)
      ? ((en?"Sales: ":"مبيعات: ")+fmt(cs.cashSale)+" · "+(en?"Repairs: ":"صيانة: ")+fmt(cs.cashMnt))
      : "";
  }
  $("iStuckCap").textContent=fmt(cs.stuckTotal);
  $("iStuckCap").className=cs.stuckTotal>0?"bad":"";
  if($("iStuckCapSub")){
    $("iStuckCapSub").textContent=cs.stuckTotal>0
      ? ((en?"Sales: ":"مبيعات: ")+fmt(cs.stuckSale)+" · "+(en?"Repairs: ":"صيانة: ")+fmt(cs.stuckMnt))
      : (en?"No stuck capital":"لا يوجد رأس مال عالق");
  }
  $("iVal").textContent=fmt(val);
  $("iProf").textContent=fmt(val-cap);
  $("iCnt").textContent=num(cnt);
  $("iKinds").textContent=inv.length;
  
  var L=$("iList");
  var q=(($("iSearch")||{}).value||"").trim().toLowerCase();
  var invRows=inv.slice().reverse();
  if(q) invRows=invRows.filter(function(i){ return String(i.name||"").toLowerCase().indexOf(q)>-1||(normCode(q)&&normCode(i.barcode).indexOf(normCode(q))>-1); });
  var invTotal=invRows.length; invRows=invRows.slice(0,INV_LIMIT);
  L.innerHTML=invTotal?"":'<div class="empty">'+t("empty_stock")+'</div>';
  
  invRows.forEach(function(i){
    var d=document.createElement("div"); d.className="item";
    var bcTag = i.barcode ? ' <span style="background:color-mix(in srgb,var(--pri) 14%,transparent);color:var(--pri);padding:1px 6px;border-radius:4px;font-size:11px;font-family:monospace">#'+esc(i.barcode)+'</span>' : '';
    var wholeTxt = (currentLang==="en") ? "Cost " : "جملة ";
    var retailTxt = (currentLang==="en") ? "Retail " : "مفرق ";
    var dmgTxt = (currentLang==="en") ? "Scrap " : "تالف ";
    d.innerHTML='<div><b>'+esc(i.name)+bcTag+'</b><small>'+esc(catName(i.cat))+(wkHidePrf()?'':' · '+wholeTxt+fmt(i.whole))+' · '+retailTxt+fmt(i.retail)+(i.dmg?' · '+dmgTxt+i.dmg:'')+'</small></div>'
      +'<div class="ctl ib-ctl"><span class="ib-qty'+(i.qty<=invMin(i)?" low":"")+'" title="'+(isEn()?"Quantity":"الكمية")+'">'+i.qty+'</span><button type="button" class="ib-edit" data-edit="1" aria-label="'+(isEn()?"Edit":"تعديل")+'">'+ic("edit")+'</button><button type="button" class="del ib-del" aria-label="Delete">'+ic("trash")+'</button></div>';
    d.querySelector("[data-edit]").onclick=function(){ invEdit(i.id); };
    d.querySelector(".del").onclick=function(){ delItem(i.id); };
    L.appendChild(d);
  });
  if(invTotal>invRows.length){
    var mb=document.createElement("button"); mb.className="add sec"; mb.type="button";
    mb.textContent=(isEn()?"Show more (":"عرض المزيد (")+(invTotal-invRows.length)+(isEn()?" remaining)":" متبقٍ)");
    mb.onclick=function(){ INV_LIMIT+=PG.inv; renderInv(); };
    L.appendChild(mb);
  }
  
  var dl=data.filter(function(e){return e.type==="ret"&&e.kind==="dmg"}), dt=0, D=$("dList");
  dl.forEach(function(e){ dt+=e.cost*e.qty; });
  $("dTot").textContent=dl.length?"— "+fmt(dt):"";
  D.innerHTML=dl.length?"":'<div class="empty">'+t("empty_dmg")+'</div>';
  var dlAll=dl.slice().reverse(), dlRest=Math.max(0,dlAll.length-DMG_LIMIT);
  dlAll.slice(0,DMG_LIMIT).forEach(function(e){
    var r=document.createElement("div"); r.className="item";
    r.innerHTML='<div><b>'+esc(e.name)+'</b><small>'+e.date+' · '+e.qty+(e.note?' · '+esc(e.note):'')+'</small></div><b class="bad">'+fmt(e.cost*e.qty)+'</b>';
    D.appendChild(r);
  });
  if(dlRest>0) D.appendChild(_moreBtn(dlRest,function(){ DMG_LIMIT+=PG.dmg; renderInv(); }));
}

(function(){ var si=$("iSearch"); if(si) si.oninput=function(){ clearTimeout(_invT); _invT=setTimeout(function(){ INV_LIMIT=PG.inv; renderInv(); },200); }; })();
var per="m";
$("rday").value=today();
function ymd(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function range(p,ref){
  var r=ref.split("-"), y=+r[0], m=+r[1]-1, d=+r[2], a, b;
  if(p==="d"){ a=new Date(y,m,d); b=a; }
  else if(p==="w"){ var off=(new Date(y,m,d).getDay()+1)%7; a=new Date(y,m,d-off); b=new Date(y,m,d-off+6); }
  else if(p==="m"){ a=new Date(y,m,1); b=new Date(y,m+1,0); }
  else { a=new Date(y,0,1); b=new Date(y,11,31); }
  return [ymd(a),ymd(b)];
}
var sec="g";
function sCard(l,v,c,net){ return '<div class="stat'+(net?' net':'')+'"><small>'+l+'</small><b class="'+(c||'')+'">'+v+'</b></div>'; }
function renderRep(){
  var rg=range(per,$("rday").value||today()), lo=rg[0], hi=rg[1], en=currentLang==="en";
  var L=data.filter(function(e){return e.date>=lo&&e.date<=hi});
  var LS=sec==="s"?L.filter(function(e){return e.type!=="mnt";}):(sec==="m"?L.filter(function(e){return e.type==="mnt";}):L);
  var k=calc(LS,{lo:lo,hi:hi,sec:sec}), g="";
  $("rRange").textContent=lo===hi?lo:((en?"From ":"من ")+lo+(en?" to ":" إلى ")+hi);
  var cl=function(v){ return v>=0?"ok":"bad"; };
  if(sec==="s"){
    g=sCard(t("st_sales"),fmt(k.s))+sCard(t("st_ret"),fmt(k.rt))+sCard(t("st_cost"),fmt(k.c))+sCard(t("st_gross"),fmt(k.g))+sCard(t("st_exp"),fmt(k.x))+sCard(t("st_dmg"),fmt(k.dm))+sCard(t("st_s_prof"),fmt(k.n),cl(k.n),1);
  } else if(sec==="m"){
    var rc=rep.filter(function(r){return r.date>=lo&&r.date<=hi;}), unr=rc.filter(function(r){return r.status==="unrep";}).length;
    g=sCard(t("st_m_recv"),rc.length)+sCard(t("st_m_deliv"),LS.filter(function(e){return !e.adj;}).length)+sCard(t("th_rev"),fmt(k.ms))+sCard(t("th_cost")+" ("+t("lbl_m_pc").split(" (")[0].slice(0,0)+(currentLang==="en"?"parts":"القطع")+")",fmt(k.mc))+sCard(t("st_m_unrep"),unr)+sCard(t("st_m_prof"),fmt(k.mp),cl(k.mp),1);
  } else {
    var _sv=k.s-k.rt, _bf=k.g+k.mp, _af=_bf-k.x;
    g=sCard(en?"Sales value":"قيمة المبيعات",fmt(_sv))+sCard(en?"Repair revenue":"إيرادات الصيانة",fmt(k.ms))
     +sCard(en?"Sales profit":"ربح المبيعات",fmt(k.g),cl(k.g))+sCard(en?"Repair profit":"ربح الصيانة",fmt(k.mp),cl(k.mp))
     +sCard(en?"Total profit before expenses":"الربح الكلي قبل المصاريف",fmt(_bf),cl(_bf),1)
     +sCard(t("st_exp"),fmt(k.x))+sCard(t("st_dmg"),fmt(k.dm));
    if(per==="m"||per==="y") g+=sCard(en?"Actual net profit (after expenses)":"صافي الربح الفعلي بعد المصاريف",fmt(_af),cl(_af),1);
  }
  var df=debtDeferred(), dfv=sec==="s"?df.s:(sec==="m"?df.m:df.s+df.m);
  if(dfv>0 && !wkHidePrf()) g+=sCard(isEn()?"Deferred profit (uncollected debts)":"أرباح مؤجلة (ديون غير محصّلة)",fmt(dfv),"");
  $("rGrid").innerHTML=g;
  (function(){
    var c=$("rSplitCard"); if(!c) return;
    if(sec!=="g"){ c.style.display="none"; return; }
    c.style.display="";
    var ded=(per==="m"||per==="y"), sv=k.s-k.rt, bf=k.g+k.mp, af=bf-k.x;
    $("rSplitT").textContent=en?"Sales & repairs breakdown":"تفصيل المبيعات والصيانة";
    var h='<tr><th></th><th>'+(en?"Revenue":"الإيراد")+'</th><th>'+(en?"Cost":"التكلفة")+'</th><th>'+(en?"Profit":"الربح")+'</th></tr>';
    h+='<tr><td>'+(en?"Sales":"المبيعات")+'</td><td>'+fmt(sv)+'</td><td>'+fmt(k.c)+'</td><td class="'+cl(k.g)+'">'+fmt(k.g)+'</td></tr>';
    h+='<tr><td>'+(en?"Repairs":"الصيانة")+'</td><td>'+fmt(k.ms)+'</td><td>'+fmt(k.mc)+'</td><td class="'+cl(k.mp)+'">'+fmt(k.mp)+'</td></tr>';
    h+='<tr><th>'+(en?"Total before expenses":"الإجمالي قبل المصاريف")+'</th><th>'+fmt(sv+k.ms)+'</th><th>'+fmt(k.c+k.mc)+'</th><th class="'+cl(bf)+'">'+fmt(bf)+'</th></tr>';
    if(ded){
      h+='<tr><td>'+(en?"Expenses":"المصاريف")+'</td><td></td><td></td><td class="bad">-'+fmt(k.x)+'</td></tr>';
      h+='<tr><th>'+(en?"Actual net profit":"صافي الربح الفعلي")+'</th><th></th><th></th><th class="'+cl(af)+'">'+fmt(af)+'</th></tr>';
    }
    $("rSplitTbl").innerHTML=h;
  })();
  (function(){
    var card=$("rExpCard"); if(!card) return;
    var exps=L.filter(function(e){ return e.type==="exp"; }).sort(function(a,b){ return (a.date<b.date?-1:a.date>b.date?1:a.id-b.id); }), tot=0;
    exps.forEach(function(e){ tot+=e.amt||0; });
    if(sec==="m"||!exps.length){ card.style.display="none"; return; }
    card.style.display="";
    var monthly=(per==="m"||per==="y");
    if(monthly){
      $("rExpT").textContent=(per==="m"?(en?"Monthly expenses":"مصاريف الشهر"):(en?"Yearly expenses":"مصاريف السنة"))+" — "+fmt(tot);
      $("rExpHint").textContent=en?"Deducted from the net profit of this period.":"مخصومة من صافي الربح الشهري أعلاه.";
      var h='<tr><th>'+(en?"Date":"التاريخ")+'</th><th>'+(en?"Reason":"السبب")+'</th><th>'+(en?"Amount":"المبلغ")+'</th></tr>';
      exps.forEach(function(e){ h+='<tr><td>'+esc(e.date)+'</td><td>'+esc(e.name||"")+(e.reason?' — '+esc(e.reason):'')+'</td><td class="bad">'+fmt(e.amt||0)+'</td></tr>'; });
      h+='<tr><th colspan="2">'+(en?"Total":"الإجمالي")+'</th><th class="bad">'+fmt(tot)+'</th></tr>';
      $("rExpTbl").innerHTML=h; $("rExpTbl").parentNode.style.display="";
    } else {
      $("rExpT").textContent=(en?"Expenses in this period: ":"مصاريف هذه الفترة: ")+fmt(tot);
      $("rExpHint").textContent=en?"Not deducted from this period's profit — they are deducted from the monthly net profit (details in the monthly report).":"غير مخصومة من ربح هذه الفترة، وتُخصم من صافي الربح الشهري (التفاصيل في التقرير الشهري).";
      $("rExpTbl").innerHTML=""; $("rExpTbl").parentNode.style.display="none";
    }
  })();
  (function(){
    var rc=$("rRetCard"); if(!rc) return;
    var rets=LS.filter(function(e){ return e.type==="ret"; }).sort(function(a,b){ return (a.date<b.date?-1:a.date>b.date?1:a.id-b.id); });
    if(sec==="m"||!rets.length){ rc.style.display="none"; return; }
    rc.style.display="";
    var tot=0; rets.forEach(function(e){ tot+=(e.price||0)*(e.qty||0); });
    $("rRetT").textContent=(en?"Returns":"المرتجعات")+" ("+rets.length+") — "+fmt(tot);
    var h='<tr><th>'+(en?"Date":"التاريخ")+'</th><th>'+(en?"Item":"الصنف")+'</th><th>'+(en?"Invoice":"فاتورة")+'</th><th>'+(en?"Reason":"السبب")+'</th><th>'+(en?"Qty":"الكمية")+'</th><th>'+(en?"Amount":"المبلغ")+'</th></tr>';
    rets.forEach(function(e){
      var note=String(e.note||""), reason=note.replace(/^(فاتورة|Invoice)\s*#\s*\d+\s*(·\s*)?/,"").trim();
      var kindTxt=e.kind==="back"?(en?"Restocked":"عاد للمخزون"):(en?"Damaged":"تالف");
      h+='<tr><td>'+esc(e.date)+'</td><td>'+esc(e.name||"")+'</td><td>'+(e.rino?('#'+esc(String(e.rino))):'—')+'</td><td>'+(reason?esc(reason)+' — ':'')+kindTxt+'</td><td>'+(e.qty||0)+'</td><td class="bad">'+fmt((e.price||0)*(e.qty||0))+'</td></tr>';
    });
    h+='<tr><th colspan="5">'+(en?"Total":"الإجمالي")+'</th><th class="bad">'+fmt(tot)+'</th></tr>';
    $("rRetTbl").innerHTML=h;
  })();
  $("rCatCard").style.display=sec==="m"?"none":""; $("rTopCard").style.display=sec==="m"?"none":""; $("rMntCard").style.display=sec==="m"?"":"none";

  var cats={}, tops={};
  if(sec!=="m") LS.forEach(function(e){ if(e.type==="exp") return;
    var c=cats[e.cat]=cats[e.cat]||{s:0,rt:0,c:0};
    if(e.type==="sale"||e.type==="mnt"){ c.s+=e.price*e.qty; c.c+=e.cost*e.qty; if(e.type==="sale"&&!isAdjE(e)){ var o=tops[e.name]=tops[e.name]||{q:0,v:0}; o.q+=e.qty; o.v+=e.price*e.qty; } }
    else { c.rt+=e.price*e.qty; c.c-=e.cost*e.qty; } });
  var h='<tr><th>'+t("th_cat")+'</th><th>'+t("th_sales")+'</th><th>'+t("th_ret")+'</th><th>'+t("th_profit")+'</th></tr>', ks=Object.keys(cats);
  ks.forEach(function(kk){ var c=cats[kk], pr=c.s-c.rt-c.c; h+='<tr><td>'+esc(catName(kk))+'</td><td>'+fmt(c.s)+'</td><td>'+fmt(c.rt)+'</td><td class="'+cl(pr)+'">'+fmt(pr)+'</td></tr>'; });
  $("rCat").innerHTML=ks.length?h:'<tr><td class="empty">'+(en?"No data for this period":"لا توجد بيانات في هذه الفترة")+'</td></tr>';
  var tk=Object.keys(tops).sort(function(a,b){return tops[b].q-tops[a].q}).slice(0,5), T=$("rTop");
  T.innerHTML=tk.length?"":'<div class="empty">'+t("empty_top")+'</div>';
  tk.forEach(function(kk){
    var d=document.createElement("div"); d.className="item";
    d.innerHTML='<div><b>'+esc(kk)+'</b><small>'+(en?"Quantity: ":"الكمية: ")+tops[kk].q+'</small></div><b class="ok">'+fmt(tops[kk].v)+'</b>';
    T.appendChild(d);
  });

  if(sec==="m"){
    var mh='<tr><th>'+t("th_day")+'</th><th>'+t("th_dev")+'</th><th>'+t("th_rev")+'</th><th>'+t("th_cost")+'</th><th>'+t("th_profit")+'</th></tr>', parts={};
    LS.slice().sort(function(a,b){return a.id-b.id;}).forEach(function(e){
      mh+='<tr><td>'+e.date.slice(5)+'</td><td>'+esc(e.name.replace(/^[^:]*:\s*/,""))+'</td><td>'+fmt(e.price)+'</td><td>'+fmt(e.cost)+'</td><td class="'+cl(e.price-e.cost)+'">'+fmt(e.price-e.cost)+'</td></tr>';
      (e.parts||[]).forEach(function(pt){ var o=parts[pt.name]=parts[pt.name]||{q:0,c:0}; o.q+=pt.qty; o.c+=pt.qty*pt.cost; });
    });
    $("rMntTbl").innerHTML=LS.length?mh:'<tr><td class="empty">'+(en?"No delivered repairs in this period":"لا توجد أجهزة مسلّمة في هذه الفترة")+'</td></tr>';
    var pk=Object.keys(parts), ph='<tr><th>'+t("lbl_item_name")+'</th><th>'+t("th_qty")+'</th><th>'+t("th_cost")+'</th></tr>';
    pk.forEach(function(n){ ph+='<tr><td>'+esc(n)+'</td><td>'+parts[n].q+'</td><td>'+fmt(parts[n].c)+'</td></tr>'; });
    $("rPartsTbl").innerHTML=pk.length?ph:'<tr><td class="empty">'+(en?"No stock parts used":"لا توجد قطع مستخدمة من المخزون")+'</td></tr>';
  }

  $("rBreakCard").style.display=per==="d"?"none":"";
  if(per!=="d"){
    var grp={}; LS.forEach(function(e){ var kk=per==="y"?e.date.slice(0,7):e.date; (grp[kk]=grp[kk]||[]).push(e); });
    debtPayDates(lo,hi,sec).forEach(function(pd){ var kk=per==="y"?pd.slice(0,7):pd; grp[kk]=grp[kk]||[]; });
    var hd=sec==="m"?[t("th_rev"),t("th_cost"),t("th_profit")]:(sec==="g"?[t("th_rev"),t("th_exp"),t("th_net")]:[t("th_sales"),t("th_exp"),t("th_net")]);
    var bh='<tr><th>'+(per==="y"?t("th_month"):t("th_day"))+'</th><th>'+hd[0]+'</th><th>'+hd[1]+'</th><th>'+hd[2]+'</th></tr>', gk=Object.keys(grp).sort();
    gk.forEach(function(kk){ var r=calc(grp[kk],{lo:per==="y"?kk+"-01":kk,hi:per==="y"?kk+"-31":kk,sec:sec}), c3=sec==="m"?[r.ms,r.mc,r.mp]:(sec==="g"?[r.s-r.rt+r.ms,r.x,r.tn]:[r.s-r.rt,r.x,r.n]);
      bh+='<tr><td>'+kk+'</td><td>'+fmt(c3[0])+'</td><td>'+fmt(c3[1])+'</td><td class="'+cl(c3[2])+'">'+fmt(c3[2])+'</td></tr>'; });
    $("rBreakHint").textContent=(per==="m"&&sec!=="m")?(en?"Expenses are deducted from the monthly net profit, not from each day.":"المصاريف تُخصم من صافي ربح الشهر وليس من ربح كل يوم."):"";
    $("rBreak").innerHTML=gk.length?bh:'<tr><td class="empty">'+(en?"No data":"لا توجد بيانات")+'</td></tr>';
  }

  var items=inv.filter(function(i){ return sec==="s"?!isPart(i):(sec==="m"?isPart(i):true); });
  var cap=0,val=0,cnt=0,low=items.filter(function(i){return i.qty<=invMin(i)});
  items.forEach(function(i){ cap+=i.qty*i.whole; val+=i.qty*i.retail; cnt+=i.qty; });
  if($("sSel")) $("sSel").value=sec;
  if($("pSel")) $("pSel").value=per;
  $("rStockTitle").textContent=t("stock_audit_"+sec);
  $("rCap").textContent=fmt(cap); $("rVal").textContent=fmt(val); $("rCnt").textContent=num(cnt); $("rLowN").textContent=low.length;
  $("rLow").innerHTML=low.map(function(i){ return '<div class="item"><b>'+esc(i.name)+'</b><b class="low">'+i.qty+'</b></div>'; }).join("");
  renderRegisterArchive();
}
if($("sSel")) $("sSel").onchange=function(){ sec=this.value||"g"; renderRep(); };
if($("pSel")) $("pSel").onchange=function(){ per=this.value||"d"; renderRep(); };
if($("invArchCard")) $("invArchCard").addEventListener("toggle",function(){ if(this.open) invArchRefresh(); });
$("rday").onchange=renderRep;

/* =====================================================================
   المرحلة 2: الأرشيف الدائم للفواتير وإغلاقات الصندوق
   - كل فاتورة تُحفظ في مخزن inv_arch (مفتاحها b<bid> أو s<id>) مع فهرس برقم الفاتورة.
   - الفاتورة المحذوفة تبقى في الأرشيف مع علامة "محذوفة" (لا تُمحى).
   - إغلاقات الصندوق تُحفظ في reg_arch.
   - المزامنة تلقائية بعد كل save() وتعمل بالخلفية (تجميع 400ms) وبحفظ المتغيّر فقط.
   - إن تعذّر IndexedDB يعمل البحث على بيانات الذاكرة الحالية كبديل.
   ===================================================================== */
var archState=null;
function archOk(){ try{ return !!(window.StarDB&&StarDB.arch&&StarDB.arch.ok()); }catch(e){ return false; } }

/* سجل أرشيف من أسطر فاتورة واحدة (الأسطر محفوظة كما هي لإعادة الطباعة/التصدير لاحقاً) */
function archRec(L){
  var f=L[0], tot=0;
  L.forEach(function(l){ if(!(isAdjE(l)&&l.price>0)) tot+=l.price*l.qty; });
  var rec={
    k:f.bid?("b"+f.bid):("s"+f.id),
    inoS:f.ino?String(f.ino):String(f.id).slice(-6),
    ino:f.ino||0, date:f.date||"", ts:f.bid||f.id,
    cust:f.cust||"", curr:f.curr||curSymbol,
    total:Math.round(tot*10000)/10000, n:L.length, lines:L
  };
  rec.sig=snapHash(JSON.stringify(rec));
  return rec;
}
var _archCache={}, _archLast=null, _archLastVer=-1, _archLastSym="";
function archBuild(){
  var g={}, order=[], out={}, nextCache={};
  data.forEach(function(e){
    if(e.type!=="sale") return;
    var k=e.bid?("b"+e.bid):("s"+e.id);
    if(!g[k]){ g[k]=[]; order.push(k); }
    g[k].push(e);
  });
  order.forEach(function(k){
    var raw=JSON.stringify(g[k]);
    var prev=_archCache[k];
    if(prev && prev.raw===raw && prev.rec){
      out[k]=prev.rec;
      nextCache[k]=prev;
    } else {
      var rec=archRec(g[k]);
      out[k]=rec;
      nextCache[k]={raw:raw,rec:rec};
    }
  });
  _archCache=nextCache;
  return out;
}

/* كل عمليات الكتابة تمر عبر سلسلة واحدة مرتّبة فلا يتعارض حذف مع مزامنة */
function archEnq(fn){
  var S=archState; if(!S) return Promise.resolve();
  S.q=S.q.then(fn).catch(function(e){ S.err=String((e&&e.message)||e); });
  return S.q;
}
function archSyncJob(){
  var S=archState; if(!S||!archOk()) return Promise.resolve();
  var A=StarDB.arch, cur, put=[], cl=[];
  if(_archLast && _archLastVer===_dataVer && _archLastSym===curSymbol) cur=_archLast;
  else { cur=archBuild(); _archLast=cur; _archLastVer=_dataVer; _archLastSym=curSymbol; }
  Object.keys(cur).forEach(function(k){ if(S.sigs[k]!==cur[k].sig) put.push(cur[k]); });
  regArchive.forEach(function(r){ if(r&&r.id!=null&&!S.closes[r.id]) cl.push(r); });
  return A.put("inv_arch",put).then(function(){
    put.forEach(function(r){ S.sigs[r.k]=r.sig; });
    return A.put("reg_arch",cl);
  }).then(function(){ cl.forEach(function(r){ S.closes[r.id]=r; }); });
}
function archQueue(){
  var S=archState; if(!S||!archOk()||S.timer) return;
  S.timer=setTimeout(function(){ S.timer=null; archEnq(archSyncJob); },400);
}
/* ينتظر أي كتابة معلّقة (يُستدعى قبل البحث وعند إغلاق الصفحة) */
function archFlush(){
  var S=archState; if(!S) return Promise.resolve();
  if(S.timer){ clearTimeout(S.timer); S.timer=null; return archEnq(archSyncJob); }
  return S.q;
}
function archMarkDel(L){
  var S=archState; if(!S||!archOk()||!L||!L.length) return;
  var rec=archRec(L.slice());
  rec.del=Date.now(); rec.sig=rec.sig+"|d";
  archEnq(function(){ return StarDB.arch.put("inv_arch",[rec]).then(function(){ S.sigs[rec.k]=rec.sig; }); });
}
function archReset(){
  var S=archState; if(!S) return;
  if(S.timer){ clearTimeout(S.timer); S.timer=null; }
  _archLast=null;
  archEnq(function(){ return StarDB.arch.clear().then(function(){ S.sigs={}; S.closes={}; }); });
}
/* إغلاقات الصندوق: اتحاد ما في الذاكرة وما في الأرشيف الدائم */
function archCloses(){
  var m={};
  if(archState) Object.keys(archState.closes).forEach(function(i){ m[i]=archState.closes[i]; });
  regArchive.forEach(function(r){ if(r&&r.id!=null) m[r.id]=r; });
  return Object.keys(m).map(function(i){ return m[i]; }).sort(function(a,b){ return a.id-b.id; });
}

/* ---------- البحث ---------- */
function archSpec(q){
  var s=String(q||"").trim().replace(/^#/,"").trim();
  if(!s) return {kind:"latest",limit:INVA_LIMIT};
  if(/^\d+$/.test(s)) return {kind:"ino",q:s,limit:INVA_LIMIT};
  if(/^\d{4}[-\/]\d{1,2}([-\/]\d{1,2})?$/.test(s)){
    var p=s.split(/[-\/]/);
    return {kind:"date",q:p[0]+"-"+("0"+p[1]).slice(-2)+(p[2]?("-"+("0"+p[2]).slice(-2)):""),limit:INVA_LIMIT};
  }
  return {kind:"text",q:s,limit:INVA_LIMIT,test:function(r){
    return smartMatch(r.cust,s)||r.lines.some(function(l){ return smartMatch(l.name,s); });
  }};
}
function archMemQuery(sp){
  var m=archBuild(), a=Object.keys(m).map(function(k){ return m[k]; });
  if(sp.kind==="ino") a=a.filter(function(r){ return r.inoS.indexOf(sp.q)===0; });
  else if(sp.kind==="date") a=a.filter(function(r){ return r.date.indexOf(sp.q)===0; });
  else if(sp.kind==="text") a=a.filter(sp.test);
  a.sort(function(x,y){ return y.ts-x.ts; });
  return a.slice(0,sp.limit||50);
}
function archFind(q){
  var sp=archSpec(q), p;
  if(archOk()) p=StarDB.arch.query(sp).catch(function(){ return archMemQuery(sp); });
  else p=Promise.resolve(archMemQuery(sp));
  return p.then(function(list){
    list=list.slice().sort(function(a,b){
      if(sp.kind==="ino"){ var ea=a.inoS===sp.q?0:1, eb=b.inoS===sp.q?0:1; if(ea!==eb) return ea-eb; }
      return b.ts-a.ts;
    });
    return {list:list,spec:sp};
  });
}

/* ---------- واجهة أرشيف الفواتير ---------- */
function invArchRender(res){
  var box=$("invArchList"); if(!box) return;
  var en=isEn(), list=res.list, hint="";
  if(!list.length){
    box.innerHTML='<div class="empty">'+(en?"No matching invoices":"لا توجد فواتير مطابقة")+'</div>';
    return;
  }
  box.innerHTML="";
  if(!res.spec.q){ hint=en?("Latest "+list.length+" invoices"):("آخر "+list.length+" فاتورة"); }
  else { hint=(en?"Results: ":"النتائج: ")+list.length; }
  var h0=document.createElement("p"); h0.className="arch-hint"; h0.textContent=hint; box.appendChild(h0);
  list.forEach(function(r){
    var d=document.createElement("div"), cur=r.curr||curSymbol, tm=new Date(r.ts), h="";
    d.className="invc";
    r.lines.forEach(function(l){
      if(isAdjE(l)&&l.price>0) return;
      h+='<div class="invc-l"><span>'+esc(isAdjE(l)?(en?"Discount":"حسم"):l.name)+' <small>'+esc(catName(l.cat))+'</small></span><span>'+l.qty+' × '+money(l.price,cur)+'</span><b>'+money(l.price*l.qty,cur)+'</b></div>';
    });
    d.innerHTML='<div class="invc-h"><div><b>'+ic("receipt")+' '+t("txt_invoice")+' #'+esc(r.inoS)+'</b>'+
      '<small style="display:block;color:var(--mut)">'+esc(r.date)+' '+pad(tm.getHours())+':'+pad(tm.getMinutes())+(r.cust?' · '+esc(r.cust):'')+'</small></div>'+
      '<div style="display:flex;align-items:center;gap:8px"><b class="ok">'+money(r.total,cur)+'</b></div></div>'+h+
      (r.del?'<small class="bad">'+(en?"Deleted on ":"محذوفة بتاريخ ")+esc(ymd(new Date(r.del)))+'</small>':'')+
      '<div class="invc-a"><button class="inv-btn" data-act="pdf">'+ic("share")+'<span>'+t("btn_inv_pdf")+'</span></button><button class="inv-btn" data-act="print">'+ic("printer")+'<span>'+t("btn_inv_print")+'</span></button></div>';
    d.querySelector('[data-act="pdf"]').onclick=function(){ exportInvoicePdf(invData(r.lines)); };
    d.querySelector('[data-act="print"]').onclick=function(){ printInvoice(invData(r.lines)); };
    box.appendChild(d);
  });
  if(list.length>=(res.spec.limit||PG.arch)){
    var mb=document.createElement("button"); mb.className="add sec"; mb.type="button";
    mb.textContent=en?"Show more":"عرض المزيد";
    mb.onclick=function(){ INVA_LIMIT+=PG.arch; invArchRefresh(); };
    box.appendChild(mb);
  }
}
var invSeq=0, invTimer=null;
function invArchRefresh(){
  var inp=$("invFind"); if(!inp||!$("invArchList")) return;
  inp.placeholder=isEn()?"Invoice no., customer, item, or date (2026-03)":"رقم الفاتورة، اسم الزبون، القطعة، أو تاريخ (2026-03)";
  var seq=++invSeq;
  archFlush().then(function(){ return archFind(inp.value); })
    .then(function(res){ if(seq===invSeq) invArchRender(res); })
    .catch(function(){});
}
if($("invFind")) $("invFind").oninput=function(){ clearTimeout(invTimer); invTimer=setTimeout(function(){ INVA_LIMIT=PG.arch; invArchRefresh(); },250); };
if($("regFind")) $("regFind").oninput=_deb(function(){ REG_LIMIT=PG.reg; renderRegisterArchive(); },200);

/* ---------- أرشيف إغلاقات الصندوق ---------- */
function renderRegisterArchive(noInv){
  var box=$("regArchiveList"); if(!box) return;
  var en=currentLang==="en", all=archCloses(), rf=$("regFind");
  var f=(rf?rf.value:"").trim().replace(/\//g,"-");
  if(rf) rf.placeholder=en?"Filter by date (2026-03 or 2026-03-15)":"تصفية بالتاريخ (2026-03 أو 2026-03-15)";
  var list=f?all.filter(function(r){ return String(r.date||"").indexOf(f)>-1; }):all;
  if(!list.length){
    box.innerHTML='<div class="empty">'+(f?(en?"No closures match":"لا توجد إغلاقات مطابقة"):(en?"No register closures yet":"لا توجد إغلاقات مسجلة بعد"))+'</div>';
  } else {
    var h="", shown=list.slice().reverse().slice(0,REG_LIMIT);
    shown.forEach(function(reg){
      h += '<div class="item" style="display:block;padding:8px 0">' +
        '<div style="display:flex;justify-content:space-between"><b>' + ic("calendar") + ' ' + reg.date + ' ' + (reg.time||"") + '</b><b class="ok">' + fmt(reg.net) + '</b></div>' +
        '<small>' + (en?"Sales: ":"المبيعات: ") + fmt(reg.sales) + (reg.mnt?' · ' + (en?"Repairs: ":"الصيانة: ") + fmt(reg.mnt):'') + ' · ' + (en?"Expenses: ":"المصاريف: ") + fmt(reg.exp) + (reg.dn?' · '+(en?"New debts: ":"ديون جديدة: ")+fmt(reg.dn):'') + (reg.dp?' · '+(en?"Debts collected: ":"تحصيل ديون: ")+fmt(reg.dp):'') + ' · ' + (en?"Actual Cash: ":"العد الفعلي: ") + fmt(reg.actual) + '</small>' +
      '</div>';
    });
    box.innerHTML=h;
    if(list.length>shown.length) box.appendChild(_moreBtn(list.length-shown.length,function(){ REG_LIMIT+=PG.reg; renderRegisterArchive(true); }));
  }
  var vr=$("vRep"); if(!noInv && vr&&vr.style.display!=="none") invArchRefresh();
}

/* تهيئة الأرشيف: قراءة البصمات (بدون قراءة الفواتير) + ترحيل أولي لكل ما هو موجود + إغلاقات الصندوق */
archState={sigs:{},closes:{},q:Promise.resolve(),timer:null,err:""};
if(archOk()){
  archEnq(function(){
    return StarDB.arch.sigs().then(function(m){ archState.sigs=m; return StarDB.arch.all("reg_arch"); })
      .then(function(arr){ arr.forEach(function(r){ archState.closes[r.id]=r; }); })
      .then(archSyncJob);
  }).then(function(){ try{ renderRegisterArchive(); }catch(e){} });
  document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden") archFlush(); });
  window.addEventListener("pagehide",function(){ archFlush(); });
}

/* =====================================================================
   المرحلة 3: نافذة الإحصائيات والرسوم البيانية (بجانب الجرد)
   - أرباح شهرية للسنة المختارة + أرباح سنوية + أكثر القطع مبيعاً.
   - الربح يُحسب بنفس دالة calc المستخدمة في الجرد (يشمل المصاريف والصيانة والأرباح المؤجلة للديون).
   - رسوم SVG بدون أي مكتبة خارجية فتعمل دون إنترنت وتتبع الثيم تلقائياً.
   ===================================================================== */
var stTopP="m";
function stCompact(n){
  var a=Math.abs(n), sg=n<0?"-":"";
  if(a>=1e9) return sg+(a/1e9).toFixed(1).replace(/\.0$/,"")+"B";
  if(a>=1e6) return sg+(a/1e6).toFixed(1).replace(/\.0$/,"")+"M";
  if(a>=1e4) return sg+Math.round(a/1e3)+"K";
  if(a>=1e3) return sg+(a/1e3).toFixed(1).replace(/\.0$/,"")+"K";
  return sg+String(Math.round(a*10)/10);
}
/* تدريج "رقمي لطيف" لمحور الرسم */
function stScale(mn,mx){
  if(mx===mn){ mx=mn+1; }
  var rough=(mx-mn)/3, mag=Math.pow(10,Math.floor(Math.log(rough)/Math.LN10)), nr=rough/mag;
  var st=(nr<=1?1:nr<=2?2:nr<=5?5:10)*mag;
  return {lo:Math.floor(mn/st)*st, hi:Math.ceil(mx/st)*st, st:st};
}
function stChart(vals,labels,dets){
  var W=380,H=224,pl=44,pr=10,pt=24,pb=28,n=vals.length,iw=W-pl-pr,ih=H-pt-pb;
  var sc=stScale(Math.min.apply(null,vals.concat([0])),Math.max.apply(null,vals.concat([0])));
  var y=function(v){ return pt+(sc.hi-v)/(sc.hi-sc.lo)*ih; }, y0=y(0), step=iw/n, bw=Math.min(30,step*0.56), g, s;
  var uid="cg"+Math.random().toString(36).slice(2,7);
  s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="direction:ltr;display:block" role="img">'+
    '<defs>'+
      '<linearGradient id="'+uid+'p" x1="0" y1="0" x2="0" y2="1">'+
        '<stop offset="0%" style="stop-color:var(--pri2);stop-opacity:1"/>'+
        '<stop offset="100%" style="stop-color:var(--pri);stop-opacity:.82"/>'+
      '</linearGradient>'+
      '<linearGradient id="'+uid+'b" x1="0" y1="0" x2="0" y2="1">'+
        '<stop offset="0%" style="stop-color:var(--bad);stop-opacity:.88"/>'+
        '<stop offset="100%" style="stop-color:var(--bad2);stop-opacity:1"/>'+
      '</linearGradient>'+
    '</defs>';
  for(g=sc.lo; g<=sc.hi+sc.st/2; g+=sc.st){
    var gy=y(g);
    s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+gy+'" y2="'+gy+'" style="stroke:var(--line)" stroke-width="1" stroke-dasharray="3 3"/>'+
       '<text x="'+(pl-6)+'" y="'+(gy+3)+'" text-anchor="end" font-size="9" font-weight="600" style="fill:var(--mut)">'+stCompact(g)+'</text>';
  }
  s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y0+'" y2="'+y0+'" style="stroke:var(--mut)" stroke-opacity=".55" stroke-width="1.2"/>';
  var pts=[];
  vals.forEach(function(v,i){
    var cx=pl+step*i+step/2, yy=y(v), top=Math.min(yy,y0), h=Math.abs(yy-y0);
    if(v!==0&&h<2) h=2;
    pts.push(cx.toFixed(1)+","+yy.toFixed(1));
    s+='<g data-d="'+esc(dets[i])+'" style="cursor:pointer"><title>'+esc(dets[i])+'</title>'+
       '<rect x="'+(cx-bw/2)+'" y="'+pt+'" width="'+bw+'" height="'+ih+'" rx="5" style="fill:var(--line);fill-opacity:.22"/>'+
       '<rect x="'+(cx-step/2)+'" y="'+pt+'" width="'+step+'" height="'+ih+'" fill="transparent"/>'+
       '<rect class="bar-fill" x="'+(cx-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+h+'" rx="5" fill="url(#'+uid+(v<0?'b':'p')+')"/>';
    if(v!==0) s+='<text x="'+cx+'" y="'+(v>0?top-5:top+h+11)+'" text-anchor="middle" font-size="8.5" font-weight="700" style="fill:var(--text)">'+stCompact(v)+'</text>';
    s+='<text x="'+cx+'" y="'+(H-pb+15)+'" text-anchor="middle" font-size="9" font-weight="600" style="fill:var(--mut)">'+esc(labels[i])+'</text></g>';
  });
  if(n>1 && vals.some(function(v){return v!==0;})){
    s+='<polyline points="'+pts.join(" ")+'" fill="none" style="stroke:var(--ok);stroke-opacity:.75" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>';
    vals.forEach(function(v,i){
      if(v===0) return;
      var cx=pl+step*i+step/2, yy=y(v);
      s+='<circle cx="'+cx+'" cy="'+yy+'" r="2.7" style="fill:var(--card);stroke:var(--ok)" stroke-width="1.8" pointer-events="none"/>';
    });
  }
  return s+'</svg>';
}
function stYears(){
  var o={};
  data.forEach(function(e){ if(e.date) o[e.date.slice(0,4)]=1; });
  debts.forEach(function(d){ (d.pays||[]).forEach(function(p){ o[ymd(new Date(p.id)).slice(0,4)]=1; }); });
  o[String(new Date().getFullYear())]=1;
  return Object.keys(o).sort();
}
function stCard(l,v,cls,prf){ return '<div class="stat'+(prf?' prf':'')+'"><small>'+l+'</small><b class="'+(cls||'')+'">'+v+'</b></div>'; }

function renderStats(){
  var vw=$("vStat"); if(!vw||vw.style.display==="none") return;
  var en=isEn(), sel=$("stYear"), years=stYears(), y=sel.value||String(new Date().getFullYear());
  if(years.indexOf(y)<0) y=years[years.length-1];
  sel.innerHTML=years.slice().reverse().map(function(v){ return '<option value="'+v+'"'+(v===y?' selected':'')+'>'+v+'</option>'; }).join("");

  /* --- شهرياً --- */
  var byM={}, byY={}, yAll=[];
  data.forEach(function(e){
    if(!e.date) return;
    var yy=e.date.slice(0,4); (byY[yy]=byY[yy]||[]).push(e);
    if(yy===y){ var mm=e.date.slice(5,7); (byM[mm]=byM[mm]||[]).push(e); yAll.push(e); }
  });
  var mv=[], ml=[], md=[], best=-1, active=0, m, mm, r;
  for(m=1;m<=12;m++){
    mm=pad(m); r=calc(byM[mm]||[],{lo:y+"-"+mm+"-01",hi:y+"-"+mm+"-31",sec:"g"});
    mv.push(Math.round(r.tn*100)/100); ml.push(mm);
    md.push(y+"-"+mm+" · "+(en?"Net profit: ":"صافي الربح: ")+fmt(r.tn)+" · "+(en?"Revenue: ":"الإيرادات: ")+fmt(r.s-r.rt+r.ms));
    if((byM[mm]&&byM[mm].length)||r.tn!==0) active++;
    if(mv[m-1]>0&&(best<0||mv[m-1]>mv[best])) best=m-1;
  }
  var yr=calc(yAll,{lo:y+"-01-01",hi:y+"-12-31",sec:"g"}), cl=function(v){ return v>=0?"ok":"bad"; };
  $("stHint").textContent=en?"Tap a bar to see its details.":"اضغط على أي عمود لعرض تفاصيله.";
  $("stGrid").innerHTML=
    stCard(en?"Net profit (year)":"صافي ربح السنة",fmt(yr.tn),cl(yr.tn),1)+
    stCard(en?"Revenue (year)":"إيرادات السنة",fmt(yr.s-yr.rt+yr.ms))+
    stCard(en?"Expenses (year)":"مصاريف السنة",fmt(yr.x),"",1)+
    stCard(en?"Best month":"أفضل شهر",best>=0?(ml[best]+" · "+fmt(mv[best])):"—","",1)+
    stCard(en?"Monthly average":"متوسط الشهر",fmt(active?yr.tn/active:0),"",1);

  var anyMon=mv.some(function(v){ return v!==0; });
  $("stMonChart").innerHTML=anyMon?stChart(mv,ml,md):'<div class="empty">'+(en?"No data for this year":"لا توجد بيانات لهذه السنة")+'</div>';
  $("stMonDet").textContent="";

  /* --- سنوياً (آخر 8 سنوات) --- */
  var ys=years.slice(-8), yv=[], yd=[];
  ys.forEach(function(yy){
    var q=calc(byY[yy]||[],{lo:yy+"-01-01",hi:yy+"-12-31",sec:"g"});
    yv.push(Math.round(q.tn*100)/100);
    yd.push(yy+" · "+(en?"Net profit: ":"صافي الربح: ")+fmt(q.tn)+" · "+(en?"Revenue: ":"الإيرادات: ")+fmt(q.s-q.rt+q.ms));
  });
  $("stYrChart").innerHTML=yv.some(function(v){ return v!==0; })?stChart(yv,ys,yd):'<div class="empty">'+(en?"No data yet":"لا توجد بيانات بعد")+'</div>';
  $("stYrDet").textContent="";

  /* --- الأكثر مبيعاً --- */
  var lo,hi,now=new Date();
  if(stTopP==="m"){ lo=ymd(new Date(now.getFullYear(),now.getMonth(),1)); hi=ymd(new Date(now.getFullYear(),now.getMonth()+1,0)); }
  else if(stTopP==="y"){ lo=y+"-01-01"; hi=y+"-12-31"; }
  else { lo="0000-00-00"; hi="9999-99-99"; }
  var tops={};
  data.forEach(function(e){
    if(e.type!=="sale"||isAdjE(e)||!e.date||e.date<lo||e.date>hi) return;
    var o=tops[e.name]=tops[e.name]||{q:0,v:0,c:e.cat};
    o.q+=e.qty; o.v+=e.price*e.qty;
  });
  var tk=Object.keys(tops).sort(function(a,b){ return tops[b].q-tops[a].q||tops[b].v-tops[a].v; }).slice(0,10);
  var mx=tk.length?tops[tk[0]].q:1;
  $("stTop").innerHTML=tk.length?tk.map(function(k,i){
    var o=tops[k];
    return '<div class="st-row"><div class="st-h"><div><b>'+(i+1)+'. '+esc(k)+'</b><small>'+esc(catName(o.c))+' · '+(en?"Sold: ":"المباع: ")+o.q+'</small></div><b class="ok">'+fmt(o.v)+'</b></div>'+
           '<div class="st-bar"><i style="width:'+Math.max(3,Math.round(o.q/mx*100))+'%"></i></div></div>';
  }).join(""):'<div class="empty">'+t("empty_top")+'</div>';
}
if($("stYear")) $("stYear").onchange=renderStats;
document.querySelectorAll("#stTopTabs button").forEach(function(b){
  b.onclick=function(){
    stTopP=b.getAttribute("data-t");
    document.querySelectorAll("#stTopTabs button").forEach(function(x){ x.className=x===b?"on":""; });
    renderStats();
  };
});
["stMonChart:stMonDet","stYrChart:stYrDet"].forEach(function(p){
  var a=p.split(":"), c=$(a[0]);
  if(c) c.onclick=function(ev){
    var g=ev.target&&ev.target.closest?ev.target.closest("[data-d]"):null;
    if(g) $(a[1]).textContent=g.getAttribute("data-d");
  };
});

var TOMB="telecom_tomb_v1", LB="telecom_lastbackup", tomb={}, snap={};
try{ tomb=JSON.parse(StarDB.getItem(TOMB)||"{}"); }catch(e){}
function inv1(i){ var u=i.upd; delete i.upd; var j=JSON.stringify(i); if(u) i.upd=u; return j; }
function fresh(){ inv.forEach(function(i){ snap[i.id]=inv1(i); }); }
function stamp(){ inv.forEach(function(i){ var j=inv1(i); if(snap[i.id]!==j){ snap[i.id]=j; i.upd=Date.now(); } }); }
fresh();
/* إشعار منبثق يختفي تلقائياً */
function toast(msg){
  var el=$("starToast");
  if(!el){ el=document.createElement("div"); el.id="starToast"; el.setAttribute("role","status"); el.onclick=function(){ el.classList.remove("show"); }; document.body.appendChild(el); }
  el.textContent=msg; el.classList.add("show");
  clearTimeout(toast._t); toast._t=setTimeout(function(){ el.classList.remove("show"); }, Math.min(8000,2600+String(msg).length*30));
}
function bmsg(tMsg){ toast(tMsg); }
function pack(){ return JSON.stringify({app:"telecom-acc",v:1,exported:new Date().toISOString(),data:data,inv:inv,rep:rep,regArchive:archCloses(),debts:debts,tomb:tomb}); }
/* ===== تشفير النسخ الاحتياطية (المرحلة 4: AES-256-GCM) =====
   يحمي الحسابات من القراءة أو التعديل اليدوي، ويكشف أي تلاعب فوراً،
   مع دعم المزامنة بين أندرويد وويندوز واستيراد النسخ القديمة غير المشفّرة. */
var BK_ENC_TAG="starpos-enc", _bkKeyP=null;
function bkKey(){
  if(_bkKeyP) return _bkKeyP;
  if(!(window.crypto&&crypto.subtle)) return Promise.reject("no-crypto");
  var raw=new TextEncoder().encode("StarPOS#BackupKey!2026$HasanESulaiman@v2");
  _bkKeyP=crypto.subtle.digest("SHA-256",raw).then(function(h){
    return crypto.subtle.importKey("raw",h,{name:"AES-GCM"},false,["encrypt","decrypt"]);
  });
  return _bkKeyP;
}
function bkB64ToU8(s){
  var b=atob(s), u=new Uint8Array(b.length);
  for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i);
  return u;
}
function packEncrypted(){
  var plain=pack();
  return bkKey().then(function(k){
    var iv=new Uint8Array(12); crypto.getRandomValues(iv);
    return crypto.subtle.encrypt({name:"AES-GCM",iv:iv},k,new TextEncoder().encode(plain)).then(function(buf){
      return JSON.stringify({app:BK_ENC_TAG,v:2,iv:bytesToB64(iv),ct:bytesToB64(new Uint8Array(buf))});
    });
  });
}
function unpackBackup(rawStr){
  return Promise.resolve().then(function(){
    var s=String(rawStr||"").trim();
    if(!s) throw new Error("empty");
    var o=JSON.parse(s);
    if(o && o.app===BK_ENC_TAG && o.iv && o.ct){
      return bkKey().then(function(k){
        return crypto.subtle.decrypt({name:"AES-GCM",iv:bkB64ToU8(o.iv)},k,bkB64ToU8(o.ct));
      }).then(function(buf){
        return JSON.parse(new TextDecoder().decode(buf));
      });
    }
    return o;
  }).then(function(o){
    if(!o||o.app!=="telecom-acc"||!Array.isArray(o.data)||!Array.isArray(o.inv)) throw new Error("invalid");
    o.tomb=o.tomb||{};
    o.rep=Array.isArray(o.rep)?o.rep:[];
    o.regArchive=Array.isArray(o.regArchive)?o.regArchive:[];
    o.debts=Array.isArray(o.debts)?o.debts:[];
    migrate(o);
    return o;
  });
}
function bkInfo(){
  var tVal=null; try{ tVal=localStorage.getItem(LB); }catch(e){}
  var el=$("bkLast"); if(!el) return;
  if(!tVal){ el.textContent=(currentLang==="en")?"No backup saved yet.":"لم تحفظ أي نسخة احتياطية بعد."; el.className="low"; return; }
  var days=Math.floor((Date.now()-new Date(tVal).getTime())/864e5);
  el.textContent=(currentLang==="en")?("Last backup: "+tVal.slice(0,10)+(days>0?" ("+days+" days ago)":" (Today)")):("آخر حفظ: "+tVal.slice(0,10)+(days>0?" (قبل "+days+" يوم)":" (اليوم)"));
  el.className=days>7?"low":"";
}

bkInfo();

var CAP=window.Capacitor, FS=(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform())?CAP.Plugins.Filesystem:null;
var BDIR="Download/StarPhoneBackup", bLoc="EXTERNAL_STORAGE", pOK=false;
function locName(){ return "Download/StarPhoneBackup"; }

function askPerm(){
  if(pOK||!FS||!FS.requestPermissions) return Promise.resolve();
  pOK=true;
  return FS.requestPermissions().catch(function(){});
}

function fsWrite(name, text){
  if(!FS) return Promise.reject("No FS");
  var o1 = {path: BDIR + "/" + name, data: text, directory: bLoc, encoding: "utf8", recursive: true};
  return FS.writeFile(o1).catch(function(){
    bLoc = "DOCUMENTS";
    var o2 = {path: "StarPhoneBackup/" + name, data: text, directory: bLoc, encoding: "utf8", recursive: true};
    return FS.writeFile(o2).catch(function(){
      bLoc = "EXTERNAL";
      var o3 = {path: "StarPhoneBackup/" + name, data: text, directory: bLoc, encoding: "utf8", recursive: true};
      return FS.writeFile(o3);
    });
  });
}

function fsRead(name){
  if(!FS) return Promise.reject("No FS");
  return FS.readFile({path: BDIR + "/" + name, directory: bLoc, encoding: "utf8"}).catch(function(){
    return FS.readFile({path: "StarPhoneBackup/" + name, directory: "DOCUMENTS", encoding: "utf8"}).catch(function(){
      return FS.readFile({path: "StarPhoneBackup/" + name, directory: "EXTERNAL", encoding: "utf8"});
    });
  });
}

function fsList(){
  if(!FS) return Promise.reject("No FS");
  return FS.readdir({path: BDIR, directory: bLoc}).catch(function(){
    return FS.readdir({path: "StarPhoneBackup", directory: "DOCUMENTS"}).catch(function(){
      return FS.readdir({path: "StarPhoneBackup", directory: "EXTERNAL"});
    });
  });
}

function fsDelete(name){
  if(!FS) return Promise.reject("No FS");
  return FS.deleteFile({path: BDIR + "/" + name, directory: bLoc}).catch(function(){
    return FS.deleteFile({path: "StarPhoneBackup/" + name, directory: "DOCUMENTS"}).catch(function(){
      return FS.deleteFile({path: "StarPhoneBackup/" + name, directory: "EXTERNAL"});
    });
  });
}

function pad(n){ return String(n).padStart(2, "0"); }
function snapHash(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return s.length+":"+h; }

/* ===== تنبيه النسخ الاحتياطي كل 7 أيام (يظهر بوضعي المالك والعامل) ===== */
var BK_REMIND_MS = 7 * 864e5, BK_FIRST_KEY = "star_bk_first_ts";
function getBackupAnchorTs(){
  var last=null; try{ last=localStorage.getItem(LB); }catch(e){}
  if(last){
    var ts=new Date(last).getTime();
    if(!isNaN(ts)) return ts;
  }
  var first=0; try{ first=parseInt(localStorage.getItem(BK_FIRST_KEY),10)||0; }catch(e){}
  if(!first){
    first=Date.now();
    if(data.length && data[0] && data[0].id && data[0].id < first) first=data[0].id;
    try{ localStorage.setItem(BK_FIRST_KEY,String(first)); }catch(e){}
  }
  return first;
}
function updateBkRemind(){
  var bar=$("bkRemindBar"); if(bar) bar.style.display="none";
  if(typeof refreshNotifications==="function") refreshNotifications();
}
var _bkInfo1=bkInfo;
bkInfo=function(){ _bkInfo1(); updateBkRemind(); };
updateBkRemind();
setInterval(updateBkRemind, 3600000);

function bkFeedback(msg, fromBanner){
  bmsg(msg);
  if(fromBanner){
    if($("vSales") && $("vSales").style.display!=="none") saleNote(msg);
    else alert(msg);
  }
}

/* ويندوز / سطح المكتب: نافذة "حفظ باسم" لاختيار مكان الحفظ (أندرويد يبقى على المشاركة كما هو) */
function saveBackupDesktop(dataStr, fileName, pickP, fromBanner){
  var en=(currentLang==="en");
  function done(where){ markBackup(); bkFeedback(en ? ("Backup saved: "+where) : ("تم حفظ النسخة الاحتياطية: "+where), fromBanner); }
  function viaTauri(){
    var T=window.__TAURI__;
    if(T && T.dialog && T.dialog.save && T.fs && T.fs.writeTextFile){
      return T.dialog.save({defaultPath:fileName, filters:[{name:"JSON", extensions:["json"]}]}).then(function(path){
        if(!path) return "cancel";
        return T.fs.writeTextFile(path, dataStr).then(function(){ done(path); return "ok"; });
      });
    }
    return Promise.resolve("none");
  }
  function viaElectron(){
    var A=window.electronAPI;
    if(A && A.saveBackup){
      return Promise.resolve(A.saveBackup(fileName, dataStr)).then(function(path){
        if(!path) return "cancel";
        done(typeof path==="string"?path:fileName); return "ok";
      });
    }
    return Promise.resolve("none");
  }
  function lastResort(){
    fallbackDownloadBlob(dataStr, fileName, fromBanner); markBackup();
  }
  function others(){
    return viaTauri().then(function(r){ return r!=="none" ? r : viaElectron(); })
      .then(function(r){ if(r==="none") lastResort(); })
      .catch(function(){ lastResort(); });
  }
  if(pickP){
    return pickP.then(function(h){
      return h.createWritable().then(function(w){
        return w.write(dataStr).then(function(){ return w.close(); });
      }).then(function(){ done(h.name); });
    }).catch(function(e){
      if(isCancel(e)) return;               /* ألغى المستخدم نافذة الحفظ: لا شيء يُحفظ */
      return others();
    });
  }
  return others();
}

function saveBackupUniversal(fromBanner){
  var en=(currentLang==="en");
  var fileName = "starpos-backup-" + today() + ".json";
  var desk = !isAndroidApp() && (isElectron() || !FS);
  var pickP = null;
  if(desk && typeof window.showSaveFilePicker==="function"){
    /* تُستدعى مباشرة عند الضغط (قبل التشفير) كي لا تنتهي صلاحية تفاعل المستخدم */
    try{
      pickP = window.showSaveFilePicker({suggestedName:fileName, types:[{description: en?"Star POS backup":"نسخة Star POS الاحتياطية", accept:{"application/json":[".json"]}}]});
      pickP.catch(function(){});
    }catch(e){ pickP=null; }
  }
  return packEncrypted().then(function(dataStr){
    if(desk) return saveBackupDesktop(dataStr, fileName, pickP, fromBanner);
    var SH = isAndroidApp() ? plug("Share") : null;
    if(SH){
      var cachePath = "backups/" + fileName;
      return FS.writeFile({path:cachePath, data:dataStr, directory:"CACHE", encoding:"utf8", recursive:true})
        .then(function(){ return FS.getUri({path:cachePath, directory:"CACHE"}); })
        .then(function(u){
          return SH.share({
            title: fileName,
            dialogTitle: en ? "Share Encrypted Backup" : "مشاركة النسخة الاحتياطية المشفّرة",
            url: u.uri
          });
        })
        .then(function(){
          markBackup();
          bkFeedback(en ? ("Encrypted backup created (" + fileName + ")") : ("تم إنشاء النسخة الاحتياطية المشفّرة بنجاح (" + fileName + ")"), fromBanner);
        })
        .catch(function(e){
          if(isCancel(e)) return;
          return askPerm().then(function(){ return fsWrite(fileName, dataStr); }).then(function(){
            markBackup();
            bkFeedback(en ? ("Encrypted backup saved to " + locName() + " (" + fileName + ")") : ("تم حفظ النسخة المشفّرة في " + locName() + " (" + fileName + ")"), fromBanner);
          });
        });
    }
    if(FS){
      return askPerm().then(function(){ return fsWrite(fileName, dataStr); }).then(function(){
        markBackup();
        bkFeedback(en ? ("Encrypted backup saved to " + locName() + " (" + fileName + ")") : ("تم حفظ النسخة المشفّرة في " + locName() + " (" + fileName + ")"), fromBanner);
      });
    }
    fallbackDownloadBlob(dataStr, fileName, fromBanner);
    markBackup();
  }).catch(function(){
    bkFeedback(en ? "Could not create encrypted backup." : "تعذّر إنشاء النسخة الاحتياطية المشفّرة.", fromBanner);
  });
}

function fallbackDownloadBlob(dataStr, fileName, fromBanner){
  var en=(currentLang==="en");
  try {
    var b = new Blob([dataStr], {type: "application/json"});
    var u = URL.createObjectURL(b);
    var a = document.createElement("a");
    a.href = u;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(u); }, 2000);
    bkFeedback(en ? ("Backup downloaded to your Downloads folder (" + fileName + ").") : ("تم تحميل ملف النسخة إلى مجلد التنزيلات Downloads (" + fileName + ")"), fromBanner);
  } catch(e) {
    bkFeedback(en ? "Could not download backup file." : "تعذّر تحميل ملف النسخة الاحتياطية.", fromBanner);
  }
}

if($("bkRemindBar")) $("bkRemindBar").onclick = function(){ saveBackupUniversal(true); };
if($("bkSave")) $("bkSave").onclick = function(){ saveBackupUniversal(false); };

var importedBackupText = "";
if($("impFile")){
  $("impFile").onchange = function(){
    var f = this.files && this.files[0];
    importedBackupText = "";
    var st = $("impFileStatus");
    if(!f){ if(st) st.textContent=""; return; }
    var r = new FileReader();
    r.onload = function(){
      importedBackupText = String(r.result || "");
      var msg = (currentLang==="en") ? ("File loaded: " + f.name + " — choose Merge or Replace.") : ("تم تحميل الملف: " + f.name + " — اختر دمج أو استبدال.");
      if(st) st.textContent = msg;
      bmsg(msg);
    };
    r.readAsText(f);
  };
}
function readIn(){
  if(!importedBackupText || !importedBackupText.trim()){
    bmsg((currentLang==="en") ? "Please choose a backup file (.json) first." : "يرجى اختيار ملف النسخة الاحتياطية (.json) أولاً.");
    return Promise.resolve(null);
  }
  return unpackBackup(importedBackupText).catch(function(){
    bmsg((currentLang==="en") ? "Invalid or tampered backup file." : "ملف النسخة غير صالح أو تم التلاعب به. تأكد أنه ملف أصلي من هذا البرنامج.");
    return null;
  });
}
$("impMerge").onclick=function(){
  readIn().then(function(o){
    if(!o) return;
    var confirmMsg = (currentLang==="en")
      ? ("Merge " + o.data.length + " transactions and " + o.inv.length + " items with current data?")
      : ("دمج "+o.data.length+" عملية و"+o.inv.length+" صنف مع بياناتك الحالية؟");
    if(!confirm(confirmMsg)) return;
    Object.keys(o.tomb).forEach(function(k){ tomb[k]=Math.max(tomb[k]||0,o.tomb[k]); });
    var have={}; data.forEach(function(e){ have[e.id]=1; });
    var add=0; o.data.forEach(function(e){ if(!have[e.id]&&!tomb[e.id]){ data.push(e); add++; } });
    data=data.filter(function(e){ return !tomb[e.id]; }); data.sort(function(a,b){ return a.id-b.id; });
    var im={}; inv.forEach(function(i){ im[i.id]=i; });
    var addi=0, upd=0;
    o.inv.forEach(function(i){
      if(tomb[i.id]) return; var l=im[i.id];
      if(!l){ inv.push(i); addi++; }
      else if((i.upd||0)>(l.upd||0)){ Object.keys(l).forEach(function(k){ delete l[k]; }); Object.keys(i).forEach(function(k){ l[k]=i[k]; }); upd++; }
    });
    inv=inv.filter(function(i){ return !tomb[i.id]; });
    var rm={}; rep.forEach(function(tVal){ rm[tVal.id]=tVal; });
    o.rep.forEach(function(tVal){ if(tomb[tVal.id]) return; var l=rm[tVal.id]; if(!l) rep.push(tVal); else if((tVal.upd||0)>(l.upd||0)){ Object.keys(l).forEach(function(k){ delete l[k]; }); Object.keys(tVal).forEach(function(k){ l[k]=tVal[k]; }); } });
    rep=rep.filter(function(tVal){ return !tomb[tVal.id]; });
    var ra={}; regArchive.forEach(function(x){ ra[x.id]=1; });
    o.regArchive.forEach(function(x){ if(!ra[x.id]) regArchive.push(x); }); regArchive.sort(function(a,b){ return a.id-b.id; });
    var dm={}; debts.forEach(function(d){ dm[d.id]=d; });
    o.debts.forEach(function(d){ if(tomb[d.id]) return; var l=dm[d.id]; if(!l) debts.push(d); else if((d.upd||0)>(l.upd||0)){ Object.keys(l).forEach(function(k){ delete l[k]; }); Object.keys(d).forEach(function(k){ l[k]=d[k]; }); } });
    debts=debts.filter(function(d){ return !tomb[d.id]; });
    importedBackupText=""; if($("impFile")) $("impFile").value=""; if($("impFileStatus")) $("impFileStatus").textContent="";
    fresh(); save(); renderAll();
    bmsg((currentLang==="en")?("Synced! Added "+add+" transactions, "+addi+" items, updated "+upd+" items."):("تمت المزامنة! أُضيفت "+add+" عملية و"+addi+" صنف جديد، وحُدّث "+upd+" صنف."));
  });
};
$("impRep").onclick=function(){
  readIn().then(function(o){
    if(!o) return;
    var confirmMsg = (currentLang==="en")
      ? ("All current data will be overwritten with the backup (" + o.data.length + " transactions, " + o.inv.length + " items). Sure?")
      : ("سيتم حذف كل بياناتك الحالية على هذا الجهاز واستبدالها بالنسخة ("+o.data.length+" عملية، "+o.inv.length+" صنف). متأكد؟");
    if(!confirm(confirmMsg)) return;
    try{ archReset(); }catch(e){}
    data=o.data; inv=o.inv; rep=o.rep; tomb=o.tomb; regArchive=o.regArchive||[]; debts=o.debts||[];
    importedBackupText=""; if($("impFile")) $("impFile").value=""; if($("impFileStatus")) $("impFileStatus").textContent="";
    fresh(); save(); renderAll();
    bmsg((currentLang==="en")?"Data replaced successfully.":"تم استبدال البيانات بنجاح.");
  });
};

/* ===================== الديون ===================== */
function dRound(n){ return Math.round(n*100)/100; }
function dPaid(d){ return (d.pays||[]).reduce(function(a,p){ return a+p.amt; },0); }
function dRem(d){ var r=Math.round((d.amt-(d.off||0)-dPaid(d))*10000)/10000; return r<0.00005?0:r; }
function dFor(ref){ return ref?(_ensureRefIdx().byRef[ref]||[]):[]; }
function dRemFor(ref){ return dFor(ref).reduce(function(a,d){ return a+dRem(d); },0); }
function dAdd(o){
  var d={id:o.id||Date.now(),cust:o.cust,phone:o.phone||"",kind:o.kind,amt:o.amt,date:o.date||today(),note:o.note||"",ref:o.ref||"",desc:o.desc||"",pays:[],upd:Date.now()};
  debts.push(d); return d;
}
function dRemove(ref){
  if(!ref) return;
  debts=debts.filter(function(d){ if(d.ref===ref){ tomb[d.id]=Date.now(); return false; } return true; });
}
function dKey(d){ var p=String(d.phone||"").replace(/\D/g,""); return p?("p"+p):("n"+String(d.cust||"").trim().toLowerCase()); }
function dTag(ref){
  var r=dRemFor(ref); if(r<=0) return "";
  return '<small style="color:var(--bad);font-weight:600">'+ic("wallet")+' '+(isEn()?"Debt remaining: ":"دين متبقٍ: ")+fmt(r)+'</small>';
}

var dSel=null;
function renderDebts(){
  if(!$("dList")) return;
  var en=isEn(), f=$("dFilter").value, q=String($("dSearch").value||"").trim().toLowerCase(), showPaid=$("dShowPaid").checked;
  var tot=0, ts=0, tm=0, custs={};
  debts.forEach(function(d){ var r=dRem(d); if(r>0){ tot+=r; if(d.kind==="mnt") tm+=r; else ts+=r; custs[dKey(d)]=1; } });
  $("dTotal").textContent=fmt(tot); $("dCount").textContent=Object.keys(custs).length; $("dSalesT").textContent=fmt(ts); $("dMntT").textContent=fmt(tm);
  var dfr=debtDeferred(); $("dDefer").textContent=fmt(dfr.s+dfr.m); $("dDeferBox").style.display=wkHidePrf()?"none":"";
  var groups={}, order=[];
  debts.slice().sort(function(a,b){ return a.id-b.id; }).forEach(function(d){
    if(f!=="all" && d.kind!==f) return;
    if(!showPaid && dRem(d)<=0) return;
    if(q && (String(d.cust||"")+" "+String(d.phone||"")).toLowerCase().indexOf(q)<0) return;
    var k=dKey(d); if(!groups[k]){ groups[k]={name:d.cust,phone:d.phone,list:[]}; order.push(k); }
    var g=groups[k]; g.name=d.cust||g.name; if(d.phone) g.phone=d.phone; g.list.push(d);
  });
  order.forEach(function(k){ groups[k].rem=groups[k].list.reduce(function(a,d){ return a+dRem(d); },0); });
  order.sort(function(a,b){ return groups[b].rem-groups[a].rem; });
  var C=$("dList"); C.innerHTML="";
  if(!order.length){ C.innerHTML='<div class="empty">'+(en?"No debts to show":"لا توجد ديون لعرضها")+'</div>'; return; }
  var dRest=Math.max(0,order.length-DEBT_LIMIT);
  order.slice(0,DEBT_LIMIT).forEach(function(k){
    var g=groups[k], card=document.createElement("div"); card.className="card dcard";
    var rows=g.list.map(function(d){
      var r=dRem(d), pays=(d.pays||[]).map(function(p){ return '<span>'+esc(ymd(new Date(p.id)))+' · +'+num(p.amt)+'</span>'; }).join("");
      return '<div class="drow"><div class="dr-h"><span><span class="dbadge '+(d.kind==="mnt"?"m":"s")+'">'+(d.kind==="mnt"?(en?"Repair":"صيانة"):(en?"Sales":"مبيعات"))+'</span> '+esc(d.desc||d.note||(en?"Previous debt":"دين سابق"))+'</span>'+
        '<button class="del" data-del="'+d.id+'" aria-label="Delete">'+ic("x")+'</button></div>'+
        '<small>'+esc(d.date)+' · '+(en?"Original ":"الأصلي ")+num(d.amt)+' · '+(en?"Paid ":"المدفوع ")+num(dPaid(d))+(d.off?' · '+(en?"Returned ":"مرتجع ")+num(d.off):'')+' · <b class="'+(r>0?"bad":"ok")+'">'+(r>0?((en?"Remaining ":"المتبقي ")+fmt(r)):(en?"Settled":"مسدّد"))+'</b></small>'+
        (d.note&&d.desc?'<small>'+esc(d.note)+'</small>':'')+dCapLine(d,en)+(pays?'<div class="dpays">'+pays+'</div>':'')+'</div>';
    }).join("");
    card.innerHTML='<div class="dc-h"><div><b>'+esc(g.name||"-")+'</b>'+(g.phone?'<small style="display:block;direction:ltr;text-align:start">'+esc(g.phone)+'</small>':'<small style="display:block;color:var(--bad)">'+(en?"No phone number":"لا يوجد رقم هاتف")+'</small>')+'</div><b class="'+(g.rem>0?"bad":"ok")+'" style="font-size:18px">'+fmt(g.rem)+'</b></div>'+rows+
      (g.rem>0?'<div class="invc-a"><button class="inv-btn" data-a="pay">'+ic("cash")+'<span>'+(en?"Record payment":"تسجيل دفعة")+'</span></button><button class="inv-btn wa" data-a="wa">'+'<svg class="i f"><use href="#i-wa"/></svg>'+'<span>'+(en?"WhatsApp reminder":"تذكير واتساب")+'</span></button></div>':'');
    var pb=card.querySelector('[data-a="pay"]'); if(pb) pb.onclick=function(){ dPayOpen(g); };
    var wb=card.querySelector('[data-a="wa"]'); if(wb) wb.onclick=function(){ dRemind(g); };
    Array.prototype.forEach.call(card.querySelectorAll("[data-del]"),function(b){ b.onclick=function(){ dDel(parseFloat(b.getAttribute("data-del"))); }; });
    C.appendChild(card);
  });
  if(dRest>0) C.appendChild(_moreBtn(dRest,function(){ DEBT_LIMIT+=PG.debt; renderDebts(); }));
}
function dCapLine(d,en){
  if(wkHidePrf()) return "";
  var f=dCalc(d); if(!f||f.PT<=0) return "";
  var K=f.T-dRem(d);
  return '<small>'+(en?"Cost ":"رأس المال ")+num(f.C)+' · '+(en?"Collected ":"المحصّل ")+num(K)+' · '+(en?"Profit counted ":"الربح المحتسب ")+num(dRec(f,K))+(en?" of ":" من ")+num(f.PT)+'</small>';
}
function dDel(id){
  var d=debts.filter(function(x){ return x.id===id; })[0]; if(!d) return;
  if(!confirm(isEn()?"Delete this debt record?":"حذف سجل هذا الدين؟")) return;
  debts=debts.filter(function(x){ return x.id!==id; }); tomb[id]=Date.now(); save(); renderAll();
}
function dRemind(g){
  var en=isEn();
  if(!g.phone){ alert(en?"No phone number saved for this customer.":"لا يوجد رقم هاتف محفوظ لهذا الزبون."); return; }
  var shop=shopProfile.name||(en?"our shop":"المحل");
  var lines=g.list.filter(function(d){ return dRem(d)>0; }).map(function(d){
    return "- "+(d.desc||d.note||(en?"Previous debt":"دين سابق"))+" ("+d.date+"): "+num(dRem(d))+" "+curSymbol;
  }).join("\n");
  var msg=en
    ? ("Hello "+g.name+",\nThis is a friendly reminder that you have an outstanding balance of "+fmt(g.rem)+" at "+shop+".\n\nDetails:\n"+lines+"\n\nKindly settle it at your earliest convenience. Thank you.")
    : ("مرحباً "+g.name+"،\nنذكّركم بوجود مبلغ مستحق لدى "+shop+" قدره "+fmt(g.rem)+".\n\nالتفاصيل:\n"+lines+"\n\nنرجو التكرم بالتسديد في أقرب وقت. شكراً لتعاملكم.");
  openWhatsAppMessage(g.phone,msg);
}
function dPayUpd(){
  var so=secOn(); $("dPaySecWrap").style.display=so?"":"none";
  if(!so||!dSel){ $("dPayRndW").style.display="none"; $("dPayRnd").checked=false; return; }
  var amt=parseFloat($("dPayAmt").value), en=isEn(), diff=Math.round((dSel.rem-(isNaN(amt)?0:amt))*10000)/10000;
  var show=!isNaN(amt)&&amt>0&&diff>0.00005&&diff<=0.1*dSel.rem;
  $("dPayRndW").style.display=show?"":"none"; if(!show) $("dPayRnd").checked=false;
  if(show) $("dPayRndT").textContent=en?("Treat as full settlement; record the difference "+fmt(diff)+" = "+secFmt(diff)+" as a discount"):("اعتبار الدفعة تسديداً كاملاً وتسجيل الفرق "+fmt(diff)+" = "+secFmt(diff)+" كحسم");
}
function dPayOpen(g){
  dSel=g; var en=isEn();
  $("dPayT").textContent=(en?"Payment from ":"دفعة من ")+g.name;
  $("dPayInfo").textContent=(en?"Total remaining: ":"إجمالي المتبقي: ")+(secOn()?secBoth(g.rem):fmt(g.rem))+(en?" — applied to the oldest debts first.":" — تُسدَّد الديون الأقدم أولاً.");
  $("dPayAmt").value=g.rem; $("dPayRnd").checked=false;
  if(secOn()){ $("dPaySecL").textContent=(en?"Paid now in ":"المدفوع الآن بـ ")+secCfg.sym; $("dPaySec").value=Math.round(g.rem*secCfg.rate*100)/100; }
  dPayUpd(); $("dPayDlg").style.display="flex";
  setTimeout(function(){ try{ $("dPayAmt").select(); }catch(e){} },50);
}
$("dPayAmt").oninput=function(){ if(secOn()) $("dPaySec").value=Math.round(mNum($("dPayAmt").value)*secCfg.rate*100)/100; dPayUpd(); };
$("dPaySec").oninput=function(){ $("dPayAmt").value=Math.round(mNum($("dPaySec").value)/secCfg.rate*10000)/10000; dPayUpd(); };
$("dPayNo").onclick=function(){ $("dPayDlg").style.display="none"; dSel=null; };
$("dPayOk").onclick=function(){
  if(!dSel) return;
  var so=secOn(), r4=function(n){ return Math.round(n*10000)/10000; }, rr=function(n){ return so?r4(n):dRound(n); };
  var amt=rr(parseFloat($("dPayAmt").value)), en=isEn();
  if(isNaN(amt)||amt<=0){ $("dPayAmt").focus(); return; }
  var adj=($("dPayRndW").style.display!=="none" && $("dPayRnd").checked)?r4(dSel.rem-amt):0;
  var left=amt, k=0, now=Date.now(), lastD=null;
  var pool=dSel.list.filter(function(d){ return dRem(d)>0; }).sort(function(a,b){ return a.id-b.id; });
  pool.forEach(function(d){
    if(left<=0) return;
    var take=Math.min(left,dRem(d));
    d.pays=d.pays||[]; d.pays.push({id:now+(k++),amt:rr(take)}); d.upd=Date.now(); left=rr(left-take); lastD=d;
  });
  var applied=rr(amt-left), name=dSel.name;
  if(adj>0){
    var al=adj;
    pool.forEach(function(d){
      if(al<=0.00005) return;
      var rm=dRem(d); if(rm<=0) return;
      var take=Math.min(al,rm);
      d.pays=d.pays||[]; d.pays.push({id:now+(k++),amt:r4(take),adj:1}); d.upd=Date.now(); al=r4(al-take); lastD=d;
    });
    var bn=(lastD&&lastD.ref&&lastD.ref.charAt(0)==="b")?Number(lastD.ref.slice(1)):null, src=bn?data.filter(function(x){ return x.type==="sale"&&x.bid===bn; })[0]:null;
    data.push({id:now+500,date:today(),type:"sale",name:en?"Discount":"حسم",cat:"حسم",adj:1,note:"debt_adj",price:-adj,cost:0,qty:1,sid:null,tk:0,curr:curSymbol,bid:bn||undefined,ino:src?src.ino:undefined,cust:name,sr:secCfg.rate,ss:secCfg.sym});
  }
  save(); $("dPayDlg").style.display="none"; dSel=null; renderAll();
  toast(en?("Payment of "+(so?secBoth(applied):fmt(applied))+" recorded for "+name+(adj>0?(" — discount "+fmt(adj)):"")):("تم تسجيل دفعة "+(so?secBoth(applied):fmt(applied))+" من "+name+(adj>0?(" — حسم "+fmt(adj)):"")+(left>0?(" (الزائد "+fmt(left)+" لم يُحتسب)"):"")));
};
$("dNew").onclick=function(){ ["dnName","dnPhone","dnAmt","dnNote"].forEach(function(i){ $(i).value=""; }); $("dnKind").value="sale"; $("dNewDlg").style.display="flex"; };
$("dnNo").onclick=function(){ $("dNewDlg").style.display="none"; };
$("dnOk").onclick=function(){
  var name=$("dnName").value.trim(), amt=dRound(parseFloat($("dnAmt").value));
  if(!name){ $("dnName").focus(); return; }
  if(isNaN(amt)||amt<=0){ $("dnAmt").focus(); return; }
  dAdd({cust:name,phone:$("dnPhone").value.trim(),kind:$("dnKind").value,amt:amt,note:$("dnNote").value.trim(),desc:isEn()?"Previous debt":"دين سابق"});
  save(); $("dNewDlg").style.display="none"; renderAll();
  toast(isEn()?"Debt saved":"تم حفظ الدين");
};
var _rdD=function(){ DEBT_LIMIT=PG.debt; renderDebts(); };
$("dFilter").onchange=_rdD; $("dSearch").oninput=_deb(_rdD,200); $("dShowPaid").onchange=_rdD;
$("nD").onclick=function(){ setView("d"); };

/* ---- دين السلة ---- */
function remR(n){ return secOn()?Math.round(n*10000)/10000:dRound(n); }
function cartDebtVals(){
  var total=cartTotal(), paid=Math.max(0,mNum($("cartPaid").value));
  if(paid>total) paid=total;
  return {total:total,paid:paid,rem:remR(total-paid)};
}
function updateDebtBox(){
  var on=$("cartDebt").checked; $("cartDebtBox").style.display=on?"":"none";
  if(on){
    var dv=cartDebtVals(); $("cartRemain").textContent=fmt(dv.rem);
    var so=secOn(), en0=isEn(); $("cartPaidSecWrap").style.display=so?"":"none"; $("cartRemainSecRow").style.display=so?"":"none";
    if(so){ $("cartPaidSecL").textContent=(en0?"Paid now in ":"المدفوع الآن بـ ")+secCfg.sym; $("cartRemainSecL").textContent=(en0?"Remaining in ":"المتبقي بـ ")+secCfg.sym; $("cartRemainSec").textContent=secFmt(dv.rem); }
    var C=cart.reduce(function(a,l){ return a+l.cost*l.qty; },0), PT=dv.total-C, pn=$("cartProfNote");
    if(wkHidePrf()||dv.rem<=0) pn.textContent="";
    else pn.textContent=(isEn()?"Profit counted now: ":"الربح المحتسب الآن: ")+fmt(dRec({PT:PT,C:C},dv.paid))+(isEn()?" — capital is recovered first, profit appears after collecting the cost.":" — يُسترد رأس المال أولاً ويظهر الربح بعد تجاوز التكلفة.");
  }
}
function cartResetDebt(){ $("cartDebt").checked=false; $("cartPaid").value=0; $("cartPaidSec").value=0; $("cartPhone").value=""; updateDebtBox(); }
$("cartDebt").onchange=updateDebtBox;
$("cartPaid").oninput=function(){ if(secOn()) $("cartPaidSec").value=Math.round(mNum($("cartPaid").value)*secCfg.rate*100)/100; updateDebtBox(); };
$("cartPaidSec").oninput=function(){ if(secOn()) $("cartPaid").value=Math.round(mNum($("cartPaidSec").value)/secCfg.rate*10000)/10000; updateDebtBox(); };

/* ===== الصيانة ===== */
var mEdit=null, mDelId=null, mWFrom=null, wFilter="on", W_LIMIT=20;
/* ===== الكفالة ===== */
function wDefTerms(){ return isEn()?"Warranty does not cover breakage or water damage.":"الكفالة لا تشمل الكسر أو الماء."; }
function wFill(sel, custom, days){
  var en=isEn();
  sel.innerHTML=W_PRESETS.map(function(d){ return '<option value="'+d+'">'+wLabel(d,en)+'</option>'; }).join("")+'<option value="c">'+(en?"Custom days…":"عدد أيام آخر…")+'</option>';
  var preset=W_PRESETS.indexOf(days)>=0;
  sel.value=preset?String(days):"c"; custom.value=preset?"":days; custom.style.display=preset?"none":"";
  sel.onchange=function(){ custom.style.display=sel.value==="c"?"":"none"; if(sel.value==="c") custom.focus(); };
}
function wRead(sel, custom){ var v=sel.value==="c"?parseInt(custom.value,10):parseInt(sel.value,10); return v>0?v:0; }
function wDays(n){ return n===1?"يوم واحد":n===2?"يومان":(n%100>=3&&n%100<=10)?n+" أيام":n+" يوماً"; }
function wStatus(r){
  var en=isEn(), left=wLeft(r,today());
  if(left<0) return {on:false,text:en?("Expired "+(-left)+" days ago"):("منتهية منذ "+wDays(-left))};
  if(left===0) return {on:true,text:en?"Ends today":"تنتهي اليوم"};
  return {on:true,text:en?("Active, "+left+" days left"):("سارية، باقي "+wDays(left))};
}
function wMessage(r){
  var sn=shopProfile.name||"", en=isEn();
  return (sn?sn+"\n":"")+(en
    ? "Hello "+r.name+", your "+r.dev+" has been delivered (receipt #"+r.no+").\nWarranty: "+wLabel(r.wdays,true)+", until "+wEnd(r)+"."
    : "مرحباً "+r.name+"، تم تسليم جهازك "+r.dev+" (إيصال #"+r.no+").\nالكفالة: "+wLabel(r.wdays,false)+"، حتى "+wEnd(r)+".")
    +(r.wterms?"\n"+r.wterms:"");
}
function wSend(r){ openWhatsAppMessage(r.phone||"", wMessage(r)); }
function wBox(html){
  var d=$("wDlg");
  if(!d){ d=document.createElement("div"); d.id="wDlg"; document.body.appendChild(d); }
  d.innerHTML='<div class="card">'+html+'</div>'; d.style.display="flex"; return d;
}
/* بعد التسليم: عرض إرسال الكفالة (الإرسال بضغطة من المستخدم) */
function wOffer(r){
  var en=isEn(), d=wBox('<h2>'+(en?"Device delivered":"تم تسليم الجهاز")+'</h2><p class="hint">'+esc(r.dev)+' · '+(en?"Warranty until ":"الكفالة حتى ")+wEnd(r)+'</p>'
    +'<button type="button" class="add" id="wGo">'+(en?"Send warranty on WhatsApp":"إرسال الكفالة واتساب")+'</button><button type="button" class="add sec" id="wNo">'+(en?"Close":"إغلاق")+'</button>');
  d.querySelector("#wGo").onclick=function(){ d.style.display="none"; wSend(r); };
  d.querySelector("#wNo").onclick=function(){ d.style.display="none"; };
}
function wEdit(id){
  var r=mFind(id); if(!r||r.status!=="delivered") return;
  var en=isEn(), d=wBox('<h2>'+(en?"Warranty":"الكفالة")+' #'+r.no+'</h2><label>'+(en?"Duration (from delivery ":"المدة (من تاريخ التسليم ")+esc(r.delivered||"")+')</label><select id="weD"></select>'
    +'<input id="weC" type="number" min="1" style="margin-top:6px"><label>'+(en?"Terms":"الشروط")+'</label><textarea id="weT" rows="3"></textarea>'
    +'<button type="button" class="add" id="weOk">'+(en?"Save":"حفظ")+'</button><button type="button" class="add sec" id="weX">'+(en?"Cancel":"إلغاء")+'</button>');
  wFill(d.querySelector("#weD"), d.querySelector("#weC"), r.wdays===undefined?W_DEFAULT_DAYS:r.wdays);
  d.querySelector("#weT").value=r.wterms===undefined?wDefTerms():r.wterms;
  d.querySelector("#weOk").onclick=function(){
    r.wdays=wRead(d.querySelector("#weD"), d.querySelector("#weC")); r.wterms=d.querySelector("#weT").value.trim();
    r.wstart=r.wstart||r.delivered||today(); r.upd=Date.now(); d.style.display="none"; save(); renderAll();
    toast(en?"Warranty saved":"تم حفظ الكفالة");
  };
  d.querySelector("#weX").onclick=function(){ d.style.display="none"; };
}
/* استلام جهاز عائد ضمن الكفالة: طلب جديد مربوط بالإصلاح السابق بسعر صفر */
function wClaim(id){
  var r=mFind(id); if(!r) return;
  wTab("dev"); mClear(); mFormShow(true); mWFrom=r.id;
  $("mName").value=r.name; $("mPhone").value=r.phone||""; $("mDev").value=r.dev; $("mImei").value=r.imei||""; $("mPrice").value="0";
  $("mWarnW").innerHTML='<div class="w-note">'+(isEn()?"Warranty return for receipt #":"عودة ضمن كفالة الإيصال #")+r.no+'</div>';
  try{ $("mForm").scrollIntoView(); }catch(e){}
  $("mIssue").focus();
}
/* تنبيه عند استلام جهاز لزبون لديه كفالة سارية */
function wCheckIntake(){
  var box=$("mWarnW"); if(!box||mEdit||mWFrom) return;
  var list=findActive(rep, $("mPhone").value, $("mImei").value, today());
  box.innerHTML=list.slice(0,3).map(function(r){
    return '<div class="w-note">'+(isEn()?"Active warranty: ":"لديه كفالة سارية: ")+'<b>'+esc(r.dev)+'</b> #'+r.no+' · '+wStatus(r).text+(r.wterms?'<small>'+esc(r.wterms)+'</small>':'')
      +'<button type="button" class="qb" data-w="'+r.id+'">'+(isEn()?"Receive under warranty":"استلام ضمن الكفالة")+'</button></div>';
  }).join("");
  box.querySelectorAll("[data-w]").forEach(function(b){ b.onclick=function(){ wClaim(+b.getAttribute("data-w")); }; });
}
function wTab(t){
  if(!$("mWarr")) return;
  $("mDevices").style.display=t==="dev"?"":"none"; $("mWarr").style.display=t==="war"?"":"none";
  $("mTabs").querySelectorAll("button").forEach(function(b){ b.classList.toggle("on",b.getAttribute("data-t")===t); });
  if(t==="war") renderWarr();
}
function renderWarr(){
  var box=$("wList"); if(!box) return;
  var en=isEn(), q=$("wSearch").value.trim().toLowerCase();
  var all=rep.filter(hasWarranty);
  /* البحث يشمل السارية والمنتهية معاً */
  var rows=all.filter(function(r){
    if(q) return (r.name+" "+(r.phone||"")+" "+r.dev+" "+(r.imei||"")+" #"+r.no).toLowerCase().indexOf(q)>=0;
    return wFilter==="all" || (wFilter==="on")===(wLeft(r,today())>=0);
  }).sort(function(a,b){ var x=wLeft(a,today()), y=wLeft(b,today()); return (x<0)-(y<0) || (x<0?y-x:x-y); });
  $("wFilter").style.opacity=q?".45":"";
  $("wFilter").querySelectorAll("button").forEach(function(b){ b.classList.toggle("on",b.getAttribute("data-f")===wFilter); });
  box.innerHTML=rows.length?"":'<div class="empty">'+(en?"No warranties here":"لا توجد كفالات هنا")+'</div>';
  rows.slice(0,W_LIMIT).forEach(function(r){
    var s=wStatus(r), d=document.createElement("div"); d.className="item"; d.style.display="block";
    d.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px"><b>#'+r.no+' · '+esc(r.dev)+'</b><span class="'+(s.on?"ok":"bad")+'" style="font-weight:700;font-size:12px">'+s.text+'</span></div>'
      +'<small>'+esc(r.name)+(r.phone?' · '+esc(r.phone):'')+'</small>'+(r.issue?'<small>'+(en?"Repair: ":"العطل: ")+esc(r.issue)+'</small>':'')
      +'<small>'+(en?"From ":"من ")+r.wstart+(en?" to ":" إلى ")+wEnd(r)+' ('+wLabel(r.wdays,en)+')</small>'+(r.wterms?'<small>'+esc(r.wterms)+'</small>':'')
      +'<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">'+(s.on?'<button type="button" class="qb" data-a="c" style="width:auto;padding:0 10px;font-size:13px">'+(en?"Receive under warranty":"استلام ضمن الكفالة")+'</button>':'')
      +'<button type="button" class="qb" data-a="s" style="width:auto;padding:0 10px;font-size:13px">'+(en?"WhatsApp":"واتساب")+'</button><button type="button" class="qb" data-a="e" style="width:auto;padding:0 10px;font-size:13px">'+t("btn_edit")+'</button></div>';
    var c=d.querySelector('[data-a="c"]'); if(c) c.onclick=function(){ wClaim(r.id); };
    d.querySelector('[data-a="s"]').onclick=function(){ wSend(r); };
    d.querySelector('[data-a="e"]').onclick=function(){ wEdit(r.id); };
    box.appendChild(d);
  });
  if(rows.length>W_LIMIT) box.appendChild(_moreBtn(rows.length-W_LIMIT,function(){ W_LIMIT+=20; renderWarr(); }));
}
function mNum(v){ var n=parseFloat(v); return isNaN(n)?0:n; }
function mFormShow(on){ $("mForm").style.display=on?"":"none"; $("mNew").style.display=on?"none":""; }
function mClear(){
  ["mName","mPhone","mDev","mImei","mIssue","mAcc","mPrice","mDep"].forEach(function(i){ $(i).value=""; });
  mEdit=null; mWFrom=null; if($("mWarnW")) $("mWarnW").innerHTML=""; $("mSave").textContent=t("btn_m_save");
}
function mFind(id){ return rep.filter(function(x){ return x.id===id; })[0]; }
function repAdd(){
  var wasEdit=!!mEdit;
  var name=$("mName").value.trim(), dev=$("mDev").value.trim();
  if(!name){ $("mName").focus(); return; } if(!dev){ $("mDev").focus(); return; }
  var f={name:name,phone:$("mPhone").value.trim(),dev:dev,imei:$("mImei").value.trim(),issue:$("mIssue").value.trim(),acc:$("mAcc").value.trim(),price:mNum($("mPrice").value),dep:mNum($("mDep").value)};
  if(mEdit){
    var tItem=mFind(mEdit);
    if(tItem){ Object.keys(f).forEach(function(k){ tItem[k]=f[k]; }); tItem.upd=Date.now(); }
  } else {
    var no=rep.reduce(function(m,x){ return Math.max(m,x.no||0); },0)+1;
    var n={id:Date.now(),no:no,date:today(),status:"received",parts:[],upd:Date.now()};
    Object.keys(f).forEach(function(k){ n[k]=f[k]; });
    if(mWFrom){ var src=mFind(mWFrom); n.wfrom=mWFrom; if(src) n.wfromNo=src.no; }
    rep.push(n);
  }
  save(); mClear(); mFormShow(false); renderAll();
  toast(wasEdit?(isEn()?"Repair order updated":"تم تعديل طلب الصيانة"):(isEn()?"Repair order saved":"تم حفظ طلب الصيانة"));
}
function repEdit(id){
  var tItem=mFind(id); if(!tItem) return; mEdit=id; mWFrom=null; if($("mWarnW")) $("mWarnW").innerHTML="";
  $("mName").value=tItem.name; $("mPhone").value=tItem.phone||""; $("mDev").value=tItem.dev; $("mImei").value=tItem.imei||""; $("mIssue").value=tItem.issue||""; $("mAcc").value=tItem.acc||""; $("mPrice").value=tItem.price||""; $("mDep").value=tItem.dep||"";
  $("mSave").textContent=(currentLang==="en")?"Save Changes":"حفظ التعديل";
  mFormShow(true);
  try{ $("mForm").scrollIntoView(); }catch(e){}
}
function partsTotal(r){ return (r.parts||[]).reduce(function(a,p){ return a+p.cost*p.qty; },0); }
function undeliver(tItem){
  dRemove("r"+tItem.id);
  if(tItem.sale){ data=data.filter(function(e){ return e.id!==tItem.sale; }); tomb[tItem.sale]=Date.now(); tItem.sale=null; }
  if(tItem.saleAdj){ data=data.filter(function(e){ return e.id!==tItem.saleAdj; }); tomb[tItem.saleAdj]=Date.now(); tItem.saleAdj=null; }
  tItem.delivered=null; tItem.fprice=null; tItem.pcost=null; tItem.wstart=null;
}
function repStatus(id,st){
  var tItem=mFind(id); if(!tItem||tItem.status===st){ renderAll(); return; }
  if(st==="delivered"){
    mDelId=id;
    $("mDT").textContent=(currentLang==="en"?"Deliver: ":"تسليم: ")+tItem.dev;
    $("mFP").value=tItem.price||""; $("mPC").value=tItem.xcost||"";
    /* جهاز عائد ضمن الكفالة لا يأخذ كفالة جديدة تلقائياً */
    wFill($("mWD"), $("mWDc"), tItem.wdays!==undefined?tItem.wdays:(tItem.wfrom?0:W_DEFAULT_DAYS));
    $("mWT").value=tItem.wterms!==undefined?tItem.wterms:wDefTerms();
    if(tItem.wfrom&&!tItem.price) $("mFP").value="0"; /* إصلاح مجاني ضمن الكفالة */
    mPayTouched=false; dlgHint(); $("mDlg").style.display="flex"; return;
  }
  if(tItem.status==="delivered") undeliver(tItem);
  tItem.status=st; tItem.upd=Date.now(); save(); renderAll();
}
var mPayTouched=false;
function dlgHint(){
  var tItem=mFind(mDelId); if(!tItem) return;
  var en=currentLang==="en", pt=partsTotal(tItem), fp=mNum($("mFP").value), pc=pt+mNum($("mPC").value);
  var due=Math.max(0,fp-(tItem.dep||0));
  if(!mPayTouched) $("mPay").value=due;
  var rem=Math.max(0,dRound(due-Math.min(due,Math.max(0,mNum($("mPay").value)))));
  $("mDP").textContent=(tItem.parts&&tItem.parts.length)?((en?"Stock parts used: ":"قطع مستخدمة من المخزون: ")+tItem.parts.map(function(p){ return p.name+"×"+p.qty; }).join("، ")+(wkHidePrf()?"":" = "+fmt(pt))):"";
  $("mDS").textContent=(en?"Deposit Paid: ":"العربون المدفوع: ")+fmt(tItem.dep)+(en?" — Due Now: ":" — المستحق الآن: ")+fmt(due)+(rem>0?((en?" — Goes to debt: ":" — يُسجَّل دين: ")+fmt(rem)):"")+(wkHidePrf()?"":(rem>0?((en?" — Profit now (capital first): ":" — الربح المحتسب الآن (رأس المال أولاً): ")+fmt(dRec({PT:fp-pc,C:pc},(tItem.dep||0)+Math.min(due,Math.max(0,mNum($("mPay").value))))) ):(en?" — Profit: ":" — الربح: ")+fmt(fp-pc)));
  dlgSec();
}
function dlgSec(){
  var b=$("mDS2"); if(!b) return;
  if(!secOn()){ b.textContent=""; return; }
  var tItem=mFind(mDelId); if(!tItem){ b.textContent=""; return; }
  var en=currentLang==="en", fp=mNum($("mFP").value), due=Math.max(0,fp-(tItem.dep||0));
  b.textContent=(en?"Due now: ":"المستحق الآن: ")+fmt(due)+(en?" or ":" أو ")+secFmt(due);
}
function repDeliver(adj){
  var tItem=mFind(mDelId); if(!tItem) return;
  var fp=parseFloat($("mFP").value); if(isNaN(fp)||fp<0){ $("mFP").focus(); return; }
  var en=currentLang==="en", due=Math.max(0,fp-(tItem.dep||0));
  var pay=Math.min(due,Math.max(0,mNum($("mPay").value))), rem=dRound(due-pay);
  if(typeof adj!=="number"){
    if(secOn()&&rem===0&&due>0){ payOpen(due,function(a){ repDeliver(a); },true); return; }
    adj=0;
  }
  var xc=Math.max(0,mNum($("mPC").value)), pc=partsTotal(tItem)+xc;
  var e={id:Date.now(),date:today(),type:"mnt",name:(en?"Repair":"صيانة")+": "+tItem.dev,cat:REPAIR_CAT,price:fp,cost:pc,qty:1,sid:null,tk:0,rid:tItem.id,
         parts:(tItem.parts||[]).map(function(p){ return {sid:p.sid,name:p.name,qty:p.qty,cost:p.cost}; }),curr:curSymbol};
  data.push(e);
  if(adj!==0){ data.push({id:e.id+5,date:today(),type:"mnt",name:(adj<0?(en?"Discount":"حسم"):(en?"Extra received":"زيادة مقبوضة"))+" — "+tItem.dev,cat:REPAIR_CAT,adj:1,price:adj,cost:0,qty:1,sid:null,tk:0,rid:null,curr:curSymbol,cust:tItem.name,sr:secCfg.rate,ss:secCfg.sym}); tItem.saleAdj=e.id+5; } else { tItem.saleAdj=null; }
  tItem.sale=e.id; tItem.fprice=fp; tItem.pcost=pc; tItem.xcost=xc; tItem.delivered=today(); tItem.status="delivered"; tItem.upd=Date.now();
  tItem.wdays=wRead($("mWD"),$("mWDc")); tItem.wterms=$("mWT").value.trim(); tItem.wstart=today();
  if(rem>0) dAdd({id:e.id+1,cust:tItem.name,phone:tItem.phone||"",kind:"mnt",amt:rem,ref:"r"+tItem.id,date:today(),desc:(en?"Repair #":"صيانة #")+tItem.no+" · "+tItem.dev});
  $("mDlg").style.display="none"; mDelId=null; save(); renderAll();
  if(tItem.wdays>0) wOffer(tItem); else toast(isEn()?"Device delivered":"تم تسليم الجهاز");
}
function repDel(id){
  var tItem=mFind(id); if(!tItem) return;
  var confirmMsg = (currentLang==="en") ? "Delete this repair order? (Stock parts not yet delivered return to inventory)" : "حذف هذا الطلب؟ (القطع المسحوبة من المخزون ترجع للمخزون إن لم يُسلَّم الجهاز، وقيد التسليم المسجّل يبقى)";
  if(!confirm(confirmMsg)) return;
  if(tItem.status!=="delivered"){
    (tItem.parts||[]).forEach(function(p){ var it=inv.filter(function(i){return i.id===p.sid;})[0]; if(it) it.qty+=p.qty; });
  }
  rep=rep.filter(function(x){ return x.id!==id; }); tomb[id]=Date.now(); save(); renderAll();
}

/* ===== قطع الصيانة من المخزون ===== */
var mPartsId=null;
function partsOpen(id){ mPartsId=id; if($("mPFind")) $("mPFind").value=""; renderParts(); $("mPartsDlg").style.display="flex"; }
function fillPartsSel(){
  var q=($("mPFind")?$("mPFind").value.trim().toLowerCase():""), en=(currentLang==="en");
  var list=inv.filter(function(i){ return isPart(i) && i.qty>0 && smartMatch(i.name,q); });
  var o=list.length
    ? '<option value="">'+t("opt_no_stock")+'</option>'
    : '<option value="">'+(en?"No spare parts available":"لا توجد قطع غيار متوفرة")+'</option>';
  list.forEach(function(i){
    o+='<option value="'+i.id+'">'+esc(i.name)+' ['+t("txt_available")+' '+i.qty+']'+(wkHidePrf()?'':' · '+fmt(i.whole))+'</option>';
  });
  $("mPSel").innerHTML=o;
  if(q && list.length) $("mPSel").size=Math.min(list.length+1,7); else $("mPSel").removeAttribute("size");
  if(q && list.length===1) $("mPSel").value=String(list[0].id);
}
if($("mPFind")) $("mPFind").oninput=_deb(fillPartsSel,120);
function renderParts(){
  var r=mFind(mPartsId); if(!r){ $("mPartsDlg").style.display="none"; return; }
  $("mPT").textContent=""+r.dev;
  fillPartsSel(); $("mPQty").value=1;
  var L=$("mPList"), tot=0; L.innerHTML="";
  (r.parts||[]).forEach(function(p,ix){
    tot+=p.cost*p.qty;
    var d=document.createElement("div"); d.className="item";
    d.innerHTML='<div><b>'+esc(p.name)+'</b><small>'+p.qty+(wkHidePrf()?'':' × '+fmt(p.cost)+' = '+fmt(p.cost*p.qty))+'</small></div><button class="del" aria-label="Remove">'+ic("x")+'</button>';
    d.querySelector(".del").onclick=function(){ partsRemove(ix); };
    L.appendChild(d);
  });
  if(!(r.parts||[]).length) L.innerHTML='<div class="empty">'+(currentLang==="en"?"No parts used yet":"لم تُستخدم قطع من المخزون بعد")+'</div>';
  else if(!wkHidePrf()) L.innerHTML+='<div class="item"><b>'+(currentLang==="en"?"Total parts cost":"إجمالي تكلفة القطع")+'</b><b>'+fmt(tot)+'</b></div>';
}
function partsAdd(){
  var r=mFind(mPartsId); if(!r) return;
  var it=inv.filter(function(i){ return String(i.id)===$("mPSel").value; })[0], q=parseInt($("mPQty").value);
  if(!it||!isPart(it)){ $("mPSel").focus(); return; }
  if(!(q>=1)){ $("mPQty").focus(); return; }
  if(q>it.qty){ alert((currentLang==="en"?"Available stock is only ":"الكمية المتوفرة فقط ")+it.qty); return; }
  it.qty-=q; r.parts=r.parts||[];
  var ex=r.parts.filter(function(p){ return p.sid===it.id; })[0];
  if(ex){ ex.qty+=q; ex.cost=it.whole; } else r.parts.push({sid:it.id,name:it.name,qty:q,cost:it.whole});
  r.upd=Date.now(); save(); renderAll(); renderParts();
}
function partsRemove(ix){
  var r=mFind(mPartsId); if(!r||!r.parts[ix]) return;
  var p=r.parts[ix], it=inv.filter(function(i){ return i.id===p.sid; })[0];
  if(it) it.qty+=p.qty;
  r.parts.splice(ix,1); r.upd=Date.now(); save(); renderAll(); renderParts();
}
function wLines(r){
  if(!hasWarranty(r)) return "";
  var en=isEn();
  return (en?"\nWarranty: ":"\nالكفالة: ")+wLabel(r.wdays,en)+(en?", until ":"، حتى ")+wEnd(r)+(r.wterms?"\n"+r.wterms:"");
}
function receipt(tItem){ return receiptBase(tItem)+wLines(tItem); }
function receiptBase(tItem){
  var sName = shopProfile.name || "";
  if(currentLang==="en"){
    return sName + " - Repair Receipt #" + tItem.no + "\nDate: " + tItem.date + "\nCustomer: " + tItem.name + (tItem.phone?" ("+tItem.phone+")":"") + "\nDevice: " + tItem.dev + (tItem.imei?"\nIMEI: "+tItem.imei:"") + "\nIssue: " + (tItem.issue||"-") + (tItem.acc?"\nAccessories: "+tItem.acc:"") + "\nAgreed Price: " + fmt(tItem.price) + "\nDeposit: " + fmt(tItem.dep) + "\nRemaining: " + fmt(tItem.price-tItem.dep);
  }
  return sName + " - إيصال استلام جهاز #" + tItem.no + "\nالتاريخ: " + tItem.date + "\nالعميل: " + tItem.name + (tItem.phone?" ("+tItem.phone+")":"") + "\nالجهاز: " + tItem.dev + (tItem.imei?"\nIMEI: "+tItem.imei:"") + "\nالعطل: " + (tItem.issue||"-") + (tItem.acc?"\nالملحقات: "+tItem.acc:"") + "\nالسعر المتفق عليه: " + fmt(tItem.price) + "\nالعربون: " + fmt(tItem.dep) + "\nالمتبقي: " + fmt(tItem.price-tItem.dep);
}
function copyToClipboard(text, onSuccess, onFail){
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(onSuccess).catch(function(){ fallbackCopy(text, onSuccess, onFail); });
  } else { fallbackCopy(text, onSuccess, onFail); }
}
function fallbackCopy(text, onSuccess, onFail){
  try {
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.left = "-9999px"; ta.style.top = "0";
    document.body.appendChild(ta); ta.focus(); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta);
    if(ok){ onSuccess(); } else { if(onFail) onFail(); }
  } catch(e){ if(onFail) onFail(); }
}
function copyReceipt(tItem){
  var x = receipt(tItem);
  var done = function(){
    $("mMsg").textContent = (currentLang==="en")
      ? ("Receipt #" + tItem.no + " copied to clipboard ")
      : ("تم نسخ إيصال الطلب #" + tItem.no + " بنجاح الصقه في رسالة للعميل.");
    setTimeout(function(){ if($("mMsg").textContent.indexOf("#" + tItem.no) !== -1) $("mMsg").textContent = ""; }, 4000);
  };
  var fail = function(){ window.prompt((currentLang==="en")?"Copy receipt:":"انسخ الإيصال:", x); };
  copyToClipboard(x, done, fail);
}
function renderMnt(){
  if($("mWarr")&&$("mWarr").style.display!=="none") renderWarr();
  var w=0,r=0,due=0;
  rep.forEach(function(tItem){ if(tItem.status==="received"||tItem.status==="working") w++; if(tItem.status==="ready"){ r++; due+=tItem.price-tItem.dep; } });
  $("mWork").textContent=w; $("mReady").textContent=r; $("mDue").textContent=fmt(due);
  var sd=sums($("day").value||today());
  $("mRev").textContent=fmt(sd.ms); $("mPCost").textContent=fmt(sd.mc); $("mProf").textContent=fmt(sd.mp); $("mProf").className=sd.mp>=0?"ok":"bad";
  var f=$("mFilter").value, q=String($("mSearch").value||"").trim().toLowerCase();
  var L=rep.filter(function(tItem){
    if(f==="act"&&!(tItem.status==="received"||tItem.status==="working"||tItem.status==="ready")) return false;
    if(f!=="all"&&f!=="act"&&tItem.status!==f) return false;
    if(q&&(tItem.name+" "+(tItem.phone||"")+" "+tItem.dev+" "+(tItem.imei||"")+" #"+tItem.no).toLowerCase().indexOf(q)<0) return false;
    return true;
  }).sort(function(a,b){ return b.id-a.id; });
  var C=$("mList"); C.innerHTML=L.length?"":'<div class="empty">'+t("empty_mnt")+'</div>';
  var mRest=Math.max(0,L.length-MNT_LIMIT);
  L.slice(0,MNT_LIMIT).forEach(function(tItem){
    var d=document.createElement("div"); d.className="item"; d.style.display="block";
    var opts=Object.keys(MS).map(function(k){ return '<option value="'+k+'"'+(k===tItem.status?" selected":"")+'>'+MS[k]+'</option>'; }).join("");
    var fin=tItem.status==="delivered";
    var phoneHtml = tItem.phone ? ' · <a href="javascript:void(0)" class="wa-link" data-ph="'+esc(tItem.phone)+'" data-dev="'+esc(tItem.dev)+'" data-name="'+esc(tItem.name)+'">'+ic("message")+' '+esc(tItem.phone)+'</a>' : '';
    
    var issueTxt = (currentLang==="en") ? "Issue: " : "العطل: ";
    var accTxt = (currentLang==="en") ? "Accessories: " : "ملحقات: ";
    var recTxt = (currentLang==="en") ? "Received: " : "استلام: ";
    var delivTxt = (currentLang==="en") ? " · Delivered: " : " · تسليم: ";
    var priceDetails = fin
      ? ((currentLang==="en"?"Final Price ":"السعر النهائي ")+fmt(tItem.fprice)+' · '+(currentLang==="en"?"Parts Cost ":"تكلفة القطع ")+fmt(tItem.pcost)+(wkHidePrf()?'':' · '+(currentLang==="en"?"Profit ":"ربح ")+fmt(profitNow("r"+tItem.id,tItem.fprice-tItem.pcost))))
      : ((currentLang==="en"?"Price ":"السعر ")+fmt(tItem.price)+' · '+(currentLang==="en"?"Deposit ":"عربون ")+fmt(tItem.dep)+' · '+(currentLang==="en"?"Remaining ":"المتبقي ")+fmt(tItem.price-tItem.dep));

    d.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px"><b>#'+tItem.no+' · '+esc(tItem.dev)+'</b><span class="'+(tItem.status==="ready"?"ok":(tItem.status==="unrep"?"bad":""))+'">'+MS[tItem.status]+'</span></div>'
      +'<small>'+esc(tItem.name)+phoneHtml+'</small>'
      +(tItem.issue?'<small>'+issueTxt+esc(tItem.issue)+'</small>':'')+(tItem.acc?'<small>'+accTxt+esc(tItem.acc)+'</small>':'')
      +'<small>'+recTxt+tItem.date+(tItem.delivered?delivTxt+tItem.delivered:'')+'</small>'
      +'<small>'+priceDetails+'</small>'+(tItem.wfromNo?'<small>'+(currentLang==="en"?"Warranty return of #":"عودة ضمن كفالة #")+tItem.wfromNo+'</small>':'')
      +(hasWarranty(tItem)?'<small class="'+(wStatus(tItem).on?"ok":"bad")+'">'+(currentLang==="en"?"Warranty: ":"الكفالة: ")+wStatus(tItem).text+'</small>':'')
      +(fin?'<button type="button" class="qb" data-a="w" style="width:auto;padding:0 10px;font-size:13px">'+(currentLang==="en"?"Warranty":"الكفالة")+'</button>':'')+dTag("r"+tItem.id)+((tItem.parts&&tItem.parts.length)?'<small>'+ic("chip")+' '+tItem.parts.map(function(p){ return esc(p.name)+'×'+p.qty; }).join('، ')+'</small>':'')
      +'<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center"><select class="ms" style="flex:1;min-width:130px">'+opts+'</select><button class="qb" data-a="e" style="width:auto;padding:0 10px;font-size:13px">'+t("btn_edit")+'</button><button class="qb" data-a="r" style="width:auto;padding:0 10px;font-size:13px">'+t("btn_receipt")+'</button>'+(fin?'':'<button class="qb" data-a="p" style="width:auto;padding:0 10px;font-size:13px">'+t("btn_parts")+'</button>')+'<button class="del" data-a="d" aria-label="Delete">'+ic("x")+'</button></div>';

    var waBtn = d.querySelector(".wa-link");
    if(waBtn){
      waBtn.onclick = function(e){
        e.preventDefault();
        openWhatsAppMessage(this.getAttribute("data-ph"), (currentLang==="en"?"Regarding device ":"بخصوص جهاز ") + this.getAttribute("data-dev"));
      };
    }
    d.querySelector(".ms").onchange=function(){ repStatus(tItem.id,this.value); };
    d.querySelector('[data-a="e"]').onclick=function(){ repEdit(tItem.id); };
    d.querySelector('[data-a="r"]').onclick=function(){ copyReceipt(tItem); };
    d.querySelector('[data-a="d"]').onclick=function(){ repDel(tItem.id); };
    var wb=d.querySelector('[data-a="w"]'); if(wb) wb.onclick=function(){ wEdit(tItem.id); };
    var pb=d.querySelector('[data-a="p"]'); if(pb) pb.onclick=function(){ partsOpen(tItem.id); };
    C.appendChild(d);
  });
  if(mRest>0) C.appendChild(_moreBtn(mRest,function(){ MNT_LIMIT+=PG.mnt; renderMnt(); }));
}
if($("mTabs")){
  $("mTabs").querySelectorAll("button").forEach(function(b){ b.onclick=function(){ wTab(b.getAttribute("data-t")); }; });
  $("wFilter").querySelectorAll("button").forEach(function(b){ b.onclick=function(){ wFilter=b.getAttribute("data-f"); W_LIMIT=20; $("wSearch").value=""; renderWarr(); }; });
  $("wSearch").oninput=_deb(function(){ W_LIMIT=20; renderWarr(); },200);
  $("mPhone").addEventListener("input",_deb(wCheckIntake,200));
  $("mImei").addEventListener("input",_deb(wCheckIntake,200));
}
$("mNew").onclick=function(){ mClear(); mFormShow(true); $("mName").focus(); };
$("mCancel").onclick=function(){ mClear(); mFormShow(false); };
$("mSave").onclick=function(){ repAdd(); };
var _rdM=function(){ MNT_LIMIT=PG.mnt; renderMnt(); };
$("mFilter").onchange=_rdM; $("mSearch").oninput=_deb(_rdM,200);
$("mFP").oninput=dlgHint; $("mPC").oninput=dlgHint; $("mPay").oninput=function(){ mPayTouched=true; dlgHint(); };
$("mPAdd").onclick=function(){ partsAdd(); };
$("mPClose").onclick=function(){ $("mPartsDlg").style.display="none"; mPartsId=null; renderAll(); };
$("mDNo").onclick=function(){ $("mDlg").style.display="none"; mDelId=null; renderAll(); };
$("mDOk").onclick=function(){ repDeliver(); };
renderMnt();

/* ===== وضع العامل ===== */
var WKDEF={ret:false,exp:false,del:false,stk:false,prf:false,rep:false,reg:false}, wkFail=0, wkUntil=0;
try{ wkUntil=parseInt(localStorage.getItem("telecom_wk_until"))||0; }catch(e){}
function wkSave(){ try{ localStorage.setItem(WKK,JSON.stringify(WK)); }catch(e){} }
function b2h(u){ return Array.prototype.map.call(new Uint8Array(u),function(x){ return ("0"+x.toString(16)).slice(-2); }).join(""); }
function rnd(n){ var a=new Uint8Array(n); crypto.getRandomValues(a); return b2h(a); }
function pbk(pin,saltHex){
  var salt=new Uint8Array(saltHex.match(/../g).map(function(h){ return parseInt(h,16); }));
  return crypto.subtle.importKey("raw",new TextEncoder().encode(String(pin)),"PBKDF2",false,["deriveBits"])
    .then(function(k){ return crypto.subtle.deriveBits({name:"PBKDF2",salt:salt,iterations:50000,hash:"SHA-256"},k,256); }).then(b2h);
}
function wkSetPin(pin){
  var s=rnd(16), rs=rnd(16), rc=rnd(4).toUpperCase();
  return Promise.all([pbk(pin,s),pbk(rc,rs)]).then(function(h){
    WK.salt=s; WK.hash=h[0]; WK.rsalt=rs; WK.rhash=h[1];
    if(!WK.perms||!Object.keys(WK.perms).length) WK.perms=Object.assign({},WKDEF);
    wkSave(); return rc;
  });
}
function wkCheck(pin){ return pbk(pin,WK.salt).then(function(h){ return h===WK.hash; }); }
function wkCheckRec(c){ return pbk(String(c).trim().toUpperCase(),WK.rsalt).then(function(h){ return h===WK.rhash; }); }
var _wkDenyTimer = null;
function updateWkButtonUI(denyMsg){
  var btn = $("wkOpen");
  if(!btn) return;
  var en = (currentLang === "en");
  var on = !!(WK && WK.on);
  if(on){
    btn.className = "add dng wk-btn-on";
    var label = denyMsg || (en ? "Worker Mode Active" : "وضع العامل مفعّل");
    var pill = en ? "Unlock" : "فك التقييد";
    btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><svg class="i"><use href="#i-lock"/></svg><span>' + esc(label) + '</span></span><span class="wk-pill">' + esc(pill) + '</span>';
  } else {
    btn.className = "add sec";
    btn.innerHTML = '<svg class="i"><use href="#i-lock"/></svg><span data-i18n="wk_open">' + esc(t("wk_open")) + '</span>';
  }
}
function wkTxtReset(){
  if($("wkTxt")) $("wkTxt").textContent = t("wk_active");
  updateWkButtonUI();
}
function wkDeny(){
  var msg = (currentLang === "en") ? "Owner permission required" : "هذه العملية لصاحب المحل فقط";
  if($("wkTxt")) $("wkTxt").textContent = msg;
  updateWkButtonUI(msg);
  clearTimeout(_wkDenyTimer);
  _wkDenyTimer = setTimeout(wkTxtReset, 2600);
}
function syncWorkerDateLock(skipRender){
  var el=$("day"); if(!el) return;
  var on=!!WK.on;
  if(on){
    var td=today(), changed=(el.value!==td);
    el.value=td;
    el.disabled=true;
    el.readOnly=true;
    el.style.opacity="0.65";
    el.style.cursor="not-allowed";
    el.title=(currentLang==="en")?"Locked to today's date in Worker Mode":"مقفل على تاريخ اليوم تلقائياً في وضع العامل";
    if(changed && !skipRender) renderAll();
  } else {
    el.disabled=false;
    el.readOnly=false;
    el.style.opacity="";
    el.style.cursor="";
    el.title="";
  }
}
function wkApply(){
  var on=!!WK.on, b=document.body.classList, P=WK.perms||{};
  b.toggle("wk",on); ["ret","exp","del","stk","prf","rep","reg"].forEach(function(k){ b.toggle("wk-"+k,on&&!!P[k]); });
  if($("wkBar")) $("wkBar").style.display="none";
  updateWkButtonUI();
  try{ $("rstBtn").parentNode.style.display=on?"none":""; }catch(e){}
  syncWorkerDateLock(true);
  if(on){ setMode("sale"); setView("h"); }
  renderAll();
}
function wkPaint(){
  var has=!!WK.hash, P=WK.perms||{};
  $("wkNoPin").style.display=has?"none":""; $("wkHasPin").style.display=has?"":"none";
  [["pRet","ret"],["pExp","exp"],["pDel","del"],["pStk","stk"],["pPrf","prf"],["pRep","rep"],["pReg","reg"]].forEach(function(a){ $(a[0]).checked=!!P[a[1]]; });
}

var _sv2=setView;
setView=function(v){
  if(WK.on){ var P=WK.perms||{}; if(v==="b"||v==="w"||((v==="r"||v==="x"||v==="a")&&!P.rep)) v="h"; }
  _sv2(v); $("vWk").style.display=v==="w"?"":"none"; if(v==="w") wkPaint();
};
var WKB={del:"del",delInv:"del",dDel:"del",repDel:"del",stk:"stk",delItem:"stk",invEdit:"stk",invEditSave:"stk"};
Object.keys(WKB).forEach(function(n){ var f=window[n], need=WKB[n]; if(typeof f!=="function") return;
  window[n]=function(){ if(WK.on&&(need==="x"||!(WK.perms&&WK.perms[need]))){ wkDeny(); return; } return f.apply(this,arguments); }; });
[["iAdd","stk"],["impMerge","x"],["impRep","x"],["rstYes","x"]].forEach(function(a){ var el=$(a[0]); if(!el) return; var f=el.onclick, need=a[1];
  el.onclick=function(ev){ if(WK.on&&(need==="x"||!(WK.perms&&WK.perms[need]))){ wkDeny(); return; } return f&&f.call(this,ev); }; });
var _ab=$("addBtn").onclick;
$("addBtn").onclick=function(ev){ var P=WK.perms||{}; if(WK.on&&((mode==="ret"&&!P.ret)||(mode==="exp"&&!P.exp))){ wkDeny(); return; } return _ab.call(this,ev); };

$("wkOpen").onclick=function(){
  if(WK && WK.on){
    $("wkIn").value="";
    $("wkDM").textContent="";
    $("wkDlg").style.display="flex";
    setTimeout(function(){ try{ $("wkIn").focus(); }catch(e){} }, 50);
  } else {
    setView("w");
  }
};
$("wkBack").onclick=function(){ setView("h"); };
$("wkSavePin").onclick=function(){
  var a=$("wkP1").value, b=$("wkP2").value, m=$("wkMsg");
  if(!(window.crypto&&crypto.subtle)){ m.textContent="Crypto API not supported."; return; }
  if(a.length<4){ m.textContent=(currentLang==="en")?"PIN must be at least 4 digits.":"الكود يجب أن يكون 4 خانات على الأقل."; return; }
  if(a!==b){ m.textContent=(currentLang==="en")?"PINs do not match.":"الكودان غير متطابقين."; return; }
  wkSetPin(a).then(function(rc){
    $("wkP1").value=""; $("wkP2").value=""; wkPaint();
    m.textContent=(currentLang==="en")?("PIN saved Recovery code: "+rc):("تم حفظ الكود رمز الاسترجاع (يظهر مرة واحدة): "+rc+" — اكتبه واحتفظ به، تحتاجه إن نسيت الكود.");
  });
};
[["pRet","ret"],["pExp","exp"],["pDel","del"],["pStk","stk"],["pPrf","prf"],["pRep","rep"],["pReg","reg"]].forEach(function(a){ $(a[0]).onchange=function(){ WK.perms=WK.perms||{}; WK.perms[a[1]]=this.checked; wkSave(); }; });
$("wkOn").onclick=function(){ WK.on=true; wkSave(); $("wkMsg").textContent=""; wkApply(); };
$("wkChg").onclick=function(){
  var o=$("wkOldP").value, n=$("wkNewP").value, m=$("wkMsg");
  if(n.length<4){ m.textContent=(currentLang==="en")?"New PIN must be at least 4 digits.":"الكود الجديد يجب أن يكون 4 خانات على الأقل."; return; }
  wkCheck(o).then(function(ok){
    if(!ok){ m.textContent=(currentLang==="en")?"Current PIN is incorrect.":"الكود الحالي غير صحيح."; return; }
    return wkSetPin(n).then(function(rc){
      $("wkOldP").value=""; $("wkNewP").value="";
      m.textContent=(currentLang==="en")?("PIN changed New recovery code: "+rc):("تم تغيير الكود رمز الاسترجاع الجديد: "+rc+" — احتفظ به.");
    });
  });
};

$("wkExit").onclick=function(){ $("wkIn").value=""; $("wkDM").textContent=""; $("wkDlg").style.display="flex"; };
$("wkNo").onclick=function(){ $("wkDlg").style.display="none"; };
$("wkOk").onclick=function(){
  var left=Math.ceil((wkUntil-Date.now())/1000);
  if(left>0){ $("wkDM").textContent=(currentLang==="en")?("Too many attempts. Wait "+left+"s."):("محاولات كثيرة خاطئة. انتظر "+left+" ثانية."); return; }
  wkCheck($("wkIn").value).then(function(ok){
    if(ok){ wkFail=0; WK.on=false; wkSave(); $("wkIn").value=""; $("wkDlg").style.display="none"; wkApply(); return; }
    wkFail++;
    if(wkFail>=5){ wkFail=0; wkUntil=Date.now()+60000; try{ localStorage.setItem("telecom_wk_until",String(wkUntil)); }catch(e){} $("wkDM").textContent=(currentLang==="en")?"Too many attempts. Wait 1 min.":"محاولات كثيرة خاطئة. انتظر دقيقة."; }
    else $("wkDM").textContent=(currentLang==="en")?"Incorrect PIN.":"الكود غير صحيح.";
  });
};
$("wkRecOk").onclick=function(){
  wkCheckRec($("wkRec").value).then(function(ok){
    if(!ok){ $("wkDM").textContent=(currentLang==="en")?"Invalid recovery code.":"رمز الاسترجاع غير صحيح."; return; }
    WK.on=false; WK.salt=WK.hash=WK.rsalt=WK.rhash=null; wkSave(); $("wkRec").value=""; $("wkDlg").style.display="none"; wkApply(); setView("w");
    $("wkMsg").textContent=(currentLang==="en")?"Unlocked. Please create a new owner PIN.":"تم فك التقييد. أنشئ كود مالك جديداً.";
  });
};
wkApply();


/* ===== الإعدادات: قائمة رئيسية وصفحات مستقلة ===== */
function ic(n,c){ return '<svg class="i'+(c?' '+c:'')+'"><use href="#i-'+n+'"/></svg>'; }
function settingsMenu(){
  if($("setMenu")) $("setMenu").style.display="";
  document.querySelectorAll("#vBak .sp").forEach(function(p){ p.style.display="none"; });
  window.scrollTo(0,0);
}
function settingsOpen(k){
  $("setMenu").style.display="none";
  document.querySelectorAll("#vBak .sp").forEach(function(p){ p.style.display=(p.id==="sp-"+k)?"":"none"; });
  window.scrollTo(0,0);
}
document.querySelectorAll("#vBak .mrow[data-sp]").forEach(function(b){ b.onclick=function(){ settingsOpen(b.getAttribute("data-sp")); }; });
document.querySelectorAll("#vBak .sp-back").forEach(function(b){
  b.onclick=function(){
    var back=b.getAttribute("data-back");
    if(back) settingsOpen(back); else settingsMenu();
  };
});
$("btnContactWa").onclick=function(){
  var msg=isEn()?"Hello, I'm contacting you about the Star POS app.":"مرحباً، أتواصل معك بخصوص تطبيق Star POS.";
  window.open("https://wa.me/963931498598?text="+encodeURIComponent(msg),"_blank");
};

/* ===== ضبط المصنع ===== */
$("rstBtn").onclick = function(){ $("rstBox").style.display = ""; $("rstBtn").style.display = "none"; $("rstMsg").textContent = ""; };
$("rstNo").onclick = function(){ $("rstBox").style.display = "none"; $("rstBtn").style.display = ""; };
$("rstYes").onclick = function(){
  [KEY, INV, TOMB, LB, REPK, REG_ARCHIVE_KEY, "star_current_shift_start", "star_inv_no", DEBTK, "star_sec_on", "star_sec_sym", "star_sec_rate", "star_sec_print"].forEach(function(k){ try{ localStorage.removeItem(k); }catch(e){} try{ StarDB.removeItem(k); }catch(e){} });
  StarDB.flush();
  try{ archReset(); }catch(e){}
  data = []; inv = []; rep = []; regArchive = []; debts = []; tomb = {}; snap = {}; currentShiftStart = 0; cart = [];
  ["name","price","cost","amt","inote","iname","iwhole","iretail"].forEach(function(i){ var el=$(i); if(el) el.value=""; });
  importedBackupText=""; if($("impFile")) $("impFile").value=""; if($("impFileStatus")) $("impFileStatus").textContent="";
  if($("qty")) $("qty").value = 1; if($("iqty")) $("iqty").value = 1;
  if($("day")) $("day").value = today(); if($("rday")) $("rday").value = today();
  try{ localStorage.setItem(BK_FIRST_KEY, String(Date.now())); localStorage.removeItem("star_dismissed_notifs_v1"); }catch(e){}
  setMode("sale"); setView("s"); bkInfo(); bmsg("");
  $("rstBox").style.display = "none"; $("rstBtn").style.display = "";
  renderAll();
  $("rstMsg").textContent = (currentLang==="en") ? "Factory reset completed " : "تمت استعادة ضبط المصنع بنجاح ";
};

/* ===== إدارة وتنسيق إصدار التطبيق (v1.0 -> v1.9 -> v2.0) ===== */
var APP_VERSION = "v3.2";
function formatAppVersion(raw){
  if(!raw) return APP_VERSION;
  var s = String(raw).trim().replace(/^v/i, "");
  var parts = s.split(".");
  if(parts.length >= 2){
    var maj = parseInt(parts[0], 10);
    var min = parseInt(parts[1], 10);
    if(!isNaN(maj) && !isNaN(min)){
      return "v" + maj + "." + min;
    }
  } else if(parts.length === 1){
    var num = parseInt(parts[0], 10);
    if(!isNaN(num)) return "v" + num + ".0";
  }
  return "v1.0";
}

function updateAppVersionUI(rawVer){
  var ver = formatAppVersion(rawVer);
  APP_VERSION = ver;
  if($("appVersionTxt")) $("appVersionTxt").textContent = ver;
  if($("aboutVer")) $("aboutVer").textContent = ver;
  if($("licFootVer")) $("licFootVer").textContent = ver;
}

updateAppVersionUI(APP_VERSION);
if(window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App){
  window.Capacitor.Plugins.App.getInfo().then(function(info){
    if(info && info.version){
      updateAppVersionUI(info.version);
    }
  }).catch(function(){});
} else if(window.electronAPI && window.electronAPI.getAppVersion){
  window.electronAPI.getAppVersion().then(function(ver){
    if(ver){
      updateAppVersionUI(ver);
    }
  }).catch(function(){});
}

function applyLang(lang){
  currentLang = lang;
  try{ localStorage.setItem("telecom_lang", lang); }catch(e){}
  var isEn = (lang === "en");
  
  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  
  if($("btnLangAr")) $("btnLangAr").className = isEn ? "lang-btn" : "lang-btn on";
  if($("btnLangEn")) $("btnLangEn").className = isEn ? "lang-btn on" : "lang-btn";

  MS = MS_LANG[lang] || MS_LANG.ar;

  var dict = I18N[lang] || I18N.ar;
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var k = el.getAttribute("data-i18n");
    if(dict[k]){
      if(el.tagName === "INPUT" || el.tagName === "TEXTAREA"){
        el.value = dict[k];
      } else if(dict[k].indexOf("<b>") > -1){
        el.innerHTML = dict[k];
      } else {
        el.textContent = dict[k];
      }
    }
  });

  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    var phKey = el.getAttribute("data-i18n-ph");
    if(dict[phKey]) el.placeholder = dict[phKey];
  });

  var currentCatVal = $("cat") ? $("cat").value : "";
  var cats = CATEGORIES_DATA[lang] || CATEGORIES_DATA.ar;
  var catHtml = CATEGORIES_DATA.ar.slice(0,6).map(function(c,ix){ return '<option value="'+c+'">'+cats[ix]+'</option>'; }).join("");
  if($("cat")) $("cat").innerHTML = catHtml;
  if($("icat")) $("icat").innerHTML = catHtml;
  if(currentCatVal && $("cat")) $("cat").value = currentCatVal;

  if(mode === "ret") $("addBtn").textContent = t("btn_add_ret");
  else $("addBtn").textContent = t("btn_add");

  if($("nB")) $("nB").title = t("tab_set");
  if($("nN")) $("nN").title = t("tab_notif");
  updateItemsForSelectedCategory();
  renderAll();
  bkInfo();
}

if($("btnLangAr")) $("btnLangAr").onclick = function(){ applyLang("ar"); };
if($("btnLangEn")) $("btnLangEn").onclick = function(){ applyLang("en"); };

/* ===== إعدادات هوية المحل واللوغو ===== */
var shopDirty=false;
["inShopName","inShopPhone","inShopAddr","inInvFooter","selPaper"].forEach(function(id){
  ["input","change"].forEach(function(ev){ if($(id)) $(id).addEventListener(ev,function(){ shopDirty=true; }); });
});
function renderShopProfile(){
  if(!shopDirty){
    if($("inShopName")) $("inShopName").value = shopProfile.name;
    if($("inShopPhone")) $("inShopPhone").value = shopProfile.phone;
    if($("inShopAddr")) $("inShopAddr").value = shopProfile.addr || "";
    if($("inInvFooter")) $("inInvFooter").value = shopProfile.footer || "";
    if($("selPaper")) $("selPaper").value = shopProfile.paper || "80";
  }
  if($("shopDisplayTitle")) $("shopDisplayTitle").textContent = shopProfile.name || "Star POS";
  
  var topImg = $("topShopLogo");
  var prevImg = $("logoPreviewImg");
  var prevWrap = $("logoPreviewWrap");

  if(shopProfile.logo){
    if(topImg){ topImg.src = shopProfile.logo; topImg.style.display = "block"; }
    if(prevImg){ prevImg.src = shopProfile.logo; }
    if(prevWrap){ prevWrap.style.display = "flex"; }
  } else {
    if(topImg){ topImg.src = "./icon-192.png"; topImg.style.display = "block"; }
    if(prevWrap){ prevWrap.style.display = "none"; }
  }
}

function compressLogoDataUrl(dataUrl, maxDim, quality, cb){
  try{
    var img = new Image();
    img.onload = function(){
      var w = img.width || 1, h = img.height || 1;
      var scale = Math.min(1, (maxDim || 320) / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * scale));
      var ch = Math.max(1, Math.round(h * scale));
      var c = document.createElement("canvas");
      c.width = cw; c.height = ch;
      var ctx = c.getContext("2d");
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, cw, ch);
      var out = c.toDataURL("image/jpeg", quality || 0.82);
      cb(out && out.length < dataUrl.length ? out : dataUrl);
    };
    img.onerror = function(){ cb(dataUrl); };
    img.src = dataUrl;
  }catch(e){ cb(dataUrl); }
}
if($("inShopLogoFile")){
  $("inShopLogoFile").onchange = function(){
    var file = this.files && this.files[0];
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(e){
      compressLogoDataUrl(e.target.result, 320, 0.82, function(compressed){
        shopProfile.logo = compressed;
        renderShopProfile();
      });
    };
    reader.readAsDataURL(file);
  };
}

if($("btnRemoveLogo")){
  $("btnRemoveLogo").onclick = function(){
    shopProfile.logo = "";
    if($("inShopLogoFile")) $("inShopLogoFile").value = "";
    renderShopProfile();
  };
}

if($("btnSaveShopProfile")){
  $("btnSaveShopProfile").onclick = function(){
    shopProfile.name = $("inShopName").value.trim();
    shopProfile.phone = $("inShopPhone").value.trim();
    shopProfile.addr = $("inShopAddr").value.trim();
    shopProfile.footer = $("inInvFooter").value.trim();
    shopProfile.paper = $("selPaper").value || "80";
    try {
      localStorage.setItem("star_shop_addr", shopProfile.addr);
      localStorage.setItem("star_inv_footer", shopProfile.footer);
      localStorage.setItem("star_paper", shopProfile.paper);
      localStorage.setItem("star_shop_name", shopProfile.name);
      localStorage.setItem("star_shop_phone", shopProfile.phone);
      localStorage.setItem("star_shop_logo", shopProfile.logo || "");
    } catch(e){}
    shopDirty=false;
    renderShopProfile();
    bmsg(currentLang==="en" ? "Shop profile & logo saved " : "تم حفظ بيانات المحل واللوغو بنجاح ");
  };
}

/* ===== إعدادات العملة بدون سعر صرف ===== */
$("selCurrency").value = curSymbol;
$("selCurrency").onchange = function(){
  if((data.length||debts.length) && !confirm(isEn()?"Changing the currency only changes the symbol: existing amounts are NOT converted (100 "+curSymbol+" will show as 100 "+$("selCurrency").value+"). Continue?":"تغيير العملة يبدّل الرمز فقط ولا يحوّل المبالغ المسجلة (100 "+curSymbol+" ستظهر 100 "+$("selCurrency").value+"). متابعة؟")){ $("selCurrency").value=curSymbol; return; }
  curSymbol = $("selCurrency").value;
  try {
    localStorage.setItem("star_curr_sym", curSymbol);
  } catch(e){}
  bmsg(currentLang==="en" ? "Currency saved " : "تم حفظ العملة بنجاح ");
  renderAll();
};

/* ===== العملة الثانوية: الإعدادات ===== */
function secUi(){
  $("secOn").checked=secCfg.on; $("secSym").value=secCfg.sym; $("secRate").value=secCfg.rate||"";
  var en1=currentLang==="en"; $("secPrintL").textContent=en1?"Print invoice in:":"طباعة الفاتورة بـ:";
  var po=$("secPrint").options; po[0].textContent=en1?"Both currencies":"كلا العملتين"; po[1].textContent=en1?"Main currency only":"العملة الرئيسية فقط"; po[2].textContent=en1?"Secondary currency only":"العملة الثانوية فقط"; $("secPrint").value=secCfg.print||"both";
  var en=currentLang==="en", r=parseFloat($("secRate").value)||0;
  $("secEx").textContent=(secCfg.sym===curSymbol)?(en?"Secondary currency must differ from the main currency.":"يجب أن تختلف العملة الثانوية عن العملة الرئيسية."):(r>0?("1"+" "+curSymbol+" = "+r.toLocaleString("en-US")+" "+$("secSym").value+"  |  5 "+curSymbol+" = "+(5*r).toLocaleString("en-US",{maximumFractionDigits:2})+" "+$("secSym").value):"");
}
$("secRate").oninput=$("secSym").onchange=function(){ secCfg.sym=$("secSym").value; var en=currentLang==="en", r=parseFloat($("secRate").value)||0;
  $("secEx").textContent=(secCfg.sym===curSymbol)?(en?"Secondary currency must differ from the main currency.":"يجب أن تختلف العملة الثانوية عن العملة الرئيسية."):(r>0?("1 "+curSymbol+" = "+r.toLocaleString("en-US")+" "+secCfg.sym+"  |  5 "+curSymbol+" = "+(5*r).toLocaleString("en-US",{maximumFractionDigits:2})+" "+secCfg.sym):""); };
$("secSave").onclick=function(){
  var en=currentLang==="en", r=parseFloat($("secRate").value)||0, on=$("secOn").checked, sym=$("secSym").value;
  if(on && !(r>0)){ $("secRate").focus(); bmsg(en?"Enter a valid exchange rate.":"أدخل سعر صرف صحيح."); return; }
  if(on && sym===curSymbol){ bmsg(en?"Secondary currency must differ from the main currency.":"يجب أن تختلف العملة الثانوية عن العملة الرئيسية."); return; }
  secCfg={on:on,sym:sym,rate:r,print:$("secPrint").value};
  try{ localStorage.setItem("star_sec_on",on?"1":"0"); localStorage.setItem("star_sec_sym",sym); localStorage.setItem("star_sec_rate",String(r)); localStorage.setItem("star_sec_print",secCfg.print); }catch(e){}
  bmsg(en?"Secondary currency saved ":"تم حفظ العملة الثانوية ");
  renderCart(); try{ dlgSec(); }catch(e){} renderAll();
};
secUi();
var _oldSettingsOpen=settingsOpen; settingsOpen=function(k){ if(k==="sec") secUi(); _oldSettingsOpen(k); };

/* ===== ميزة إغلاق وصندوق اليوم مع تصفير الوردية ===== */
function shiftBase(){ if(currentShiftStart>0) return currentShiftStart; var d=new Date(); return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(); }
/* النقد المتوقع بالصندوق منذ آخر إغلاق: مبيعات + (عربون الصيانة عند الاستلام + المتبقي عند التسليم) - مرتجعات - مصاريف */
function shiftCash(){
  var base=shiftBase(), L=data.filter(function(e){ return e.id>=base && !(e.type==="sale" && e.adj && (e.note==="debt_adj" || (e.price<0 && (!e.bid || (e.id-e.bid)>5000)))); }), k=calc(L), cm=0, dn=0, dp=0;
  L.forEach(function(e){ if(e.type==="mnt"){ var r=(e.rid&&!e.adj)?mFind(e.rid):null; cm+=e.price*e.qty-(r?(r.dep||0):0); } });
  rep.forEach(function(r){ if(r.id>=base) cm+=(r.dep||0); });
  /* الديون الجديدة المرتبطة ببيع/تسليم لم تُقبض نقداً، والدفعات المحصّلة تدخل الصندوق */
  debts.forEach(function(d){
    if(d.ref && d.id>=base) dn+=d.amt;
    (d.pays||[]).forEach(function(p){ if(p.id>=base && !p.adj) dp+=p.amt; });
  });
  var off=0; L.forEach(function(e){ if(e.type==="ret") off+=e.off||0; });
  var rt=k.rt-off; /* المرتجع النقدي فقط */
  return {s:k.s,rt:rt,x:k.x,m:cm,dn:dn,dp:dp,net:k.s-rt-k.x+cm-dn+dp};
}
$("btnOpenCloseRegister").onclick = function(){
  if(WK.on && !(WK.perms && WK.perms.reg)){ wkDeny(); return; }
  var c = shiftCash();
  $("regSalesVal").textContent = fmt(c.s);
  $("regMntVal").textContent = fmt(c.m);
  $("regReturnsVal").textContent = "-" + fmt(c.rt);
  $("regExpVal").textContent = "-" + fmt(c.x);
  $("regDnVal").textContent = "-" + fmt(c.dn);
  $("regDpVal").textContent = fmt(c.dp);
  $("regNetCashVal").textContent = fmt(c.net);
  $("actualCashInput").value = Math.round(c.net*100)/100;
  $("cashDiffBox").textContent = "";
  $("registerModal").style.display = "flex";
};
$("btnCloseRegisterModal").onclick = function(){ $("registerModal").style.display = "none"; };
$("actualCashInput").oninput = function(){
  var c = shiftCash(), actual = parseFloat($("actualCashInput").value);
  var diffBox = $("cashDiffBox");
  if(isNaN(actual)){ diffBox.textContent=""; return; }
  var diff = Math.round((actual - c.net)*100)/100;
  if(diff === 0){ diffBox.textContent = currentLang==="en" ? "Cash matches perfectly!" : "الصندوق مطابق تماماً للمبيعات!"; diffBox.className = "ok"; }
  else if(diff > 0){ diffBox.textContent = (currentLang==="en" ? "Surplus: +" : "زيادة بالصندوق: +") + fmt(diff); diffBox.className = "ok"; }
  else { diffBox.textContent = (currentLang==="en" ? "Shortage: " : "عجز بالصندوق: ") + fmt(diff); diffBox.className = "bad"; }
};
$("btnSaveRegisterClose").onclick = function(){
  if(WK.on && !(WK.perms && WK.perms.reg)){ wkDeny(); return; }
  var confirmMsg = currentLang==="en"
    ? "Are you sure you want to close the register? Today's active sales & profit view will reset to 0 for a new shift!"
    : "هل أنت متأكد من إغلاق الصندوق؟ سيتم حفظ التقرير في الأرشيف وتصفير العمليات والأرباح الظاهرة لبدء وردية جديدة من الصفر!";
  if(!confirm(confirmMsg)) return;
  var c = shiftCash(), actual = parseFloat($("actualCashInput").value);
  if(isNaN(actual)) actual = c.net;
  var now = new Date();
  regArchive.push({ id: Date.now(), date: today(), time: now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}),
    sales: c.s, mnt: c.m, ret: c.rt, exp: c.x, dn: c.dn, dp: c.dp, net: c.net, actual: actual, curr: curSymbol });
  currentShiftStart = Date.now();
  try { localStorage.setItem("star_current_shift_start", String(currentShiftStart)); } catch(e){}
  save();
  $("registerModal").style.display = "none";
  renderAll();
  alert(currentLang==="en" ? "Register closed! Active shift reset to 0 " : "تم إغلاق الصندوق بنجاح وتصفير حركة اليوم لبدء يوم جديد ");
};

/* تعبئة حقول البيع بالصنف المطابق للباركود */
function selectByBarcode(match){
  if($("cat")) $("cat").value = match.cat;
  if($("itemFind")) $("itemFind").value = "";
  updateItemsForSelectedCategory();
  var sel=$("stockSel"), id=String(match.id);
  /* القائمة تعرض أول 120 صنفاً فقط: نضيف الصنف إن كان خارجها حتى يبقى مرتبطاً بالمخزون */
  if((mode==="ret" || match.qty>0) && !Array.prototype.some.call(sel.options,function(o){ return o.value===id; })){
    var o=document.createElement("option"); o.value=id; o.textContent=match.name; sel.appendChild(o);
  }
  sel.value = id;
  $("name").value = match.name;
  $("price").value = match.retail;
  $("cost").value = match.whole;
  updateStockDisplay();
  var statusEl=$("barStatus");
  if(statusEl){
    statusEl.textContent = "" + (currentLang==="en"?"Found: ":"تم العثور: ") + match.name + " (" + fmt(match.retail) + ")";
    statusEl.style.color = "var(--ok)";
  }
  $("qty").focus();
  $("qty").select();
}

/* ===== نظام الباركود الحصري لنسخة ويندوز / سطح المكتب ===== */
(function initDesktopBarcode(){
  var isNativeApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if(!isNativeApp){
    document.body.classList.add("is-desktop");
  }
  applyBarcodeToggle();
  var chkBar = $("chkBarcodeOn");
  if(chkBar){
    chkBar.onchange = function(){
      try{ localStorage.setItem("star_barcode_on", this.checked ? "1" : "0"); }catch(e){}
      applyBarcodeToggle();
    };
  }

  var barInput = $("saleBarcode");
  if(!barInput) return;

  function handleBarcode(code){
    code = String(code||"").trim();
    if(!code) return;
    
    var match = findByBarcode(code);
    if(match){
      selectByBarcode(match);
    } else {
      var statusEl = $("barStatus");
      if(statusEl){
        statusEl.textContent = "" + (currentLang==="en"?"Barcode not found: ":"هذا الباركود غير مسجل بالمخزون: ") + code;
        statusEl.style.color = "var(--bad)";
      }
      if(document.body.classList.contains("is-desktop")) barInput.focus();
    }
  }

  /* الكتابة اليدوية: يظهر المنتج تلقائياً عند اكتمال الرقم دون الحاجة لزر Enter */
  var typeTimer=null;
  barInput.addEventListener("input", function(){
    clearTimeout(typeTimer);
    typeTimer=setTimeout(function(){
      var v=barInput.value;
      if(findByBarcode(v) && !longerBarcodeExists(v)){ handleBarcode(v); barInput.value=""; }
    },700);
  });

  barInput.addEventListener("keydown", function(e){
    var isTab = (e.key === "Tab" || e.keyCode === 9);
    var isEnter = (e.key === "Enter" || e.keyCode === 13);
    if(isEnter || isTab){
      if(isTab && !String(this.value || "").trim()) return;
      e.preventDefault();
      clearTimeout(typeTimer);
      handleBarcode(this.value);
      this.value = "";
    }
  });
})();

applyLang(currentLang);
focusSaleBarcode();

/* ===== نظام التراخيص v3: توقيع رقمي غير متماثل (ECDSA) — لا يوجد أي سر داخل التطبيق ===== */
/* المفتاح أدناه هو مفتاح عام (Public Key) فقط، لا يمكن استخدامه لتوليد مفاتيح تفعيل مهما تم فك شيفرة الكود،
   لأن التوقيع يتطلب المفتاح الخاص (Private Key) الموجود حصراً داخل أداة الكيجن ولا يُشحن أبداً مع التطبيق. */
var PUB_KEY_JWK = {"kty":"EC","x":"T_HXslmj02zk9Z-ZLIi0bPcJQG5SpKfC4rnXZm_Wkcg","y":"OV0NUFZWVhk9rG3eBXhFVECPHJb2E_2sk4vYF57S1rI","crv":"P-256"};
var _pubKeyPromise = (window.crypto && crypto.subtle) ? crypto.subtle.importKey("jwk", PUB_KEY_JWK, {name:"ECDSA", namedCurve:"P-256"}, false, ["verify"]) : Promise.reject("no-subtle");
var LIC_ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var LIC_EPOCH = Date.UTC(2026, 0, 1);
var LIC_DEV_PHONE = "963931498598";
var LIC_PAYLOAD_BITS = 40;   // نوع(2) + يوم الانتهاء(16) + رقم عشوائي(22)
var LIC_SIG_BITS = 512;      // توقيع ECDSA P-256 خام (64 بايت)
var LIC_TOTAL_BITS = LIC_PAYLOAD_BITS + LIC_SIG_BITS;
var LIC_KEY_CHARS = Math.ceil(LIC_TOTAL_BITS / 5); // 111 حرفاً

/* إلغاء جميع التراخيص والتجارب القديمة (مرة واحدة عند أول تشغيل بهذا الإصدار — نظام v3 غير متوافق مع مفاتيح v2 القديمة) */
(function(){
  try{
    if(localStorage.getItem("star_lic_ver") !== "3"){
      ["star_license_key","star_lic_sec_data","star_trial_start","star_used_keys"].forEach(function(k){ localStorage.removeItem(k); });
      localStorage.setItem("star_lic_ver","3");
    }
  }catch(e){}
})();

var cachedFixedHwId = null;
var devSeed = null;

function generateCryptoSeed(){
  var a = new Uint8Array(8);
  if(window.crypto && crypto.getRandomValues){
    crypto.getRandomValues(a);
  } else {
    for(var i=0; i<8; i++) a[i] = Math.floor(Math.random() * 256);
  }
  return Array.prototype.map.call(a, function(x){ return ("0" + x.toString(16)).slice(-2); }).join("").toUpperCase();
}

function fnv1aHash(str){
  var h = 0x811c9dc5;
  for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24); }
  return "STAR-" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

// جهاز بلا معرّف نظام حقيقي (متصفح عادي): بصمة تقريبية + رقم عشوائي محفوظ محلياً (fallback فقط)
function computeHwHash(seed){
  var glRenderer = "no-gl";
  try {
    var c = document.createElement("canvas");
    var gl = c.getContext("webgl") || c.getContext("experimental-webgl");
    if(gl){ var ext = gl.getExtension("WEBGL_debug_renderer_info"); if(ext){ glRenderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || ""; } }
  } catch(e){}
  var minDim = Math.min(screen.width || 0, screen.height || 0), maxDim = Math.max(screen.width || 0, screen.height || 0);
  var rawComponents = [minDim + "x" + maxDim, screen.colorDepth || 24, window.devicePixelRatio || 1, navigator.hardwareConcurrency || 4, (navigator.platform || ""), glRenderer, seed || ""].join("###");
  return fnv1aHash(rawComponents);
}

function getDeterministicHwId(){
  return cachedFixedHwId || "STAR-00000000";
}
function getFullClientCode(){ return getDeterministicHwId(); }

/* مواقع متعددة متفرقة لحفظ نسخة احتياطية من بذرة الجهاز (fallback فقط)، بحيث لا يؤدي حذف مجلد واحد إلى فقدانها */
var SEED_BACKUP_NAMES = [".star_dev_seed.dat", ".cache/.sp_sys_a.tmp", "logs/.sp_sys_b.tmp"];
function seedBackupWriteAll(seed){
  if(typeof fsWrite !== "function") return;
  SEED_BACKUP_NAMES.forEach(function(name){ fsWrite(name, seed).catch(function(){}); });
}
function seedBackupReadAny(){
  if(typeof fsRead !== "function") return Promise.resolve("");
  var chain = Promise.resolve("");
  SEED_BACKUP_NAMES.forEach(function(name){
    chain = chain.then(function(found){
      if(found) return found;
      return fsRead(name).then(function(res){ return (res && res.data ? res.data : "").trim(); }).catch(function(){ return ""; });
    });
  });
  return chain;
}

/* معرّف جهاز حقيقي ثابت من نظام التشغيل (لا يتأثر بمسح بيانات التطبيق أو إعادة تثبيته):
   أندرويد: Settings.Secure.ANDROID_ID عبر إضافة Capacitor أصلية (DeviceId)
   ويندوز: MachineGuid من سجل النظام عبر Electron (electronAPI)
   يتغيّر فقط عند ضبط المصنع (أندرويد) أو إعادة تثبيت نظام التشغيل (ويندوز) — وهذا سلوك متوقع وصحيح. */
var deviceIdReady = (async function initDeviceId(){
  var anchor = null;
  try{
    if(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.DeviceId){
      var r = await window.Capacitor.Plugins.DeviceId.getId();
      if(r && r.id && String(r.id).length >= 6) anchor = "AND:" + r.id;
    } else if(window.electronAPI && window.electronAPI.getMachineGuid){
      var g = await window.electronAPI.getMachineGuid();
      if(g && String(g).length >= 6) anchor = "WIN:" + g;
    }
  } catch(e){}

  if(anchor){
    cachedFixedHwId = fnv1aHash(anchor);
    try { localStorage.setItem("star_fixed_hw_id", cachedFixedHwId); } catch(e){}
    try { localStorage.setItem("star_hw_kind", "system"); } catch(e){}
    if($("myHwId")) $("myHwId").value = cachedFixedHwId;
    return cachedFixedHwId;
  }

  // لا يوجد معرّف نظام (متصفح عادي أو إضافة غير متاحة): العودة لبصمة تقريبية + بذرة عشوائية محفوظة ومتفرقة
  try { cachedFixedHwId = localStorage.getItem("star_fixed_hw_id") || null; } catch(e){}
  try { devSeed = localStorage.getItem("star_dev_seed"); } catch(e){}

  var diskSeed = await seedBackupReadAny();
  if(diskSeed && diskSeed.length >= 8 && diskSeed !== devSeed){
    devSeed = diskSeed;
    try { localStorage.setItem("star_dev_seed", devSeed); } catch(e){}
    cachedFixedHwId = null;
  }

  if(!devSeed){
    devSeed = generateCryptoSeed();
    try { localStorage.setItem("star_dev_seed", devSeed); } catch(e){}
  }

  if(!cachedFixedHwId || !/^STAR-[A-F0-9]{8}$/.test(cachedFixedHwId)){
    cachedFixedHwId = computeHwHash(devSeed);
    try { localStorage.setItem("star_fixed_hw_id", cachedFixedHwId); } catch(e){}
  }
  try { localStorage.setItem("star_hw_kind", "fallback"); } catch(e){}
  seedBackupWriteAll(devSeed);
  if($("myHwId")) $("myHwId").value = cachedFixedHwId;
  return cachedFixedHwId;
})();


/* ---- ترميز المفتاح: 40 بت بيانات (نوع 2 + يوم الانتهاء 16 + رقم عشوائي 22) + 512 بت توقيع ECDSA = 111 رمزاً ---- */
function licNorm(k){ return String(k||"").toUpperCase().replace(/[^A-Z0-9]/g,""); }
function licFmt(n){ return (n.match(/.{1,5}/g)||[]).join("-"); }
function licAlphaToBits(str, totalBitsExpected){
  var out="";
  for(var i=0;i<str.length;i++){ var v=LIC_ALPHA.indexOf(str.charAt(i)); if(v<0) return null; out+=("00000"+v.toString(2)).slice(-5); }
  return out.length>=totalBitsExpected ? out.slice(0,totalBitsExpected) : null;
}
function licBitsToBytes(bits){
  var out=new Uint8Array(Math.floor(bits.length/8));
  for(var i=0;i<out.length;i++) out[i]=parseInt(bits.substr(i*8,8),2);
  return out;
}

async function verifyKeyString(key){
  var en=(currentLang==="en"), n=licNorm(key);
  if(n.length!==LIC_KEY_CHARS) return {valid:false,msg:en?"Invalid activation code format.":"صيغة كود التفعيل غير صحيحة."};
  var bits=licAlphaToBits(n, LIC_TOTAL_BITS);
  if(!bits) return {valid:false,msg:en?"Invalid activation code format.":"صيغة كود التفعيل غير صحيحة."};
  var payload=bits.slice(0,LIC_PAYLOAD_BITS), sigBits=bits.slice(LIC_PAYLOAD_BITS);
  var sigBytes=licBitsToBytes(sigBits);
  await deviceIdReady;
  var msg=new TextEncoder().encode("SPK3|"+getDeterministicHwId()+"|"+payload);
  var ok=false;
  try{
    var pubKey=await _pubKeyPromise;
    ok=await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"}, pubKey, sigBytes, msg);
  }catch(e){ ok=false; }
  if(!ok) return {valid:false,msg:en?"Invalid code, or it belongs to another device.":"كود غير صالح أو مخصص لجهاز آخر."};
  var type=parseInt(payload.slice(0,2),2), day=parseInt(payload.slice(2,18),2);
  var life=(type===2);
  return {valid:true,type:type,life:life,expiryMs:life?Infinity:(LIC_EPOCH+(day+1)*86400000),key:n};
}

/* الوقت الحالي مع حماية من إرجاع ساعة الجهاز للخلف: يقارن مع آخر وقت مُسجَّل محلياً وفي نسخة احتياطية متفرقة بالتخزين */
var _lastSeenDiskCache = 0;
if(typeof fsRead === "function"){
  seedBackupReadLastSeen().then(function(v){ _lastSeenDiskCache = v; }).catch(function(){});
}
function seedBackupReadLastSeen(){
  if(typeof fsRead !== "function") return Promise.resolve(0);
  return fsRead(".sp_last_seen.dat").then(function(res){ return parseInt((res&&res.data)||"0")||0; }).catch(function(){ return 0; });
}
function licNow(){
  var n=Date.now(), last=0;
  try{ last=parseInt(localStorage.getItem("star_last_seen"))||0; }catch(e){}
  if(_lastSeenDiskCache>last) last=_lastSeenDiskCache;
  if(n<last) n=last;
  if(n>last){
    try{ localStorage.setItem("star_last_seen",String(n)); }catch(e){}
    _lastSeenDiskCache=n;
    if(typeof fsWrite==="function") fsWrite(".sp_last_seen.dat", String(n)).catch(function(){});
  }
  return n;
}
var licCur=null;
function licRemSec(r){ return r.life ? 99999*86400 : Math.floor((r.expiryMs-licNow())/1000); }

/* ---- رسالة واتساب التلقائية للمطوّر ---- */
function licWaOpen(kind){
  var en=(currentLang==="en"), code=getDeterministicHwId(), msg;
  if(en) msg="Hello, I would like to subscribe to / renew Star POS.\nMy device code: "+code;
  else msg="مرحباً، أرغب بالاشتراك / تجديد اشتراك برنامج Star POS.\nكود جهازي: "+code;
  window.open("https://wa.me/"+LIC_DEV_PHONE+"?text="+encodeURIComponent(msg),"_blank");
}

/* ---- شاشة القفل / الترحيب ---- */
function showLockScreen(mode, info){
  var modal=$("licLockModal"); if(!modal) return;
  var en=(currentLang==="en");
  modal.style.display="flex";
  if($("myHwId")) $("myHwId").value=getFullClientCode();
  if($("btnCloseLicModal")) $("btnCloseLicModal").style.display=(mode==="active")?"flex":"none";
  var active=(mode==="active");
  $("licStepReq").style.display="block";
  $("licActiveBox").style.display=active?"block":"none";
  var d=$("licStatusDesc");
  if(mode==="new"){ d.textContent=en?"Welcome! The app is locked until activated. Request your activation code below.":"مرحباً بك! البرنامج مقفل حتى يتم تفعيله. اطلب كود التفعيل من المطوّر عبر الزر أدناه."; d.style.color="var(--mut)"; }
  else if(mode==="expired"){ d.textContent=en?"Your subscription has expired. Please renew to continue.":"انتهى اشتراكك. يرجى التجديد للمتابعة."; d.style.color="var(--bad)"; }
  else { d.textContent=""; }
  if(active && info){
    var days=Math.floor(licRemSec(info)/86400);
    $("licActiveTxt").textContent=info.life ? (en?"Lifetime license":"ترخيص دائم (مدى الحياة)")
      : ((en?"Active subscription":"اشتراك فعّال")+" — "+(en?"ends ":"ينتهي ")+new Date(info.expiryMs-86400000).toLocaleDateString("en-GB")+" ("+days+(en?" days left)":" يوم متبقٍ)"));
  }
}
function hideLockScreen(){ var m=$("licLockModal"); if(m) m.style.display="none"; }
if($("btnCloseLicModal")) $("btnCloseLicModal").onclick=hideLockScreen;

async function checkLicenseStatus(manualOpen){
  await deviceIdReady;
  if($("myHwId")) $("myHwId").value=getFullClientCode();
  var saved=null; try{ saved=localStorage.getItem("star_license_key"); }catch(e){}
  var expired=false;
  if(saved){
    var r=await verifyKeyString(saved);
    if(r.valid){
      var rem=licRemSec(r);
      if(rem>0){
        hideLockScreen(); updateLicBarDisplay(rem,r.type===1,r);
        if(!policyAccepted()) showPolicy(true);
        if(manualOpen) showLockScreen("active",r);
        return true;
      }
      expired=true;
    }
  }
  var lb=document.querySelector("#licBar b"); if(lb){ lb.textContent=(currentLang==="en")?"Not activated":"غير مفعّل"; lb.style.color="var(--bad)"; }
  showLockScreen(expired?"expired":"new");
  return false;
}

function updateLicBarDisplay(sec, isTrial, r){
  var en=(currentLang==="en"), days=Math.floor(sec/86400), hours=Math.floor((sec%86400)/3600);
  var licEl=document.querySelector("#licBar b"), setLicEl=$("val_lic_status_txt");
  if(!setLicEl) setLicEl=document.querySelector('[data-i18n="val_lic_status"]');
  var text="", color="var(--ok)";
  if(r && r.life){ text=en?"Active: lifetime license":"مفعّل: ترخيص دائم"; }
  else if(days>15){ text=en?("Active: "+days+" days left"):("مفعّل: متبقي "+days+" يوم"); }
  else if(days>0){ text=en?("RENEW SOON: "+days+" days left!"):("تنبيه: متبقي "+days+" يوم فقط على انتهاء الاشتراك! يرجى التجديد"); color="var(--warn)"; }
  else { text=en?("RENEW TODAY: "+hours+" hours left!"):("تنبيه عاجل: متبقي أقل من يوم ("+hours+" ساعة) على انتهاء الاشتراك!"); color="var(--bad)"; }
  if(licEl){ licEl.textContent=text; licEl.style.color=color; }
  if(setLicEl){ setLicEl.textContent=text; setLicEl.style.color=color; }
  licCur=r||null;
  if(typeof window.refreshNotifications==="function") window.refreshNotifications($("vNotif")&&$("vNotif").style.display!=="none");
}

if($("inLicKey")) $("inLicKey").addEventListener("input",function(){
  var n=licNorm(this.value).slice(0,LIC_KEY_CHARS); this.value=licFmt(n);
});
if($("btnActivateApp")){
  $("btnActivateApp").onclick=async function(){
    var en=(currentLang==="en"), key=$("inLicKey").value.trim();
    if(!key){ alert(en?"Please enter the activation code first.":"يرجى إدخال كود التفعيل أولاً."); return; }
    var res=await verifyKeyString(key);
    if(!res.valid){ alert(res.msg); return; }
    if(licRemSec(res)<=0){ alert(en?"This code has already expired.":"انتهت صلاحية هذا الكود."); return; }
    var cur=null, old=null; try{ old=localStorage.getItem("star_license_key"); }catch(e){}
    if(old){ var cr=await verifyKeyString(old); if(cr.valid && licRemSec(cr)>0) cur=cr; }
    if(cur && !cur.life && !res.life && res.expiryMs<=cur.expiryMs){
      alert(en?"Your current license already lasts longer than this code.":"ترخيصك الحالي أطول مدة من هذا الكود، لا حاجة لاستخدامه."); return;
    }
    try{ localStorage.setItem("star_license_key",res.key); }catch(e){}
    if(typeof fsWrite==="function"){ fsWrite(".license.key",licFmt(res.key)).catch(function(){}); }
    $("inLicKey").value="";
    await checkLicenseStatus(false);
    alert(en?"App activated successfully!":"تم تفعيل البرنامج بنجاح.");
    renderAll();
  };
}
if($("btnCopyHw")){
  $("btnCopyHw").onclick=function(){
    copyToClipboard($("myHwId").value,function(){ alert(currentLang==="en"?"Device code copied.":"تم نسخ كود الجهاز."); },function(){});
  };
}
if($("btnLicWaBuy")) $("btnLicWaBuy").onclick=function(){ licWaOpen("buy"); };
if($("btnOpenActivateModal")) $("btnOpenActivateModal").onclick=function(){ checkLicenseStatus(true); };

/* ===== سياسة الخصوصية وشروط الاستخدام (موافقة إجبارية بعد التفعيل) ===== */
var POLICY_VER="1.0";
var POLICY_HTML={
ar:'<h3>1. مقدمة</h3><p>باستخدامك برنامج Star POS («البرنامج») فإنك توافق على هذه السياسة وشروط الاستخدام. إن لم توافق فلا يحق لك استخدام البرنامج.</p>'+
'<h3>2. البيانات التي نتعامل معها</h3><p>يعمل البرنامج محلياً على جهازك. جميع بياناتك (المبيعات، المخزون، الصيانة، الديون، العملاء، إعدادات المحل) تُحفظ على جهازك فقط، ولا يتم رفعها إلى أي خادم ولا يطّلع عليها المطوّر.</p>'+
'<h3>3. كود الجهاز والتفعيل</h3><p>يولّد البرنامج «كود جهاز» تقني لربط الترخيص بجهازك والتحقق من كود التفعيل. لا يحتوي هذا الكود على بيانات شخصية، ولا يُرسَل إلا عندما تضغط بنفسك زر المراسلة عبر واتساب.</p>'+
'<h3>4. واتساب والتواصل</h3><p>أزرار واتساب (تذكير الديون، التواصل مع المطوّر…) تفتح تطبيق واتساب برسالة جاهزة بإرادتك الكاملة، ولا يرسل البرنامج أي رسالة تلقائياً. أنت المسؤول عن محتوى الرسائل وعن موافقة عملائك على التواصل معهم.</p>'+
'<h3>5. النسخ الاحتياطي ومسؤولية البيانات</h3><p>أنت المسؤول عن حفظ نسخ احتياطية دورية من بياناتك. قد تُفقد البيانات عند مسح بيانات المتصفح أو التطبيق أو ضبط المصنع أو تعطل الجهاز، ولا يتحمل المطوّر مسؤولية أي فقد للبيانات.</p>'+
'<h3>6. الترخيص والاشتراك</h3><p>الترخيص شخصي وغير قابل للنقل، ومخصص لجهاز واحد. يُمنع مشاركة كود التفعيل أو محاولة كسر الحماية أو تعديل البرنامج أو تجاوز نظام الترخيص. تنتهي صلاحية الاشتراك بانتهاء مدته ويلزم تجديده للاستمرار.</p>'+
'<h3>7. حقوق الملكية</h3><p>جميع حقوق البرنامج محفوظة للمطوّر. يُمنع نسخه أو توزيعه أو إعادة بيعه أو الهندسة العكسية له دون إذن خطي مسبق.</p>'+
'<h3>8. إخلاء المسؤولية</h3><p>يُقدَّم البرنامج «كما هو». رغم الحرص على الدقة، فإنك مسؤول عن مراجعة حساباتك وتقاريرك وفواتيرك، ولا يتحمل المطوّر أي خسارة ناتجة عن سوء الاستخدام أو الأعطال أو الأخطاء في الإدخال.</p>'+
'<h3>9. التعديلات</h3><p>قد تُحدَّث هذه السياسة مستقبلاً، وقد يُطلب منك الموافقة عليها مجدداً عند تغيّرها جوهرياً.</p>'+
'<h3>10. التواصل</h3><p>للاستفسار والدعم: المطوّر Hasan E Sulaiman — +963 931 498 598 (واتساب).</p>',
en:'<h3>1. Introduction</h3><p>By using Star POS (the "App") you agree to this Privacy Policy and these Terms of Use. If you do not agree, you may not use the App.</p>'+
'<h3>2. Data We Handle</h3><p>The App runs locally on your device. All your data (sales, inventory, repairs, debts, customers, shop settings) is stored on your device only. It is not uploaded to any server and the developer cannot access it.</p>'+
'<h3>3. Device Code & Activation</h3><p>The App generates a technical "device code" used to bind the license to your device and verify activation codes. It contains no personal data and is only sent when you yourself tap a WhatsApp contact button.</p>'+
'<h3>4. WhatsApp & Communication</h3><p>WhatsApp buttons (debt reminders, contacting the developer, etc.) open WhatsApp with a prepared message at your own initiative. The App never sends messages automatically. You are responsible for message content and for your customers\' consent to be contacted.</p>'+
'<h3>5. Backups & Data Responsibility</h3><p>You are responsible for keeping regular backups. Data may be lost if browser/app data is cleared, on factory reset, or on device failure. The developer is not liable for any data loss.</p>'+
'<h3>6. License & Subscription</h3><p>The license is personal, non-transferable and tied to one device. Sharing activation codes, bypassing the license system, cracking or modifying the App is prohibited. A subscription ends when its term ends and must be renewed to continue.</p>'+
'<h3>7. Intellectual Property</h3><p>All rights to the App are reserved by the developer. Copying, distributing, reselling or reverse-engineering it without prior written permission is prohibited.</p>'+
'<h3>8. Disclaimer</h3><p>The App is provided "as is". You are responsible for reviewing your accounts, reports and invoices. The developer is not liable for losses resulting from misuse, malfunctions or data-entry errors.</p>'+
'<h3>9. Changes</h3><p>This policy may be updated; you may be asked to accept it again if it changes materially.</p>'+
'<h3>10. Contact</h3><p>Support: developer Hasan E Sulaiman — +963 931 498 598 (WhatsApp).</p>'
};
function policyAccepted(){ try{ return localStorage.getItem("star_policy_ok")===POLICY_VER; }catch(e){ return false; } }
var polMandatory=false;
function renderPolicy(){
  var en=(currentLang==="en");
  if($("polBody")) $("polBody").innerHTML=POLICY_HTML[en?"en":"ar"];
  if($("polSub")) $("polSub").textContent=(en?"Version ":"الإصدار ")+POLICY_VER+(en?" — please read to the end":" — يرجى قراءتها حتى النهاية");
}
function showPolicy(mandatory){
  var m=$("policyModal"); if(!m) return;
  if(mandatory && polMandatory && m.style.display==="flex") return;
  polMandatory=!!mandatory;
  renderPolicy();
  m.style.display="flex";
  $("polAgreeRow").style.display=mandatory?"flex":"none";
  $("btnPolAccept").style.display=mandatory?"flex":"none";
  $("btnPolClose").style.display=mandatory?"none":"block";
  if(mandatory){ $("polChk").checked=false; $("btnPolAccept").disabled=true; }
  if($("polBody")) $("polBody").scrollTop=0;
}
if($("polChk")) $("polChk").onchange=function(){ $("btnPolAccept").disabled=!this.checked; };
if($("btnPolAccept")) $("btnPolAccept").onclick=function(){
  if(!$("polChk").checked) return;
  try{ localStorage.setItem("star_policy_ok",POLICY_VER); localStorage.setItem("star_policy_date",new Date().toISOString()); }catch(e){}
  $("policyModal").style.display="none";
};
if($("btnPolClose")) $("btnPolClose").onclick=function(){ $("policyModal").style.display="none"; };
if($("btnViewPolicy")) $("btnViewPolicy").onclick=function(){ showPolicy(false); };

/* ===== واجهة المظهر والثيمات ===== */
function renderThemeUI(){
  var en=(currentLang==="en"), mode=themeGet("star_theme_mode","auto"), acc=themeGet("star_theme_accent","teal");
  var dark=(themeResolve()==="dark");
  document.querySelectorAll("#thModes button").forEach(function(b){ b.className=(b.getAttribute("data-m")===mode)?"on":""; });
  var g=$("thGrid"); if(!g) return;
  g.innerHTML=THEMES.map(function(t){
    var p=dark?t.d:t.l, name=en?t.en:t.ar;
    return '<button type="button" class="th-card'+(t.id===acc?' on':'')+'" data-t="'+t.id+'" aria-pressed="'+(t.id===acc)+'"><i style="background:linear-gradient('+p.pri+' 0 70%,'+p.pri2+' 70%)"></i><span>'+name+'</span></button>';
  }).join("");
  g.querySelectorAll(".th-card").forEach(function(c){ c.onclick=function(){ try{ localStorage.setItem("star_theme_accent",this.getAttribute("data-t")); }catch(e){} applyAppTheme(); renderThemeUI(); }; });
}
document.querySelectorAll("#thModes button").forEach(function(b){
  b.onclick=function(){ try{ localStorage.setItem("star_theme_mode",this.getAttribute("data-m")); }catch(e){} applyAppTheme(); renderThemeUI(); };
});
(function(){
  var _al=applyLang;
  applyLang=function(l){ _al(l); renderThemeUI(); if(typeof updateWkButtonUI==="function") updateWkButtonUI(); if(typeof syncWorkerDateLock==="function") syncWorkerDateLock(true); if(typeof refreshNotifications==="function") refreshNotifications($("vNotif")&&$("vNotif").style.display!=="none"); if($("policyModal")&&$("policyModal").style.display==="flex") renderPolicy(); };
})();
if(window.matchMedia){ try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){ renderThemeUI(); }); }catch(e){} }
renderThemeUI();

checkLicenseStatus(false);
setInterval(function(){ checkLicenseStatus(false); }, 60000);

/* ===== نظام التنقل التفاعلي وزر الرجوع في الهاتف ولوحة المفاتيح ===== */
(function initMobileAndHardwareNavigation(){
  if(window.__starNavInit) return;
  window.__starNavInit = true;

  var currentTab = "h";
  var tabHist = ["h"];
  var navDepth = 0;
  var ignorePop = 0;
  var navBusy = false;
  var lastRootBackTs = 0;
  var exitToastTimer = null;

  function showExitToast(){
    var el = $("navExitToast");
    if(!el) return;
    el.textContent = (currentLang === "en")
      ? "Press back again to exit"
      : "اضغط زر الرجوع مرة أخرى للخروج";
    el.classList.add("show");
    clearTimeout(exitToastTimer);
    exitToastTimer = setTimeout(function(){
      el.classList.remove("show");
    }, 2200);
  }

  function hideExitToast(){
    var el = $("navExitToast");
    if(el) el.classList.remove("show");
    clearTimeout(exitToastTimer);
  }

  function navPush(tag){
    if(navBusy) return;
    try{
      navDepth++;
      window.history.pushState({ starNav: navDepth, tag: tag || "step" }, "");
    }catch(e){}
  }

  function navPopSilently(){
    if(navDepth <= 0) return;
    navDepth--;
    ignorePop++;
    try{
      window.history.back();
    }catch(e){
      ignorePop = Math.max(0, ignorePop - 1);
    }
  }

  function ensureGuardEntry(){
    try{
      if(!window.history.state || !window.history.state.starGuard){
        window.history.replaceState({ starNav: 0, starGuard: true }, "");
      }
      if(navDepth === 0){
        navDepth = 1;
        window.history.pushState({ starNav: 1, tag: "root" }, "");
      }
    }catch(e){}
  }

  function isShown(el){
    if(!el) return false;
    var d = el.style && el.style.display;
    if(d === "none") return false;
    if(d && d !== "none") return true;
    return el.offsetParent !== null;
  }

  function updateTabA11y(){
    document.querySelectorAll(".tabs").forEach(function(bar){
      bar.setAttribute("role", "tablist");
      bar.querySelectorAll("button").forEach(function(btn){
        btn.setAttribute("role", "tab");
        var active = btn.classList.contains("on");
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    });
    var activeNav = document.querySelector("#navTabs button.on");
    if(activeNav && activeNav.scrollIntoView){
      try{ activeNav.scrollIntoView({ block: "nearest", inline: "nearest" }); }catch(e){}
    }
  }

  /* إظهار الشريط السفلي في صفحة المبيعات فقط (تطبيق أندرويد) */
  function syncBottomBar(){
    var native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    document.body.classList.toggle("is-native-app", native);
    var vh = $("vHome");
    document.body.classList.toggle("bar-hidden", !!vh && vh.style.display === "none");
  }
  syncBottomBar();

  /* ربط setView بالتاريخ والتنقل السلس */
  var _prevSetView = setView;
  setView = function(v){
    var beforeTab = currentTab;
    _prevSetView(v);
    var actualTab = "h";
    [["h","vHome"],["s","vSales"],["d","vDebt"],["i","vInv"],["m","vMnt"],["r","vRep"],["n","vNotif"],["b","vBak"],["w","vWk"]].forEach(function(p){
      var el = $(p[1]);
      if(el && el.style.display !== "none") actualTab = p[0];
    });
    currentTab = actualTab;
    syncBottomBar();
    updateTabA11y();
    if(!navBusy && actualTab !== beforeTab){
      hideExitToast();
      if(actualTab === "w"){
        navPush("view:w");
      } else {
        if(tabHist[tabHist.length - 1] !== actualTab){
          tabHist.push(actualTab);
          if(tabHist.length > 20) tabHist.shift();
        }
        if(actualTab !== "h" || tabHist.length > 1){
          navPush("tab:" + actualTab);
        }
      }
      try{ window.scrollTo(0, 0); }catch(e){}
    }
  };

  /* ربط الصفحات الفرعية داخل الإعدادات */
  var _prevSettingsOpen = settingsOpen;
  settingsOpen = function(k){
    var wasSub = !!getOpenSettingsSubpage();
    _prevSettingsOpen(k);
    if(!navBusy){
      hideExitToast();
      if(!wasSub || k === "sec"){
        navPush("sp:" + k);
      }
    }
  };

  function getOpenSettingsSubpage(){
    var vBak = $("vBak");
    if(!vBak || vBak.style.display === "none") return null;
    var found = null;
    vBak.querySelectorAll(".sp").forEach(function(p){
      if(p.style.display !== "none") found = p;
    });
    return found;
  }

  /* ربط أزرار الرجوع الداخلية في الإعدادات ووضع العامل */
  document.querySelectorAll("#vBak .sp-back").forEach(function(b){
    b.onclick = function(){
      var back = b.getAttribute("data-back");
      navBusy = true;
      try{
        if(back) _prevSettingsOpen(back);
        else settingsMenu();
      } finally {
        navBusy = false;
      }
      navPopSilently();
    };
  });

  if($("wkBack")){
    $("wkBack").onclick = function(){
      goBackOneTab(false);
    };
  }

  /* مراقبة النوافذ المنبثقة والنماذج القابلة للطي لمزامنتها مع زر الرجوع */
  var trackedOverlays = [
    "payDlg", "mPartsDlg", "mDlg", "dPayDlg", "dNewDlg",
    "wkDlg", "registerModal", "policyModal", "licLockModal",
    "mForm", "rstBox"
  ];
  var overlayVisibleMap = {};
  trackedOverlays.forEach(function(id){
    var el = $(id);
    if(!el) return;
    overlayVisibleMap[id] = isShown(el);
    if(typeof MutationObserver !== "undefined"){
      var obs = new MutationObserver(function(){
        var nowVis = isShown(el);
        var prevVis = !!overlayVisibleMap[id];
        if(nowVis === prevVis) return;
        overlayVisibleMap[id] = nowVis;
        if(navBusy) return;
        if(nowVis){
          hideExitToast();
          navPush("ov:" + id);
        } else {
          navPopSilently();
        }
      });
      obs.observe(el, { attributes: true, attributeFilter: ["style"] });
    }
  });

  function goBackOneTab(fromNative){
    var target = "h";
    if(tabHist.length > 1){
      tabHist.pop();
      target = tabHist[tabHist.length - 1] || "h";
    } else {
      tabHist = ["h"];
      target = "h";
    }
    navBusy = true;
    try{
      setView(target);
    } finally {
      navBusy = false;
    }
    if(fromNative) navPopSilently();
  }

  function exitApplication(){
    hideExitToast();
    var capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if(capApp && typeof capApp.exitApp === "function"){
      capApp.exitApp();
      return;
    }
    try{ window.close(); }catch(e){}
  }

  /* المعالج الموحد لزر الرجوع (هاتف / إيماءة السحب / كيبورد / ماوس) */
  function handleAppBack(fromNative){
    /* 1. شاشات إجبارية لا يجوز تجاوزها بزر الرجوع */
    if(isShown($("policyModal")) && polMandatory){
      if(Date.now() - lastRootBackTs < 2200){ exitApplication(); return true; }
      lastRootBackTs = Date.now();
      showExitToast();
      if(!fromNative) ensureGuardEntry();
      return true;
    }
    if(isShown($("licLockModal")) && !isShown($("btnCloseLicModal"))){
      if(Date.now() - lastRootBackTs < 2200){ exitApplication(); return true; }
      lastRootBackTs = Date.now();
      showExitToast();
      if(!fromNative) ensureGuardEntry();
      return true;
    }

    /* 2. إغلاق النوافذ المنبثقة المفتوحة بالترتيب من الأعلى للأسفل */
    var modalActions = [
      ["payDlg", "payX"],
      ["mPartsDlg", "mPClose"],
      ["mDlg", "mDNo"],
      ["dPayDlg", "dPayNo"],
      ["dNewDlg", "dnNo"],
      ["wkDlg", "wkNo"],
      ["registerModal", "btnCloseRegisterModal"],
      ["policyModal", "btnPolClose"],
      ["licLockModal", "btnCloseLicModal"],
      ["rstBox", "rstNo"],
      ["mForm", "mCancel"]
    ];
    for(var i = 0; i < modalActions.length; i++){
      var mEl = $(modalActions[i][0]);
      var btnEl = $(modalActions[i][1]);
      if(isShown(mEl) && btnEl){
        navBusy = true;
        try{ btnEl.click(); } finally { navBusy = false; }
        if(fromNative) navPopSilently();
        return true;
      }
    }

    /* 3. الرجوع من الصفحات الفرعية داخل الإعدادات */
    var sub = getOpenSettingsSubpage();
    if(sub){
      var backAttr = null;
      var backBtn = sub.querySelector(".sp-back");
      if(backBtn) backAttr = backBtn.getAttribute("data-back");
      navBusy = true;
      try{
        if(backAttr) _prevSettingsOpen(backAttr);
        else settingsMenu();
      } finally {
        navBusy = false;
      }
      if(fromNative) navPopSilently();
      return true;
    }

    /* 4. الرجوع من شاشة إعداد وضع العامل أو من التبويبات إلى التبويب السابق / الرئيسية */
    if(currentTab !== "h"){
      goBackOneTab(fromNative);
      return true;
    }

    /* 5. الشاشة الرئيسية: ضغطتان للخروج لحماية الوردية من الإغلاق بالخطأ */
    if(Date.now() - lastRootBackTs < 2200){
      exitApplication();
      return true;
    }
    lastRootBackTs = Date.now();
    showExitToast();
    if(!fromNative) ensureGuardEntry();
    return true;
  }

  /* ربط زر الرجوع المرئي في الشريط العلوي */
  function syncNativeBackBtn(){
    var b = $("nativeBackBtn"); if(!b) return;
    var home = $("vHome");
    var show = !!(getOpenSettingsSubpage() || (home && home.style.display === "none"));
    b.style.display = show ? "inline-flex" : "none";
    b.title = (currentLang === "en") ? "Back" : "رجوع";
  }
  if($("nativeBackBtn")){
    $("nativeBackBtn").addEventListener("click", function(){ handleAppBack(true); });
  }
  var _sb0 = syncBottomBar;
  syncBottomBar = function(){ _sb0(); syncNativeBackBtn(); };
  var _so0 = settingsOpen;
  settingsOpen = function(k){ _so0(k); syncNativeBackBtn(); };
  var _sm0 = settingsMenu;
  settingsMenu = function(){ _sm0(); syncNativeBackBtn(); };
  syncNativeBackBtn();

  /* ربط زر الرجوع في أندرويد (Capacitor App Plugin) */
  function bindCapacitorBack(){
    if(window.__starCapBackBound) return true;
    var capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if(capApp && typeof capApp.addListener === "function"){
      window.__starCapBackBound = true;
      capApp.addListener("backButton", function(){
        handleAppBack(true);
      });
      return true;
    }
    return false;
  }
  if(!bindCapacitorBack()){
    document.addEventListener("deviceready", bindCapacitorBack, false);
    [100, 350, 900, 2000].forEach(function(ms){
      setTimeout(bindCapacitorBack, ms);
    });
  }

  /* ربط زر الرجوع وإيماءة السحب في المتصفح و WebView */
  ensureGuardEntry();
  window.addEventListener("popstate", function(){
    if(ignorePop > 0){
      ignorePop--;
      return;
    }
    navDepth = Math.max(0, navDepth - 1);
    handleAppBack(false);
  });

  /* ربط أزرار الماوس الجانبية (الرجوع) وأزرار لوحة المفاتيح للتنقل بين التبويبات */
  document.addEventListener("mouseup", function(e){
    if(e.button === 3){
      e.preventDefault();
      handleAppBack(true);
    }
  });

  document.addEventListener("keydown", function(e){
    var tg = e.target && e.target.tagName;
    var inField = (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT");

    if(e.key === "Escape"){
      if(inField && e.target && typeof e.target.blur === "function"){
        e.target.blur();
      }
      e.preventDefault();
      handleAppBack(true);
      return;
    }

    if(e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")){
      var isRtl = (document.documentElement.dir !== "ltr");
      var isBackKey = isRtl ? (e.key === "ArrowRight") : (e.key === "ArrowLeft");
      if(isBackKey){
        e.preventDefault();
        handleAppBack(true);
        return;
      }
    }

    /* التنقل بالأسهم بين أزرار التبويبات عند التركيز عليها */
    if(!inField && (e.key === "ArrowLeft" || e.key === "ArrowRight")){
      var tabBar = e.target && e.target.closest && e.target.closest(".tabs");
      if(tabBar){
        var btns = Array.prototype.filter.call(tabBar.querySelectorAll("button"), function(b){
          return b.offsetParent !== null;
        });
        var idx = btns.indexOf(e.target);
        if(idx >= 0 && btns.length > 1){
          e.preventDefault();
          var rtl = (document.documentElement.dir !== "ltr");
          var step = (e.key === "ArrowRight") ? (rtl ? -1 : 1) : (rtl ? 1 : -1);
          var nextIdx = (idx + step + btns.length) % btns.length;
          btns[nextIdx].focus();
          btns[nextIdx].click();
          return;
        }
      }
    }

    /* اختصار الأرقام 1..7 للتبديل السريع بين التبويبات الرئيسية */
    if(!inField && !e.ctrlKey && !e.altKey && !e.metaKey && /^[1-7]$/.test(e.key)){
      var navBtns = Array.prototype.filter.call(document.querySelectorAll("#navTabs button"), function(b){
        return b.offsetParent !== null;
      });
      var nIdx = parseInt(e.key, 10) - 1;
      if(navBtns[nIdx]){
        e.preventDefault();
        navBtns[nIdx].click();
      }
    }
  });

  /* تحديث سمات التبويبات بعد كل نقرة على أي شريط تبويبات */
  document.querySelectorAll(".tabs button").forEach(function(b){
    b.addEventListener("click", function(){
      setTimeout(updateTabA11y, 0);
    });
  });
  updateTabA11y();
})();

/* ===== نظام الإشعارات الذكي (نفاذ المخزون، اقتراب النفاذ، والنسخ الاحتياطي) ===== */
(function initNotificationsCenter(){
  var DISMISSED_KEY = "star_dismissed_notifs_v1";

  function loadDismissed(){
    try{
      var raw = localStorage.getItem(DISMISSED_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === "object") ? obj : {};
    }catch(e){
      return {};
    }
  }

  function saveDismissed(obj){
    try{
      localStorage.setItem(DISMISSED_KEY, JSON.stringify(obj || {}));
    }catch(e){}
  }

  function buildActiveNotifications(){
    var dismissed = loadDismissed();
    var dirtyDismissed = false;
    var list = [];
    var en = (currentLang === "en");

    /* 1. فحص المخزون: نفد المخزون (qty <= 0) أو وصل للحد الأدنى للصنف (الافتراضي 2) */
    var activeItemIds = {};
    (inv || []).forEach(function(item){
      if(!item || item.id == null) return;
      activeItemIds[item.id] = 1;
      var q = Number(item.qty || 0);
      var mnLim = invMin(item);
      var kOut = "stk_out_" + item.id;
      var kLow = "stk_low_" + item.id;

      if(q <= 0){
        if(dismissed[kLow]){ delete dismissed[kLow]; dirtyDismissed = true; }
        if(!dismissed[kOut]){
          list.push({
            key: kOut,
            kind: "stock_out",
            sev: "bad",
            icon: "alert",
            itemId: item.id,
            title: en ? ("Out of Stock: " + item.name) : ("نفد من المخزون: " + item.name),
            desc: en
              ? ("Category: " + catName(item.cat) + " · Remaining: 0 pcs")
              : ("الفئة: " + catName(item.cat) + " · الكمية المتبقية: 0 قطعة"),
            actionLabel: en ? "Open Inventory" : "عرض في المخزون"
          });
        }
      } else if(q <= mnLim){
        if(dismissed[kOut]){ delete dismissed[kOut]; dirtyDismissed = true; }
        if(!dismissed[kLow]){
          list.push({
            key: kLow,
            kind: "stock_low",
            sev: "warn",
            icon: "package",
            itemId: item.id,
            title: en ? ("Low Stock: " + item.name) : ("قارب على النفاد: " + item.name),
            desc: en
              ? ("Category: " + catName(item.cat) + " · Only " + q + " left in stock (alert level: " + mnLim + ")")
              : ("الفئة: " + catName(item.cat) + " · الكمية المتبقية: " + q + " قطعة فقط (الحد الأدنى: " + mnLim + ")"),
            actionLabel: en ? "Open Inventory" : "عرض في المخزون"
          });
        }
      } else {
        /* تمت إعادة تعبئة الصنف (أكثر من الحد الأدنى): إزالة التتبع القديم ليعود الإشعار إذا انخفض مستقبلاً */
        if(dismissed[kOut]){ delete dismissed[kOut]; dirtyDismissed = true; }
        if(dismissed[kLow]){ delete dismissed[kLow]; dirtyDismissed = true; }
      }
    });

    /* تذكير بتجديد الاشتراك: قبل 15 و7 و3 أيام ويوم واحد */
    if(licCur && !licCur.life && !WK.on){
      var left=licRemSec(licCur), dl=Math.floor(left/86400);
      if(left>0 && dl<=15){
        var step=dl<=1?1:(dl<=3?3:(dl<=7?7:15)), kL="lic_"+licCur.expiryMs+"_"+step;
        if(!dismissed[kL]) list.unshift({
          key:kL, kind:"license", sev:dl<=3?"bad":"warn", icon:"key",
          title: en?"Renew your subscription":"تذكير بتجديد الاشتراك",
          desc: en?(dl>0?("Your subscription ends in "+dl+" days."):"Your subscription ends today.")
                  :(dl>0?("ينتهي اشتراكك بعد "+dl+" يوم. يرجى التجديد."):"ينتهي اشتراكك اليوم. يرجى التجديد."),
          actionLabel: en?"Open license":"فتح الترخيص"
        });
      }
    }

    /* 2. فحص وجوب النسخة الاحتياطية (كل 7 أيام) */
    var anchorTs = getBackupAnchorTs();
    var elapsed = Date.now() - anchorTs;
    var kBk = "bk_due_" + anchorTs;
    Object.keys(dismissed).forEach(function(k){
      if(k.indexOf("bk_due_") === 0 && k !== kBk){
        delete dismissed[k];
        dirtyDismissed = true;
      }
      if((k.indexOf("stk_out_") === 0 || k.indexOf("stk_low_") === 0)){
        var sid = k.replace(/^stk_(out|low)_/, "");
        if(!activeItemIds[sid]){
          delete dismissed[k];
          dirtyDismissed = true;
        }
      }
    });

    if(elapsed >= BK_REMIND_MS && !dismissed[kBk]){
      var days = Math.max(7, Math.floor(elapsed / 864e5));
      list.unshift({
        key: kBk,
        kind: "backup",
        sev: "pri",
        icon: "save",
        title: en ? "Backup Required" : "مطلوب إنشاء نسخة احتياطية",
        desc: en
          ? (days + " days have passed since your last backup. Create an encrypted backup now to protect your data.")
          : ("مرّ " + days + " يوماً دون حفظ نسخة احتياطية — يُنصح بحفظ نسخة مشفّرة لحماية حساباتك."),
        actionLabel: en ? "Backup Now" : "نسخ احتياطي الآن"
      });
    }

    /* 3. تنبيه نهاية الشهر: الاطلاع على تقرير جرد الشهر */
    try{
      var _n=new Date(), _y=_n.getFullYear(), _m=_n.getMonth(), _d=_n.getDate(), _last=new Date(_y,_m+1,0).getDate(), _t=null;
      var _pad=function(v){ return (v<10?"0":"")+v; };
      if(_d>=_last-1) _t=[_y,_m]; else if(_d<=3) _t=_m?[_y,_m-1]:[_y-1,11];
      Object.keys(dismissed).forEach(function(k){
        if(k.indexOf("month_end_")===0){
          var yy=+k.slice(10,14), mm=+k.slice(15,17)-1;
          if(new Date(_y,_m,1)-new Date(yy,mm,1)>400*864e5){ delete dismissed[k]; dirtyDismissed=true; }
        }
      });
      if(_t){
        var _ym=_t[0]+"-"+_pad(_t[1]+1), _kM="month_end_"+_ym;
        if(!dismissed[_kM]){
          var _lo=_ym+"-01", _hi=_ym+"-"+_pad(new Date(_t[0],_t[1]+1,0).getDate());
          var _L=(data||[]).filter(function(e){ return e&&e.date>=_lo&&e.date<=_hi; }), _r=calc(_L,{lo:_lo,hi:_hi,sec:"g"});
          var _bf=_r.g+_r.mp, _af=_bf-_r.x, _priv=(typeof wkHidePrf==="function"&&wkHidePrf());
          list.unshift({
            key:_kM, kind:"month_end", ym:_ym, sev:"pri", icon:"chart",
            title: en ? ("Month-end: review the "+_ym+" report") : ("نهاية الشهر: اطّلع على تقرير جرد "+_ym),
            desc: _priv ? (en?"The month is ending — review its sales and repairs report.":"اقترب الشهر من نهايته — راجع تقرير المبيعات والصيانة.")
              : (en
                ? ("Sales "+fmt(_r.s-_r.rt)+" · Repairs "+fmt(_r.ms)+" · Profit before expenses "+fmt(_bf)+" · Expenses "+fmt(_r.x)+" · Actual net "+fmt(_af))
                : ("المبيعات "+fmt(_r.s-_r.rt)+" · الصيانة "+fmt(_r.ms)+" · الربح قبل المصاريف "+fmt(_bf)+" · المصاريف "+fmt(_r.x)+" · الصافي الفعلي "+fmt(_af))),
            actionLabel: en ? "Open month report" : "عرض تقرير الشهر"
          });
        }
      }
    }catch(e){}

    if(dirtyDismissed) saveDismissed(dismissed);
    return list;
  }

  function updateNotifBadge(count){
    var badge = $("notifBadge");
    var btn = $("nN");
    var sbBtn = $("sideToggleBtn");
    if(badge){
      if(count > 0){
        badge.textContent = count > 99 ? "99+" : String(count);
        badge.style.display = "inline-block";
      } else {
        badge.textContent = "0";
        badge.style.display = "none";
      }
    }
    if(btn){
      btn.classList.toggle("has-notifs", count > 0);
      btn.title = (currentLang === "en")
        ? (count > 0 ? ("Notifications (" + count + ")") : "Notifications")
        : (count > 0 ? ("الإشعارات (" + count + ")") : "الإشعارات");
    }
    if(sbBtn){
      sbBtn.setAttribute("data-unread", count > 0 ? "1" : "0");
    }
  }

  function dismissNotif(key, cardEl, callback){
    var dismissed = loadDismissed();
    dismissed[key] = Date.now();
    saveDismissed(dismissed);
    if(cardEl){
      cardEl.classList.add("dismissing");
      setTimeout(function(){
        refreshNotifications(true);
        if(typeof callback === "function") callback();
      }, 190);
    } else {
      refreshNotifications(true);
      if(typeof callback === "function") callback();
    }
  }

  function openMonthReport(ym){
    try{
      per="m"; sec="g";
      if($("pSel")) $("pSel").value="m"; if($("sSel")) $("sSel").value="g"; if($("rday")) $("rday").value=ym+"-01";
    }catch(e){}
    setView("r");
    setTimeout(function(){ try{ if(typeof setRepSub==="function") setRepSub("rep"); renderRep(); }catch(e){} },60);
  }

  function goToInventoryItem(itemId){
    setView("i");
    setTimeout(function(){
      var item = (inv || []).filter(function(x){ return x.id === itemId; })[0];
      if(!item) return;
      var sInp = $("iSearch");
      if(sInp){
        sInp.value = item.name || "";
        INV_LIMIT = PG.inv;
        renderInv();
      }
      var firstItem = document.querySelector("#iList .item");
      if(firstItem){
        firstItem.classList.add("inv-flash");
        try{ firstItem.scrollIntoView({ behavior: "smooth", block: "center" }); }catch(e){}
      }
    }, 60);
  }


  /* ===== إشعارات النظام: أندرويد (Capacitor LocalNotifications) / ويندوز والمتصفح (Notification) ===== */
  var SYS_KEY="star_sys_notified_v1", SYS_CH="star_alerts_v2", _sysInit=null, _sysSig="";
  function sysPlug(){ try{ var C=window.Capacitor; return (C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.LocalNotifications)||null; }catch(e){ return null; } }
  function sysNid(k){ var h=7; for(var i=0;i<k.length;i++) h=(h*31+k.charCodeAt(i))|0; return (Math.abs(h)%2000000000)+10; }
  function sysLoad(){ try{ var o=JSON.parse(localStorage.getItem(SYS_KEY)||"{}"); return (o&&typeof o==="object")?o:{}; }catch(e){ return {}; } }
  function sysSave(o){ try{ localStorage.setItem(SYS_KEY,JSON.stringify(o)); }catch(e){} }
  function openLicensePage(){ if(WK.on) return; setView("b"); settingsOpen("app"); }
  function sysClick(ex){
    ex=ex||{};
    if(ex.kind==="month_end"&&ex.ym) openMonthReport(ex.ym);
    else if(ex.kind==="license") openLicensePage();
    else if(ex.itemId!=null&&ex.itemId!=="") goToInventoryItem(ex.itemId);
    else setView("n");
  }
  function sysEnsure(){
    if(_sysInit) return _sysInit;
    var P=sysPlug();
    if(P){
      var p=(async function(){
        try{
          var pm=await P.checkPermissions();
          if(pm.display==="prompt"||pm.display==="prompt-with-rationale") pm=await P.requestPermissions();
          if(pm.display!=="granted"){ _sysInit=null; return false; }
          /* القناة القديمة تحتفظ بإعداداتها من التطبيق السابق ولا يمكن تعديلها، لذلك تُحذف وتُنشأ قناة جديدة */
          try{ await P.deleteChannel({id:"star_alerts"}); }catch(e){}
          try{ await P.createChannel({id:SYS_CH,name:isEn()?"Star POS alerts":"تنبيهات Star POS",description:isEn()?"Inventory, backup & month-end alerts":"تنبيهات المخزون والنسخ الاحتياطي ونهاية الشهر",importance:5,visibility:1,vibration:true}); }catch(e){}
          if(!window.__sysClickBound){ window.__sysClickBound=1; P.addListener("localNotificationActionPerformed",function(ev){ sysClick((ev&&ev.notification&&ev.notification.extra)||{}); }); }
          return true;
        }catch(e){ _sysInit=null; return false; }
      })();
      _sysInit=p;
      return p;
    } else if(window.Notification){
      var p2=(async function(){
        try{
          if(Notification.permission==="granted") return true;
          if(Notification.permission==="denied"){ _sysInit=null; return false; }
          var res=(await Notification.requestPermission())==="granted";
          if(!res) _sysInit=null;
          return res;
        }catch(e){ _sysInit=null; return false; }
      })();
      _sysInit=p2;
      return p2;
    } else {
      return Promise.resolve(false);
    }
  }
  /* نص إشعار النظام: بدون أرقام أرباح لأنه قد يظهر على شاشة القفل */
  function sysText(n){
    var en=isEn();
    if(n.kind==="month_end") return [en?"Month-end":"نهاية الشهر", en?("Review the "+n.ym+" report"):("اطّلع على تقرير جرد "+n.ym)];
    return [n.title,n.desc];
  }
  function sysShow(n){
    return sysEnsure().then(function(ok){
      if(!ok) return;
      var P=sysPlug(), tx=sysText(n), ex={key:n.key,kind:n.kind,ym:n.ym||"",itemId:(n.itemId==null?"":n.itemId)};
      if(P) return P.schedule({notifications:[{id:sysNid(n.key),title:tx[0],body:tx[1],channelId:SYS_CH,smallIcon:"ic_stat_star",largeIcon:"ic_notify_large",iconColor:"#1F6F9A",schedule:{at:new Date(Date.now()+1000),allowWhileIdle:true},extra:ex}]});
      var nt=new Notification(tx[0],{body:tx[1],tag:n.key});
      nt.onclick=function(){ try{ window.focus(); }catch(e){} sysClick(ex); try{ nt.close(); }catch(e){} };
    }).catch(function(){});
  }
  /* جدولة تنبيهات تصل حتى والتطبيق مغلق (أندرويد فقط): نهاية الشهر + موعد النسخة الاحتياطية */
  function sysSchedule(){
    var P=sysPlug(); if(!P) return;
    var now=new Date(), y=now.getFullYear(), m=now.getMonth(), anchor=getBackupAnchorTs(), lx=(licCur&&!licCur.life)?licCur.expiryMs:0, sig=y+"-"+m+"|"+anchor+"|"+lx+"|"+(licCur?1:0);
    if(sig===_sysSig) return; _sysSig=sig;
    sysEnsure().then(function(ok){
      if(!ok) return;
      var en=isEn(), arr=[], pad=function(v){ return (v<10?"0":"")+v; };
      [0,1].forEach(function(k){
        var d=new Date(y,m+k+1,0,9,0,0), ym=d.getFullYear()+"-"+pad(d.getMonth()+1), key="month_end_"+ym;
        if(d.getTime()>Date.now()) arr.push({id:sysNid(key),title:en?"Month-end":"نهاية الشهر",body:en?("Review the "+ym+" report"):("اطّلع على تقرير جرد "+ym),schedule:{at:d,allowWhileIdle:true},channelId:SYS_CH,smallIcon:"ic_stat_star",largeIcon:"ic_notify_large",iconColor:"#1F6F9A",extra:{key:key,kind:"month_end",ym:ym,itemId:""}});
      });
      var bk=anchor+BK_REMIND_MS, kBk="bk_due_"+anchor;
      if(bk>Date.now()) arr.push({id:sysNid(kBk),title:en?"Backup Required":"مطلوب إنشاء نسخة احتياطية",body:en?"7 days have passed since your last backup.":"مرّ 7 أيام دون حفظ نسخة احتياطية.",schedule:{at:new Date(bk),allowWhileIdle:true},channelId:SYS_CH,smallIcon:"ic_stat_star",largeIcon:"ic_notify_large",iconColor:"#1F6F9A",extra:{key:kBk,kind:"backup",ym:"",itemId:""}});
      var licKeys=[15,7,3,1];
      if(licCur && P.cancel) P.cancel({notifications:licKeys.map(function(d){ return {id:sysNid("licrem_"+d)}; })}).catch(function(){}).then(function(){
        var la=[];
        if(lx) licKeys.forEach(function(d){
          var at=new Date(lx-d*864e5); at.setHours(10,0,0,0);
          if(at.getTime()>Date.now()) la.push({id:sysNid("licrem_"+d),title:en?"Renew your subscription":"تذكير بتجديد الاشتراك",body:en?("Star POS subscription ends in "+d+" day(s)."):(d===1?"ينتهي اشتراك Star POS خلال يوم واحد.":"ينتهي اشتراك Star POS بعد "+d+" أيام."),schedule:{at:at,allowWhileIdle:true},channelId:SYS_CH,smallIcon:"ic_stat_star",largeIcon:"ic_notify_large",extra:{key:"licrem_"+d,kind:"license",ym:"",itemId:""}});
        });
        if(la.length) return P.schedule({notifications:la});
      }).catch(function(){});
      if(arr.length) P.schedule({notifications:arr}).catch(function(){});
    });
  }
  /* يرسل إشعار نظام لكل تنبيه جديد مرة واحدة فقط */
  function sysSync(list){
    var seen=sysLoad(), cur={}, fresh=[], now=Date.now();
    list.forEach(function(n){ if(seen[n.key]) cur[n.key]=seen[n.key]; else { cur[n.key]=now; fresh.push(n); } });
    if(fresh.length||Object.keys(seen).length!==Object.keys(cur).length) sysSave(cur);
    var en=isEn();
    if(fresh.length>3) sysShow({key:"summary_"+now,kind:"summary",title:en?"Star POS alerts":"تنبيهات Star POS",desc:en?(fresh.length+" new alerts — open the notifications"):("لديك "+fresh.length+" تنبيهات جديدة — افتح الإشعارات")});
    else fresh.forEach(sysShow);
    sysSchedule();
  }

  setTimeout(function(){ try{ sysEnsure().then(function(ok){ if(ok) sysSchedule(); }); }catch(e){} }, 1800);
  document.addEventListener("deviceready", function(){ try{ _sysInit=null; sysEnsure().then(function(ok){ if(ok) sysSchedule(); }); }catch(e){} }, false);

  window.refreshNotifications = function(renderPanel){
    var list = buildActiveNotifications();
    try{ sysSync(list); }catch(e){}
    updateNotifBadge(list.length);

    var clearBtn = $("btnClearAllNotifs");
    if(clearBtn) clearBtn.style.display = list.length ? "inline-flex" : "none";

    var container = $("notifList");
    if(!container) return;
    if(!renderPanel && (!$("vNotif") || $("vNotif").style.display === "none")) return;

    var en = (currentLang === "en");
    if(!list.length){
      container.innerHTML = '<div class="card"><div class="empty">' + esc(t("empty_notifs")) + '</div></div>';
      return;
    }

    container.innerHTML = "";
    var tapTxt = en ? "Tap to dismiss" : "اضغط للإخفاء";
    list.forEach(function(n){
      var el = document.createElement("div");
      el.className = "notif-item sev-" + n.sev;
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.innerHTML =
        '<div class="notif-ic">' + ic(n.icon) + '</div>' +
        '<div class="notif-body">' +
          '<b>' + esc(n.title) + '</b>' +
          '<small>' + esc(n.desc) + '</small>' +
          '<div class="notif-actions">' +
            '<button type="button" class="notif-go">' + esc(n.actionLabel) + '</button>' +
            '<span class="notif-tap-hint">' + esc(tapTxt) + '</span>' +
          '</div>' +
        '</div>';

      var actBtn = el.querySelector(".notif-go");
      if(actBtn){
        actBtn.onclick = function(ev){
          ev.stopPropagation();
          dismissNotif(n.key, el, function(){
            if(n.kind === "backup"){
              saveBackupUniversal(false);
            } else if(n.kind === "month_end"){
              openMonthReport(n.ym);
            } else if(n.itemId != null){
              goToInventoryItem(n.itemId);
            }
          });
        };
      }

      el.onclick = function(){
        dismissNotif(n.key, el);
      };
      el.onkeydown = function(ev){
        if(ev.key === "Enter" || ev.key === " "){
          ev.preventDefault();
          dismissNotif(n.key, el);
        }
      };

      container.appendChild(el);
    });
  };

  if($("btnClearAllNotifs")){
    $("btnClearAllNotifs").onclick = function(){
      var list = buildActiveNotifications();
      if(!list.length) return;
      var dismissed = loadDismissed();
      var now = Date.now();
      list.forEach(function(n){ dismissed[n.key] = now; });
      saveDismissed(dismissed);
      refreshNotifications(true);
    };
  }

  refreshNotifications(false);
})();

/* =====================================================================
   التحليل الذكي: صحة المحل + رادار المواد الراكدة + نصائح + تصدير للذكاء الاصطناعي
   - يعتمد على نفس دالة calc المستخدمة في الجرد والإحصائيات (أرقام متطابقة).
   - يعمل دون إنترنت؛ التصدير يُنشئ ملفاً/نصاً تلصقه في أي مساعد ذكاء اصطناعي.
   - لا يُصدَّر أي اسم زبون أو رقم هاتف.
   ===================================================================== */
var AI_TLIMIT=8, aiDays=90, aiDead=0, aiRadarF="all", AI_LIMIT=12;
function aiL(a,e){ return isEn()?e:a; }
function aiDn(s){ return Math.floor(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5); }
function aiAddDays(s,n){ var d=new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))+n*864e5); return d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate()); }
function aiGr(n){ return n>5?">500%":aiPct(n); }
function aiR2(n){ return Math.round((n||0)*100)/100; }
function aiPct(n){ return (isFinite(n)?Math.round(n*1000)/10:0)+"%"; }
function aiItemKey(sid,name){ return sid?("i"+sid):("n"+normAr(name)); }

/* ---------- حساب كل المؤشرات ---------- */
function aiCompute(){
  var td=today(), all=(aiDays===0), lo=all?"0000-01-01":aiAddDays(td,-(aiDays-1)), hi=td;
  var plo=all?null:aiAddDays(lo,-aiDays), phi=all?null:aiAddDays(lo,-1);
  var cur=[], prev=[];
  data.forEach(function(e){
    if(!e||!e.date) return;
    if(e.date>=lo&&e.date<=hi) cur.push(e);
    else if(!all&&e.date>=plo&&e.date<=phi) prev.push(e);
  });
  var r=calc(cur,{lo:lo,hi:hi,sec:"g"});
  var p=all?null:calc(prev,{lo:plo,hi:phi,sec:"g"});
  var rev=r.s-r.rt+r.ms, gp=r.g+r.mp, net=r.tn;
  var prevRev=p?(p.s-p.rt+p.ms):0, prevNet=p?p.tn:0;
  var K={lo:lo,hi:hi,days:all?(data.length?Math.max(1,aiDn(td)-aiDn(data.reduce(function(m,e){return (e&&e.date&&e.date<m)?e.date:m;},td))+1):1):aiDays,
    rev:rev, gp:gp, net:net, exp:r.x, cost:r.c+r.mc, ret:r.rt, dmg:r.dm,
    gm:rev>0?gp/rev:0, nm:rev>0?net/rev:0, er:gp>0?r.x/gp:(r.x>0?9:0),
    prevRev:prevRev, prevNet:prevNet, hasPrev:!!p&&prev.length>0,
    revGrowth:(p&&prevRev>0)?(rev-prevRev)/prevRev:null,
    netGrowth:(p&&prevNet>0)?(net-prevNet)/prevNet:null,
    tx:cur.filter(function(e){return e.type==="sale"||e.type==="mnt";}).length };

  /* ديون الزبائن المستحقة */
  var recv=0; debts.forEach(function(d){ try{ recv+=dRem(d); }catch(e){} }); K.recv=recv;

  /* تفصيل الفئات والأصناف والمصاريف وأيام الأسبوع */
  var cat={}, itm={}, exps={}, wd=[0,0,0,0,0,0,0], wdN=[0,0,0,0,0,0,0], disc=0, mon={};
  cur.forEach(function(e){
    var ln=(e.price||0)*(e.qty||0);
    if(e.type==="sale"||e.type==="mnt"){
      if(e.adj){ if(ln<0) disc+=-ln; return; }
      var c=e.cat||"—", o=cat[c]||(cat[c]={cat:c,rev:0,profit:0,qty:0}); o.rev+=ln; o.profit+=ln-(e.cost||0)*(e.qty||0); o.qty+=e.qty||0;
      var k=aiItemKey(e.sid,e.name), it=itm[k]||(itm[k]={name:e.name,cat:c,qty:0,rev:0,profit:0,sid:e.sid}); it.qty+=e.qty||0; it.rev+=ln; it.profit+=ln-(e.cost||0)*(e.qty||0);
      try{ var dw=new Date(e.date+"T00:00:00").getDay(); wd[dw]+=ln-(e.cost||0)*(e.qty||0); }catch(x){}
    } else if(e.type==="exp"){
      var nm=(e.reason||e.name||"—"), ex=exps[nm]||(exps[nm]={name:nm,amt:0,n:0}); ex.amt+=e.amt||0; ex.n++;
    }
  });
  /* عدد كل يوم من أيام الأسبوع داخل الفترة (لحساب المتوسط) */
  (function(){ var s=aiDn(lo), e2=aiDn(hi); for(var d=s; d<=e2; d++){ wdN[new Date(d*864e5).getUTCDay()]++; } })();
  K.cats=Object.keys(cat).map(function(k){return cat[k];}).sort(function(a,b){return b.profit-a.profit;});
  K.items=Object.keys(itm).map(function(k){return itm[k];}).sort(function(a,b){return b.profit-a.profit;});
  K.exps=Object.keys(exps).map(function(k){return exps[k];}).sort(function(a,b){return b.amt-a.amt;});
  K.disc=disc;
  K.wd=wd.map(function(v,i){ return {d:i,avg:wdN[i]?v/wdN[i]:0}; });

  /* 12 شهراً أخيرة */
  var byM={}; data.forEach(function(e){ if(e&&e.date){ var m=e.date.slice(0,7); (byM[m]=byM[m]||[]).push(e); } });
  K.months=[]; var d0=new Date(); d0.setDate(1);
  for(var i=11;i>=0;i--){ var dd=new Date(d0.getFullYear(),d0.getMonth()-i,1), ym=dd.getFullYear()+"-"+pad(dd.getMonth()+1);
    var rr=calc(byM[ym]||[],{lo:ym+"-01",hi:ym+"-31",sec:"g"});
    K.months.push({m:ym,rev:aiR2(rr.s-rr.rt+rr.ms),exp:aiR2(rr.x),net:aiR2(rr.tn)}); }

  /* ---------- رادار المواد الراكدة ---------- */
  var last={}, sold90={}, cut90=aiAddDays(td,-89), tdn=aiDn(td);
  function mark(sid,name,date,q){
    var ks=[]; if(sid) ks.push(aiItemKey(sid)); ks.push(aiItemKey(0,name));
    ks.forEach(function(k){ if(!last[k]||date>last[k]) last[k]=date; if(date>=cut90) sold90[k]=(sold90[k]||0)+q; });
  }
  data.forEach(function(e){ if(e&&e.date&&e.type==="sale"&&!e.adj) mark(e.sid,e.name,e.date,e.qty||0); });
  rep.forEach(function(r0){ (r0.parts||[]).forEach(function(pp){ if(r0.date) mark(pp.sid,pp.name,r0.date,pp.qty||0); }); });
  /* عمر البيانات: لا نحكم على صنف أو نوع قبل توفر مدة كافية */
  var first=data.reduce(function(m,e){ return (e&&e.date&&e.date<m)?e.date:m; },td), history=tdn-aiDn(first)+1;
  var radar=[], all_=[], capAll=0, capDead=0, capSlow=0;
  inv.forEach(function(it){
    var q=it.qty||0, w=it.whole||0, cap=q*w; capAll+=Math.max(0,cap);
    var k1=aiItemKey(it.id), k2=aiItemKey(0,it.name);
    var ls=last[k1]||last[k2]||"", s90=sold90[k1]||sold90[k2]||0;
    var added=(it.id>1e12&&it.id<4e12)?ymd(new Date(it.id)):"";
    var ref=ls||added, idle=ref?(tdn-aiDn(ref)):null;
    var rate=s90/90, cover=rate>0?q/rate:Infinity;
    var row={id:it.id,name:it.name,cat:it.cat,qty:q,cost:w,retail:it.retail||0,cap:cap,last:ls,idle:idle,sold90:s90,cover:cover,unitProfit:(it.retail||0)-w};
    row.st=q>0?itemState(row,aiDead,history):"out";
    all_.push(row);
    if(q<=0) return;
    if(row.st==="dead") capDead+=cap; else if(row.st==="slow") capSlow+=cap;
    radar.push(row);
  });
  /* مبيعات 90 يوماً حسب النوع (المرتجع يُطرح) */
  var byId={}, byName={}; inv.forEach(function(it){ byId[it.id]=it; byName[normAr(it.name)]=it; });
  var lines=[];
  function line(sid,name,cat,qty,profit){
    var it=(sid&&byId[sid])||byName[normAr(name)];
    lines.push({name:it?it.name:(name||"—"),cat:it?it.cat:(cat||"—"),qty:qty,profit:profit});
  }
  data.forEach(function(e){
    if(!e||!e.date||e.date<cut90||e.adj||(e.type!=="sale"&&e.type!=="ret")) return;
    var sg=e.type==="ret"?-1:1;
    line(e.sid,e.name,e.cat,sg*(e.qty||0),sg*((e.price||0)-(e.cost||0))*(e.qty||0));
  });
  rep.forEach(function(r0){ if(r0.date&&r0.date>=cut90) (r0.parts||[]).forEach(function(pp){ line(pp.sid,pp.name,PARTS,pp.qty||0,0); }); });
  K.history=history; K.all=all_; K.types=groupTypes(all_,lines,history);
  radar.sort(function(a,b){ var o={dead:0,slow:1,low:2,"new":3,ok:4}; return (o[a.st]-o[b.st])||(b.cap-a.cap); });
  K.radar=radar; K.capAll=capAll; K.capDead=capDead; K.capSlow=capSlow;
  K.deadShare=capAll>0?capDead/capAll:0;
  K.nDead=radar.filter(function(x){return x.st==="dead";}).length;
  K.nSlow=radar.filter(function(x){return x.st==="slow";}).length;
  K.nLow=radar.filter(function(x){return x.st==="low";}).length;

  /* ---------- الحكم النهائي ---------- */
  var enough=K.tx>=8 && rev>0;
  var sc=0;
  if(net>0) sc+=20+Math.min(20,Math.max(0,K.nm)*100); 
  sc+=Math.min(15,Math.max(0,K.gm)/0.3*15);
  sc+=15*Math.max(0,Math.min(1,(1-K.er)/0.7));
  sc+=15*(1-Math.min(1,K.deadShare*2));
  sc+=(K.revGrowth===null?5:(K.revGrowth>=0?10:(K.revGrowth>=-0.15?5:0)));
  sc+=5*(1-Math.min(1,rev>0?recv/rev:0));
  sc=Math.round(Math.max(0,Math.min(100,sc)));
  var v;
  if(!enough) v={k:"na",c:"var(--mut)",t:aiL("بيانات غير كافية","Not enough data"),d:aiL("سجّل مبيعات أكثر (8 عمليات على الأقل في الفترة) ليصبح الحكم دقيقاً.","Record more sales (at least 8 in the period) for a reliable verdict.")};
  else if(net<0){ sc=Math.min(sc,30); v={k:"loss",c:"var(--bad)",t:aiL("المحل خاسر في هذه الفترة","Operating at a loss"),d:aiL("المصاريف والتكاليف أكبر من الأرباح.","Costs and expenses exceed profit.")}; }
  else if(sc>=75) v={k:"great",c:"var(--ok)",t:aiL("المحل ناجح","Healthy & successful"),d:aiL("ربحية جيدة ومصاريف ومخزون تحت السيطرة.","Good profitability with controlled costs and stock.")};
  else if(sc>=55) v={k:"good",c:"var(--ok)",t:aiL("المحل رابح ومستقر","Profitable & stable"),d:aiL("يربح لكن هناك نقاط يمكن تحسينها (انظر النصائح).","Profitable, with areas to improve (see tips).")};
  else if(sc>=35) v={k:"mid",c:"var(--warn)",t:aiL("ربح ضعيف يحتاج تحسيناً","Weak profit — needs work"),d:aiL("الربح موجود لكنه هش ويتأثر بسرعة بأي ضغط.","Profit exists but is fragile.")};
  else v={k:"bad",c:"var(--bad)",t:aiL("المحل متعثر","Struggling"),d:aiL("الأرقام تشير إلى مخاطر مالية، راجع النصائح فوراً.","Numbers show financial risk — review the tips now.")};
  K.score=sc; K.verdict=v; K.enough=enough;
  K.tips=aiTips(K);
  return K;
}

/* ---------- النصائح (قواعد تعتمد على الأرقام) ---------- */
function aiTips(K){
  var T=[], pr=function(l,a,e,lvl){ T.push({l:lvl,t:aiL(a,e)}); };
  if(!K.enough){ pr(0,"النصائح تصبح أدق مع تسجيل مبيعات يومياً ومصاريف المحل كاملة (إيجار، رواتب، كهرباء).","Tips get sharper once you log sales daily and ALL shop expenses (rent, wages, power).","i"); return T; }
  if(K.net<0) pr(0,"المحل يخسر: ابدأ بأكبر بند مصروف ("+(K.exps[0]?K.exps[0].name:"—")+") وبرأس المال الراكد قبل أي شيء.","The shop is losing money: start with the biggest expense ("+(K.exps[0]?K.exps[0].name:"—")+") and stuck capital.","h");
  if(K.gm<0.15) pr(0,"هامش الربح الإجمالي "+aiPct(K.gm)+" فقط. راجع أسعار البيع أو اشترِ بسعر جملة أفضل؛ الهدف الصحي في محلات الموبايل غالباً 20% فأكثر.","Gross margin is only "+aiPct(K.gm)+". Raise prices or negotiate better wholesale cost; 20%+ is a common healthy target.","h");
  if(K.er>0.5) pr(0,"المصاريف تأكل "+aiPct(K.er)+" من الربح الإجمالي. قلّل أو أعد التفاوض على أكبر البنود.","Expenses consume "+aiPct(K.er)+" of gross profit. Trim or renegotiate the largest items.","h");
  else if(K.exps.length && K.exp>0 && K.exps[0].amt/K.exp>0.5) pr(0,"بند «"+K.exps[0].name+"» وحده "+aiPct(K.exps[0].amt/K.exp)+" من المصاريف؛ راقبه.","The “"+K.exps[0].name+"” line alone is "+aiPct(K.exps[0].amt/K.exp)+" of expenses; watch it.","m");
  if(K.capAll>0 && K.deadShare>0.2) pr(0,"رأس مال راكد "+fmt(K.capDead)+" ("+aiPct(K.deadShare)+" من المخزون). اعمل عروضاً/حزماً على الراكد أو أرجعه للمورد، وأوقف إعادة شراء هذه الأصناف تحديداً.","Dead stock ties up "+fmt(K.capDead)+" ("+aiPct(K.deadShare)+" of stock). Bundle/discount it or return it to suppliers, and stop re-buying these specific items.","h");
  else if(K.nSlow>0) pr(0,K.nSlow+" صنف بطيء الحركة ("+fmt(K.capSlow)+")؛ لا تعد شراءه قبل أن يُباع.","Slow-moving items: "+K.nSlow+" ("+fmt(K.capSlow)+"); do not restock before they sell.","m");
  if(K.nLow>0) pr(0,K.nLow+" صنف مطلوب وقارب على النفاد؛ أعد طلبه لتجنّب خسارة مبيعات.","Fast sellers running low: "+K.nLow+"; reorder to avoid lost sales.","m");
  if(K.revGrowth!==null && K.revGrowth<-0.15) pr(0,"الإيرادات انخفضت "+aiPct(-K.revGrowth)+" عن الفترة السابقة. ابحث عن السبب: منافس، نقص بضاعة، أو موسم.","Revenue fell "+aiPct(-K.revGrowth)+" vs the previous period. Check competition, stock-outs, or seasonality.","h");
  else if(K.revGrowth!==null && K.revGrowth>0.15) pr(0,"نمو جيد: الإيرادات +"+aiGr(K.revGrowth)+" عن الفترة السابقة. حافظ على ما نجح.","Good growth: revenue +"+aiGr(K.revGrowth)+" vs the previous period. Keep doing what works.","g");
  if(K.rev>0 && K.recv/K.rev>0.25) pr(0,"ديون الزبائن "+fmt(K.recv)+" ("+aiPct(K.recv/K.rev)+" من إيراد الفترة). حصّلها وقلّل البيع الآجل.","Customer debts are "+fmt(K.recv)+" ("+aiPct(K.recv/K.rev)+" of period revenue). Collect and limit credit sales.","h");
  if(K.rev>0 && (K.ret+K.dmg)/K.rev>0.05) pr(0,"المرتجعات والتالف "+aiPct((K.ret+K.dmg)/K.rev)+" من المبيعات (مرتفعة). راجع جودة الموردين وطريقة الفحص قبل البيع.","Returns & damage are "+aiPct((K.ret+K.dmg)/K.rev)+" of sales (high). Review supplier quality and pre-sale checks.","m");
  if(K.rev>0 && K.disc/K.rev>0.03) pr(0,"الحسومات "+aiPct(K.disc/K.rev)+" من الإيراد؛ ضع سقفاً للحسم.","Discounts are "+aiPct(K.disc/K.rev)+" of revenue; set a discount cap.","m");
  if(K.cats.length>1){ var tp=0; K.cats.forEach(function(c){ if(c.profit>0) tp+=c.profit; });
    if(tp>0 && K.cats[0].profit/tp>0.6) pr(0,"فئة «"+catName(K.cats[0].cat)+"» تمثل "+aiPct(K.cats[0].profit/tp)+" من الأرباح؛ اعتماد كبير على فئة واحدة.","Category “"+catName(K.cats[0].cat)+"” is "+aiPct(K.cats[0].profit/tp)+" of profit — heavy single-category dependence.","m"); }
  var wd=K.wd.filter(function(x){return x.avg!==0;});
  if(wd.length>=5){ var s=wd.slice().sort(function(a,b){return b.avg-a.avg;}), dn=isEn()?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
    pr(0,"أفضل يوم ربحاً: "+dn[s[0].d]+" — أضعف يوم: "+dn[s[s.length-1].d]+". ركّز العروض على اليوم الضعيف.","Best profit day: "+dn[s[0].d]+" — weakest: "+dn[s[s.length-1].d]+". Aim promos at the weak day.","i"); }
  if(!T.length) pr(0,"لا توجد مخاطر واضحة في الأرقام الحالية. استمر وراقب الراكد شهرياً.","No clear risks in the current numbers. Keep going and review dead stock monthly.","g");
  return T;
}

/* ---------- الرسم ---------- */
function aiRadarRow(x){
  var en=isEn(), col={dead:"var(--bad)",slow:"var(--warn)",low:"var(--pri)","new":"var(--mut)",ok:"var(--ok)"}[x.st];
  var lab={dead:aiL("راكد","Dead"),slow:aiL("بطيء","Slow"),low:aiL("قارب النفاد","Low"),"new":aiL("جديد","New"),ok:aiL("جيد","OK")}[x.st];
  var idle=x.idle===null?aiL("لم يُبع قط","Never sold"):(x.idle+" "+aiL("يوم بلا بيع","d idle"));
  return '<div class="item" style="display:block;padding:8px 0"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+esc(x.name)+'</b>'+
    '<span style="color:'+col+';font-weight:700;font-size:12px;white-space:nowrap">'+lab+'</span></div>'+
    '<small>'+idle+' · '+aiL("الكمية","Qty")+' '+x.qty+' · '+aiL("مبيع 90 يوم","sold 90d")+' '+x.sold90+
    '<span class="prf"> · '+aiL("رأس المال","Capital")+' '+fmt(x.cap)+'</span></small></div>';
}
function aiName(g){ return isEn()?g.en:g.ar; }
function aiLine(color,title,text){
  return '<div class="item" style="display:block;padding:9px 0;border-inline-start:4px solid '+color+';padding-inline-start:10px;margin-bottom:6px"><b>'+title+'</b><small style="display:block;line-height:1.7">'+text+'</small></div>';
}
/* ماذا أفعل الآن: اطلب / لا تعد الشراء / مال مجمّد */
function aiActions(K){
  var box=$("aiNow"); if(!box) return;
  var h="", types={}; K.types.forEach(function(g){ types[g.key]=g; });
  K.all.filter(function(x){ return x.st==="low"||(x.qty<=0&&x.sold90>=3); })
    .sort(function(a,b){ return b.sold90-a.sold90; }).slice(0,4).forEach(function(x){
      var d=Math.max(1,Math.round(x.cover));
      h+=aiLine("var(--ok)",aiL("اطلب: ","Reorder: ")+esc(x.name),(x.qty<=0?aiL("نفدت الكمية","Out of stock"):aiL("تكفي نحو "+d+" يوماً","About "+d+" days left"))+aiL(" · بيع منها "+x.sold90+" خلال 90 يوماً"," · sold "+x.sold90+" in 90d"));
    });
  K.radar.filter(function(x){ return x.st==="dead"; }).slice(0,3).forEach(function(x){
    var g=types[typeOf(x.name,x.cat).key], others=g&&g.sold>0;
    h+=aiLine("var(--bad)",aiL("لا تعد شراءه: ","Don't restock: ")+esc(x.name),
      (x.idle===null?aiL("لم يُبع قط","Never sold"):aiL("لم يُبع منذ "+x.idle+" يوماً","Not sold for "+x.idle+" days"))
      +(others?aiL(" · مع أن «"+esc(g.ar)+"» تبيع، فالمشكلة في هذا الصنف"," · other “"+esc(g.en)+"” sell, so it is this model"):""));
  });
  var stuck=K.capDead+K.capSlow, n=K.nDead+K.nSlow;
  if(n) h+='<div class="prf">'+aiLine("var(--warn)",aiL("مال مجمّد: ","Stuck money: ")+fmt(stuck),aiL("في "+n+" من الأصناف البطيئة والراكدة. جرّب عليها عرضاً.","In "+n+" slow or dead items. Try a discount."))+'</div>';
  if(K.history<30) h='<p class="hint">'+aiL("البيانات أقل من 30 يوماً، فالأحكام أولية.","Less than 30 days of data, so this is preliminary.")+'</p>'+h;
  box.innerHTML=h||'<div class="empty">'+aiL("لا شيء عاجل الآن","Nothing urgent now")+'</div>';
}
function aiTypes(K){
  var box=$("aiTypes"); if(!box) return;
  var V={reorder:["var(--ok)",aiL("أعد الطلب","Reorder")],ok:["var(--ok)",aiL("طبيعي","Normal")],models:["var(--warn)",aiL("موديلات واقفة","Stalled models")],
    still:["var(--bad)",aiL("لا يتحرك","Not moving")],na:["var(--mut)",aiL("بيانات قليلة","Little data")]};
  var num=function(n){ return String(Math.round(n*10)/10); };
  box.innerHTML=K.types.slice(0,AI_TLIMIT).map(function(g){
    return '<div class="item" style="display:block;padding:9px 0"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+esc(aiName(g))+' <small style="display:inline">· '+esc(catName(g.cat))+'</small></b>'+
      '<span style="color:'+V[g.verdict][0]+';font-weight:700;font-size:12px;white-space:nowrap">'+V[g.verdict][1]+'</span></div>'+
      '<small>'+aiL("موديلات ","Models ")+g.models+aiL(" · يباع "," · sells ")+num(g.perMonth)+aiL(" بالشهر"," / month")+(g.stalled?aiL(" · واقف "," · stalled ")+g.stalled:"")+
      '<span class="prf"><br>'+aiL("ربح الشهر ","Profit / month ")+fmt(Math.round(g.profitMonth))+aiL(" · رأس المال "," · capital ")+fmt(Math.round(g.capital))+'</span></small></div>';
  }).join("")||'<div class="empty">'+aiL("لا توجد بيانات","No data")+'</div>';
  if(K.types.length>AI_TLIMIT) box.appendChild(_moreBtn(K.types.length-AI_TLIMIT,function(){ AI_TLIMIT+=12; renderAI(); }));
  var best=K.history<30?[]:K.types.filter(function(g){ return g.ret!==null&&g.ret>0; }).sort(function(a,b){ return b.ret-a.ret; }).slice(0,5);
  $("aiRet").innerHTML=best.map(function(g){
    return '<div class="item" style="padding:7px 0"><div><b>'+esc(aiName(g))+'</b><small>'+aiL("يربح "+fmt(Math.round(g.profitMonth))+" بالشهر من رأس مال "+fmt(Math.round(g.capital)),"Earns "+fmt(Math.round(g.profitMonth))+" a month on "+fmt(Math.round(g.capital)))+'</small></div><b class="ok">'+Math.round(g.ret*100)+'%</b></div>';
  }).join("")||'<div class="empty">'+aiL("تحتاج إلى بيانات 30 يوماً ومبيعات مربحة","Needs 30 days of data and profitable sales")+'</div>';
}
function renderAI(){
  var vw=$("vAI"); if(!vw||vw.style.display==="none") return;
  var en=isEn(), K=aiCompute(), v=K.verdict, hide=wkHidePrf();
  $("aiPer").value=String(aiDays); $("aiDead").value=String(aiDead);
  $("aiRange").textContent=(aiDays===0?aiL("كل الفترات","All time"):(K.lo+" → "+K.hi));
  var bar='<div style="height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin-top:10px"><div style="height:100%;width:'+K.score+'%;background:'+v.c+'"></div></div>';
  $("aiVerdict").innerHTML='<div style="border-inline-start:5px solid '+v.c+';padding-inline-start:12px">'+
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:19px;color:'+v.c+'">'+v.t+'</b>'+
    (K.enough?'<b style="font-size:22px">'+K.score+'<small style="font-size:12px;font-weight:600">/100</small></b>':'')+'</div>'+
    '<small style="display:block;margin-top:4px">'+v.d+'</small>'+(K.enough?bar:'')+'</div>'+
    '<p class="hint" style="margin-top:10px">'+aiL("الحكم يعتمد على الأرقام المسجّلة فقط. لتحصل على نتيجة صادقة سجّل كل المصاريف (إيجار، رواتب، كهرباء) ضمن «المصاريف».","The verdict uses recorded numbers only. For an honest result, log ALL expenses (rent, wages, power) under Expenses.")+'</p>';
  var gC=function(n){ return n>=0?"ok":"bad"; };
  $("aiKpi").innerHTML=
    stCard(aiL("الإيرادات","Revenue"),fmt(K.rev))+
    stCard(aiL("المصاريف","Expenses"),fmt(K.exp),"",1)+
    stCard(aiL("هامش الربح الإجمالي","Gross margin"),aiPct(K.gm),"",1)+
    stCard(aiL("صافي الربح","Net profit"),fmt(K.net),gC(K.net),1)+
    stCard(aiL("نمو الإيراد","Revenue growth"),K.revGrowth===null?"—":((K.revGrowth>=0?"+":"")+aiGr(K.revGrowth)),K.revGrowth===null?"":gC(K.revGrowth))+
    stCard(aiL("ديون الزبائن","Customer debts"),fmt(K.recv));
  /* رادار */
  $("aiRadarKpi").innerHTML=
    stCard(aiL("رأس المال الراكد","Dead capital"),fmt(K.capDead),K.capDead>0?"bad":"",1)+
    stCard(aiL("أصناف راكدة","Dead items"),String(K.nDead),K.nDead?"bad":"")+
    stCard(aiL("أصناف بطيئة","Slow items"),String(K.nSlow))+
    stCard(aiL("قاربت على النفاد","Running low"),String(K.nLow));
  var list=K.radar.filter(function(x){ return aiRadarF==="all"? (x.st!=="ok"&&x.st!=="new") : x.st===aiRadarF; });
  var box=$("aiRadarList");
  if(!list.length) box.innerHTML='<div class="empty">'+aiL("لا توجد أصناف في هذه الفئة","No items in this group")+'</div>';
  else { box.innerHTML=list.slice(0,AI_LIMIT).map(aiRadarRow).join("");
    if(list.length>AI_LIMIT) box.appendChild(_moreBtn(list.length-AI_LIMIT,function(){ AI_LIMIT+=PG.inv; renderAI(); })); }
  document.querySelectorAll("#aiRadarTabs button").forEach(function(b){ b.classList.toggle("on",b.getAttribute("data-r")===aiRadarF); });
  aiActions(K); aiTypes(K);
  /* نصائح */
  var ic2={h:"alert",m:"info",i:"info",g:"bolt"}, cc={h:"var(--bad)",m:"var(--warn)",i:"var(--pri)",g:"var(--ok)"};
  $("aiTips").innerHTML=K.tips.map(function(t){ return '<div class="item" style="display:flex;gap:8px;align-items:flex-start;padding:8px 0"><span style="color:'+cc[t.l]+';flex:none;margin-top:2px">'+ic(ic2[t.l])+'</span><span style="line-height:1.6">'+esc(t.t)+'</span></div>'; }).join("");
  /* أفضل الأصناف والفئات */
  var top=K.items.slice(0,5).map(function(x){ return '<div class="item" style="padding:6px 0"><span>'+esc(x.name)+' <small>×'+x.qty+'</small></span><b class="ok prf">'+fmt(x.profit)+'</b></div>'; }).join("");
  $("aiTop").innerHTML=top||'<div class="empty">'+aiL("لا توجد مبيعات","No sales")+'</div>';
  $("aiMon").innerHTML=stChart(K.months.map(function(m){return m.net;}),K.months.map(function(m){return m.m.slice(5);}),
    K.months.map(function(m){ return m.m+" · "+aiL("صافي: ","Net: ")+fmt(m.net)+" · "+aiL("إيراد: ","Revenue: ")+fmt(m.rev); }));
}

/* ---------- التصدير للذكاء الاصطناعي ---------- */
function aiBuildExport(){
  var K=aiCompute(), sn=shopProfile.name||"";
  return {
    note:"Exported from Star POS. No customer names or phone numbers are included.",
    shop:{name:sn,currency:curSymbol,generated:new Date().toISOString().slice(0,10)},
    period:{from:K.lo,to:K.hi,days:K.days},
    summary:{revenue:aiR2(K.rev),grossProfit:aiR2(K.gp),grossMarginPct:aiR2(K.gm*100),expenses:aiR2(K.exp),netProfit:aiR2(K.net),netMarginPct:aiR2(K.nm*100),
      returnsValue:aiR2(K.ret),damagedCost:aiR2(K.dmg),discounts:aiR2(K.disc),customerDebtsOutstanding:aiR2(K.recv),
      prevPeriodRevenue:aiR2(K.prevRev),prevPeriodNet:aiR2(K.prevNet),transactions:K.tx,
      appScore:K.score,appVerdict:K.verdict.t},
    stock:{totalCapitalAtCost:aiR2(K.capAll),deadCapital:aiR2(K.capDead),slowCapital:aiR2(K.capSlow),deadThresholdDays:aiDead||"auto per category: slow after 45 (accessory) / 90 (device) / 120 (parts) / 60 (other), dead after double"},
    productTypes90d:K.types.map(function(g){return {type:g.ar,category:catName(g.cat),models:g.models,soldQty:g.sold,profit:aiR2(g.profit),capital:aiR2(g.capital),stalledModels:g.stalled};}),
    monthly12:K.months,
    categories:K.cats.map(function(c){return {category:catName(c.cat),revenue:aiR2(c.rev),profit:aiR2(c.profit),qty:c.qty};}),
    topItemsByProfit:K.items.slice(0,25).map(function(x){return {item:x.name,category:catName(x.cat),qty:x.qty,revenue:aiR2(x.rev),profit:aiR2(x.profit)};}),
    expensesByType:K.exps.slice(0,25).map(function(x){return {type:x.name,total:aiR2(x.amt),count:x.n};}),
    weekdayAvgProfit:K.wd.map(function(x){return {weekday:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][x.d],avgProfit:aiR2(x.avg)};}),
    inventoryRadar:K.radar.map(function(x){return {item:x.name,category:catName(x.cat),qty:x.qty,unitCost:x.cost,unitPrice:x.retail,capital:aiR2(x.cap),lastSale:x.last||null,idleDays:x.idle,sold90d:x.sold90,status:x.st};})
  };
}
function aiPrompt(obj){
  var ar=!isEn();
  var intro=ar?
"أنت محلل أعمال خبير بمحلات الموبايل والإكسسوارات والصيانة. هذه بيانات محلي مُصدَّرة من برنامج Star POS (العملة: "+curSymbol+").\n\nالمطلوب بالعربية وبشكل عملي ومختصر:\n1) حكمك: هل المحل ناجح أم لا، ولماذا (بالأرقام).\n2) أكبر 3 مشاكل مالية وأكبر 3 فرص.\n3) خطة للمواد الراكدة: ماذا أبيع بخصم وماذا أرجع للمورد وماذا أوقف شراءه.\n4) تحليل المصاريف وأين يمكن التوفير.\n5) توصيات تسعير وهوامش لأهم الأصناف.\n6) خطة عمل لـ 30 يوماً مرتبة حسب الأولوية.\nإن كانت المعلومات ناقصة (مثل غياب الإيجار والرواتب) فاذكر ذلك واسألني.\n\nالبيانات (JSON):\n":
"You are a business analyst expert in mobile-phone/accessory/repair shops. Below is my shop data exported from Star POS (currency: "+curSymbol+").\n\nPlease answer concisely and practically:\n1) Verdict: is the shop successful, and why (with numbers).\n2) Top 3 financial problems and top 3 opportunities.\n3) Dead-stock plan: what to discount, return to suppliers, or stop buying.\n4) Expense analysis and where to save.\n5) Pricing/margin recommendations for key items.\n6) A prioritized 30-day action plan.\nIf information is missing (e.g. rent or wages not recorded), say so and ask me.\n\nData (JSON):\n";
  return intro+JSON.stringify(obj);
}
function aiCsv(rows){
  return "\ufeff"+rows.map(function(r){ return r.map(function(c){ c=(c===null||c===undefined)?"":String(c); return /[",\n\r]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c; }).join(","); }).join("\r\n");
}
function aiToast(msg){ var e=$("aiMsg"); if(!e) return; e.textContent=msg; e.style.display=""; clearTimeout(aiToast._t); aiToast._t=setTimeout(function(){ e.style.display="none"; },4000); }
function aiCopy(txt){
  function fb(){ try{ var ta=document.createElement("textarea"); ta.value=txt; ta.style.cssText="position:fixed;opacity:0;top:0"; document.body.appendChild(ta); ta.select(); var ok=document.execCommand("copy"); document.body.removeChild(ta); return ok; }catch(e){ return false; } }
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ aiToast(aiL("تم النسخ — الصقه في ChatGPT أو Claude أو Gemini","Copied — paste it into ChatGPT, Claude or Gemini")); },function(){ aiToast(fb()?aiL("تم النسخ","Copied"):aiL("تعذّر النسخ، استخدم التحميل","Copy failed, use download")); }); }
  else aiToast(fb()?aiL("تم النسخ — الصقه في ChatGPT أو Claude أو Gemini","Copied — paste it into ChatGPT, Claude or Gemini"):aiL("تعذّر النسخ، استخدم التحميل","Copy failed, use download"));
}
function aiDownload(txt,name,mime){
  try{
    var f=null; try{ f=new File([txt],name,{type:mime}); }catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})&&/Android|iPhone|iPad/i.test(navigator.userAgent)){
      navigator.share({files:[f],title:name}).catch(function(){}); return;
    }
    var u=URL.createObjectURL(new Blob([txt],{type:mime})), a=document.createElement("a");
    a.href=u; a.download=name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(u); },2000);
    aiToast(aiL("تم تحميل الملف: ","File downloaded: ")+name);
  }catch(e){ aiToast(aiL("تعذّر التحميل، استخدم زر النسخ","Download failed, use Copy")); }
}
function aiStamp(){ return today(); }
/* مشاركة ملف نصي للذكاء الاصطناعي (على نمط النسخة الاحتياطية) */
function aiShareTxt(){
  var en=isEn(), txt, name="star-ai-analysis-"+aiStamp()+".txt";
  try{ txt=aiPrompt(aiBuildExport()); }catch(e){ aiToast(aiL("تعذّر إنشاء الملف","Could not build the file")); return; }
  var okMsg=aiL("تم إنشاء ملف التحليل: ","Analysis file ready: ")+name;
  var desk=!isAndroidApp() && (isElectron() || !FS);
  var pickP=null;
  if(desk && typeof window.showSaveFilePicker==="function"){
    try{ pickP=window.showSaveFilePicker({suggestedName:name,types:[{description:en?"Text file":"ملف نصي",accept:{"text/plain":[".txt"]}}]}); pickP.catch(function(){}); }catch(e){ pickP=null; }
  }
  function webDownload(){
    try{
      var u=URL.createObjectURL(new Blob([txt],{type:"text/plain"})), a=document.createElement("a");
      a.href=u; a.download=name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function(){ URL.revokeObjectURL(u); },2000);
      aiToast(okMsg);
    }catch(e){ aiToast(aiL("تعذّر إنشاء الملف","Could not create the file")); }
  }
  if(desk && pickP){
    pickP.then(function(h){ return h.createWritable().then(function(w){ return w.write(txt).then(function(){ return w.close(); }); }); })
      .then(function(){ aiToast(okMsg); })
      .catch(function(e){ if(isCancel(e)) return; webDownload(); });
    return;
  }
  var SH=isAndroidApp()?plug("Share"):null;
  if(SH){
    var cp="ai/"+name;
    FS.writeFile({path:cp,data:txt,directory:"CACHE",encoding:"utf8",recursive:true})
      .then(function(){ return FS.getUri({path:cp,directory:"CACHE"}); })
      .then(function(u){ return SH.share({title:name,dialogTitle:aiL("مشاركة ملف التحليل","Share analysis file"),url:u.uri}); })
      .then(function(){ aiToast(okMsg); })
      .catch(function(e){
        if(isCancel(e)) return;
        askPerm().then(function(){ return fsWrite(name,txt); }).then(function(){ aiToast(aiL("حُفظ الملف في ","File saved to ")+locName()+" ("+name+")"); })
          .catch(function(){ aiToast(aiL("تعذّر إنشاء الملف","Could not create the file")); });
      });
    return;
  }
  if(FS){
    askPerm().then(function(){ return fsWrite(name,txt); }).then(function(){ aiToast(aiL("حُفظ الملف في ","File saved to ")+locName()+" ("+name+")"); })
      .catch(function(){ aiToast(aiL("تعذّر إنشاء الملف","Could not create the file")); });
    return;
  }
  var f=null; try{ f=new File([txt],name,{type:"text/plain"}); }catch(e){}
  if(f && navigator.share && navigator.canShare && navigator.canShare({files:[f]}) && /Android|iPhone|iPad/i.test(navigator.userAgent)){
    navigator.share({files:[f],title:name}).then(function(){ aiToast(okMsg); }).catch(function(e){ if(!isCancel(e)) webDownload(); });
    return;
  }
  webDownload();
}

(function(){
  var w=function(id,fn){ var e=$(id); if(e) e.onclick=fn; };
  w("nA",function(){ setView("a"); });
  w("aiShareBtn",function(){ aiShareTxt(); });
  var per=$("aiPer"); if(per) per.onchange=function(){ aiDays=parseInt(per.value,10)||0; AI_LIMIT=12; renderAI(); };
  var dd=$("aiDead"); if(dd) dd.onchange=function(){ aiDead=parseInt(dd.value,10)||0; AI_LIMIT=12; renderAI(); };
  document.querySelectorAll("#aiRadarTabs button").forEach(function(b){ b.onclick=function(){ aiRadarF=b.getAttribute("data-r"); AI_LIMIT=12; renderAI(); }; });
})();


}
