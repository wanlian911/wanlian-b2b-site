// أدلة (مقالات) بالعربية
// بيانات وصفية للقوائم /ar/blog/ وصفحات الوسوم /ar/tags/.
// href يشير إلى الصفحات الفعلية /ar/guides/<slug>/.
export interface GuideAr {
  title: string;
  description: string;
  href: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
}

export const guidesAr: GuideAr[] = [
  {
    title: 'دليل اختيار وتحديد مقاس صمام الرش الشامل (2026)',
    description: 'شرح عمل صمام الرش الشامل ZSFM، وحساب التدفق وزمن التشغيل، وخيارات التشغيل، وتخطيطات الرؤوس المفتوحة والمراقبات، والاختبار وبيانات طلب السعر.',
    href: '/ar/guides/deluge-valve-selection-guide/',
    tocPreview: ["1. متى يحتاج النظام إلى حماية بالرش الشامل", "2. كيف تعمل مجموعة صمام الرش الشامل ZSFM", "3. اختيار طريقة التشغيل"],
    date: '2026-10-28',
    category: 'حماية الحريق',
    readTime: '9 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'مقارنة خلاطات الحريق AWWA C502/C503 وEN 14461',
    description: 'مقارنة خلاطات الحريق AWWA C502/C503 وEN 14461: فئات الضغط، وأنماط المخارج، والمواد، واختبارات النوع، وكيفية إعداد مواصفة مقبولة.',
    href: '/ar/guides/awwa-c502-c503-vs-en-14461-fire-hydrants/',
    tocPreview: ["1. المعيار الذي تستند إليه مواصفتك فعليًا", "2. الضغط المقنن وعمق التركيب", "3. ترتيب المخارج وأنماط الوصل"],
    date: '2026-10-28',
    category: 'حماية الحريق',
    readTime: '9 min read',
    tags: ['fire-hydrant', 'procurement']
  },
  {
    title: 'ترتيب شفط مضخة الحريق وخزان مياه الحريق (2026)',
    description: 'تحديد حجم خزان مياه الحريق، وقواعد الشفطين، ومنع الدوامة، والتعبئة والتحكم بالمنسوب لترتيب شفط مضخة حريق مطابق.',
    href: '/ar/guides/fire-pump-suction-water-tank-guide/',
    tocPreview: ["1. من أين يأتي حجم مياه الحريق؟", "2. تحديد احتياطي مياه الحريق", "3. قاعدة الشفطين واختراقات الخزان"],
    date: '2026-10-28',
    category: 'حماية الحريق',
    readTime: '9 min read',
    tags: ['fire-protection', 'industrial-valves']
  },
  {
    title: 'مقارنة عروض موردي الصمامات الصينيين | دليل B2B',
    description: 'دليل مشتريات لطلبات RFQ إلى مصانع الصمامات الصينية: المواصفات، اختلاف العروض، التكاليف الخفية، التقييم والتحقق قبل الترسية.',
    href: '/ar/guides/china-valve-supplier-quote-guide/',
    tocPreview: ["1. لماذا يختلف عرضان للصمام نفسه؟", "2. كتابة RFQ للحصول على عروض دقيقة", "3. قراءة عرض السعر بندًا بندًا"],
    date: '2026-10-28',
    category: 'توريد',
    readTime: '9 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'دليل أنظمة الإغراق بالرغوة ورش الماء والرغوة',
    description: 'دليل B2B لأنظمة الإغراق بالرغوة ورش الماء والرغوة لمخاطر الفئة B: الصمام، المعايرة، المراكز، أجهزة التصريف والاختبار الميداني.',
    href: '/ar/guides/foam-deluge-system-guide/',
    tocPreview: ["1. متى تتفوق الرغوة على الماء", "2. مكونات نظام الإغراق بالرغوة", "3. مقارنة خيارات المعايرة"],
    date: '2026-10-28',
    category: 'حماية الحريق',
    readTime: '9 min read',
    tags: ['fire-protection', 'sprinkler-systems']
  },
  {
    title: 'منع الارتداد في شبكات إطفاء الحريق ومياه الشرب (دليل 2026)',
    description: 'لماذا أجهزة منع الارتداد إلزامية في شبكات المياه المزدوجة، وكيف يعمل صمام الرجوع المزدوج HS41X، والتحكم في الاتصالات المتقاطعة، وقائمة اختيار للمشترين B2B.',
    href: '/ar/guides/backflow-prevention-guide/',
    tocPreview: ["لماذا يُهمّ منع الارتداد","فئات الخطورة وأنواع الأجهزة","كيف يعمل تجميع الرجوع المزدوج HS41X"],
    date: '2026-09-14',
    category: 'السلامة الهيدروليكية',
    readTime: '8 دقائق قراءة',
    tags: ['backflow-prevention', 'industrial-valves', 'fire-protection']
  },
  {
    title: 'دليل اختيار بكرات مران الحريق وخزائن الإطفاء (2026)',
    description: 'كيف تخصص بكرات المران الداخلية والخزائن الحائطية ووحدات الرغوة: طول وقطر المران، أوضاع الفوهة، مواد الخزانة، اختيار نوع الرغوة والامتثال لحرائق الفئة A/B.',
    href: '/ar/guides/fire-hose-reel-cabinet-guide/',
    tocPreview: ["دور بكرات مرن والخزائن","بكرة مرن مقابل خزانة حريق: التعريفات","طول المرن وقطره وضغطه"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '7 دقائق قراءة',
    tags: ['fire-hose-reel', 'fire-protection']
  },
  {
    title: 'اختيار منظور ماء: يدوي مقابل ذاتي التتبع (ZDMS) — دليل',
    description: 'منظورات يدوية PS مقابل مدافع ذاتية التتبع ZDMS — مدى، تدفق، كشف، زمن استجابة ومقارنة تكلفة للحماية الصناعية والمساحات الكبيرة.',
    href: '/ar/guides/fire-water-monitor-selection-guide/',
    tocPreview: ["المنظورات اليدوية (سلسلة PS): تحكم المشغل","المنظورات ذاتية التتبع (ZDMS): استجابة مستقلة","مقارنة مباشرة"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '6 دقائق قراءة',
    tags: ['fire-water-cannon', 'fire-protection']
  },
  {
    title: 'صمامات أنظمة رش الحريق: دليل شامل (رطب، شامل، فعل مسبق)',
    description: 'كيف تعمل صمامات الإنذار الرطبة ZSFZ والرش الشامل ZSFM والفعل المسبق ZSFY ومؤشرات التدفق ZSJZ — ومتى تخصص كل واحدة لنظام رشك.',
    href: '/ar/guides/fire-sprinkler-system-valves-guide/',
    tocPreview: ["1. أنظمة الأنابيب الرطبة: صمام الإنذار الرطب ZSFZ","2. أنظمة الرش الشامل: صمام الرش الشامل ZSFM","3. أنظمة الفعل المسبق: صمام التشغيل المزدوج ZSFY"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '7 دقائق قراءة',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'قائمة التحقق B2B: كيف تفحص مصنّع معدات الحريق',
    description: 'قائمة العناية الواجبة من 8 نقاط للتحقق من مصنّعي الصمامات — الشهادات وتقارير الاختبار بالدفعة وتدقيق المصنع والعينات وإشارات التنبيه عند الشراء من الصين.',
    href: '/ar/guides/b2b-valve-sourcing-checklist/',
    tocPreview: ["قائمة التحقق الثمانية","ملخص العلامات التحذيرية","كيف تطلب عرض سعر موثّق"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '6 دقائق قراءة',
    tags: ['procurement', 'certification', 'industrial-valves']
  },
  {
    title: 'التحقق من صمامات الحريق المعتمدة UL وFM: 4 فحوص',
    description: 'تحقق بنفسك من اعتماد UL أو FM لصمامات الحريق: خطوات Product iQ وApproval Guide، وأفخاخ النموذج والمقاس، وما يجب حفظه.',
    href: '/ar/guides/how-to-choose-ul-listed-fire-valves/',
    tocPreview: ["1. ما يثبته اعتماد UL فعليًا","2. تحقّق من اعتماد UL: فحص Product iQ بأربع خطوات","3. تحقّق من اعتماد FM في دليل الاعتماد"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '10 دقائق قراءة',
    tags: ['certification', 'fire-protection', 'industrial-valves']
  },
  {
    title: 'دليل شراء مدافع مياه الحريق: ثابت، عن بُعد، أم ذكي؟ (2026)',
    description: 'متى تحتاج مدفع مياه، ثابت مقابل عن بُعد مقابل ذاتي التتبع، حساب التدفق والمدى، تكامل التحكم وقائمة توريد قائمة على الموقع.',
    href: '/ar/guides/fire-water-cannon-buying-guide/',
    tocPreview: ["1. هل تحتاج فعلًا إلى مدفع مياه؟","2. ثابت، تحكم عن بُعد، أو تتبّع آلي؟","3. حساب التدفق والمدى"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '6 دقائق قراءة',
    tags: ['fire-water-cannon', 'fire-protection']
  },
  {
    title: 'أنظمة رش الحريق: رطبة أم جافة أم فعل مسبق؟ (دليل 2026)',
    description: 'مقارنة عملية لأنظمة الرطبة والجافة والفعل المسبق، وكيف تختار رؤوس الرش (معامل K، حرارة، استجابة)، والمكونات التي تحتاجها قوائمك.',
    href: '/ar/guides/fire-sprinkler-system-wet-dry-preaction/',
    tocPreview: ["أنواع الأنظمة الثلاثة مقارنةً","اختيار رؤوس الرش","المكونات التي يحتاجها BOM"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '7 دقائق قراءة',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'كيف تختار خلاط حريق لمشاريع بلدية وصناعية (دليل 2026)',
    description: 'دليل توريد خطوة بخطوة يغطي أنواع الخلاطات وفئات الضغط ومعايير الاتصال ومتطلبات الشهادات وقائمة المصنع قبل الطلب.',
    href: '/ar/guides/how-to-choose-a-fire-hydrant/',
    tocPreview: ["افهم متطلب خلاطك أولًا","أنواع خلاطات الحريق موضحة","المواصفات الرئيسية للمقارنة"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-hydrant', 'fire-protection']
  },
  {
    title: 'صمام البوابة مقابل صمام الفراشة في حماية الحريق',
    description: 'قارن أداء الإغلاق والمساحة وفقد الضغط والصيانة ومعايير اختيار المشروع لخطوط الحماية من الحريق.',
    href: '/ar/guides/gate-valve-vs-butterfly-valve-fire-protection/',
    tocPreview: ["كيف تعمل: مقارنة سريعة","بوابة مقابل فراشة: مقارنة مباشرة","مكان كل صمام في أنظمة الحماية من الحريق"],
    date: '2026-09-14',
    category: 'صمامات',
    readTime: '7 دقائق قراءة',
    tags: ['industrial-valves', 'fire-protection']
  },
  {
    title: 'أنواع صمامات تحكم الرش: OS&Y والفراشة ورجوع',
    description: 'أدوار صمامات البوابة OS&Y والفراشة بالإشارة ورجوع في أنظمة الرش، مع جدول مقارنة وقائمة تخصيص UL/FM للمشترين B2B.',
    href: '/ar/guides/fire-sprinkler-control-valve-types/',
    tocPreview: ["دور صمامات التحكم في رش الحريق","صمامات البوابة OS&Y: عزل رئيسي مُراقب","صمامات الفراشة بالإشارة لتحكم المقاطع"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'دليل صمامات البوابة بحجاب محكم: بفلنجة ANSI للبخار والنفط الحراري',
    description: 'كيف تعمل إحكام مزدوج بحجاب معدني ملحوم، أين تخصص صمامات الحجاب المحكم، معيار ANSI/GB وقائمة تخصيص B2B لخدمة البخار والنفط الحراري.',
    href: '/ar/guides/bellows-seal-gate-valve-guide/',
    tocPreview: ["ما هو صمام البوابة بحجاب محكم؟","كيف يعمل الإحكام المزدوج","أين تُخصص صمامات الحجاب"],
    date: '2026-09-14',
    category: 'صمامات',
    readTime: '7 دقائق قراءة',
    tags: ['industrial-valves', 'bellows-seal-gate-valve']
  },
  {
    title: 'دليل صمامات خفض الضغط: PRV هيدروليكي 500X (2026)',
    description: 'كيف تعمل صمامات خفض الضغط ذاتية التشغيل الهيدروليكية، 500X مقابل تحكم مستوى F745X مقابل طافية عن بعد 100X، تركيب وقائمة تخصيص B2B لشبكات إمداد المياه.',
    href: '/ar/guides/pressure-reducing-valve-guide/',
    tocPreview: ["ما هو صمام خفض الضغط الهيدروليكي؟","كيف يعمل صمام 500X الذاتي","خفض الضغط مقابل التحكم بالمستوى مقابل الطافية"],
    date: '2026-09-14',
    category: 'السلامة الهيدروليكية',
    readTime: '8 دقائق قراءة',
    tags: ['backflow-prevention', 'industrial-valves']
  },
  {
    title: 'أنواع صمامات الرجوع ودليل الاختيار: كروي منزلق مقابل متذبذب (2026)',
    description: 'مقارنة أنواع صمامات الرجوع — متذبذب مقابل كروي منزلق HQ41X مقابل كروي HQ44X: فقد الضغط، صدمة الماء، إغلاق بلا طرقة، اتجاه تركيب وقائمة تخصيص B2B.',
    href: '/ar/guides/check-valve-types-guide/',
    tocPreview: ["ما هو صمام الرجوع؟","أنواع صمامات الرجوع في لمحة","الكرة المنزلقة مقابل الرجوع المتذبذب"],
    date: '2026-09-14',
    category: 'صمامات',
    readTime: '8 دقائق قراءة',
    tags: ['industrial-valves', 'backflow-prevention']
  },
  {
    title: 'دليل اختيار الطفايات: بودرة جافة ABC للمشترين B2B (2026)',
    description: 'كيف تختار الطفايات المحمولة لمشاريع التصدير: فئات الحريق مقابل عوامل الإطفاء، مواصفات البودرة ABC، شهادة ISO 7165 وCCCF، تطبيقات وقائمة شراء مصنع تغطي OEM وMOQ وتغليف البضائع الخطرة.',
    href: '/ar/guides/fire-extinguisher-selection-guide/',
    tocPreview: ["1. لماذا تتصدّر طفايات الحريق توريد الحماية من الحريق","2. فئات الحريق ووسائط الإطفاء","3. شرح مواصفات البودرة الجافة ABC"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'دليل شراء مران الحريق المسطح: أحجام، بطانات، وصلات (2026)',
    description: 'كيف تشتري مران الحريق المسطح للحماية من الحريق ونقل الماء الصناعي: بناء المران وإحكام الحواف، حساب القطر والطول، معايير الوصلات Storz/BS336/NIST، فوهات وقائمة مصنع OEM.',
    href: '/ar/guides/fire-hose-buying-guide/',
    tocPreview: ["1. الخرطوم المسطع مقابل بكرة خرطوم الحريق","2. تصنيع الخراطيم: الغلاف والبطانة وإحكام الحواف","3. تحديد المقاس: القطر والطول والتطبيقات"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'Wanlian Fluid مقابل American AVK: أي مورّد خلاطات وصمامات يناسب مشروعك 2026؟',
    description: 'مقارنة مدعومة بالبيانات بين Wanlian Fluid وAmerican AVK للتوريد 2026: خطوط المنتجات وخلاطات AWWA C502 وأنظمة الجودة والتكلفة ومدة التوريد — وكيف تختار الجغرافيا والنطاق والمواصفات المورّد الصحيح.',
    href: '/ar/guides/wanlian-fluid-vs-american-avk/',
    tocPreview: ["American AVK: من هم فعليًا","Wanlian Fluid: من هم فعليًا","كيف تقارن خطوط المنتجات؟"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'كيف تفحص مورّد صيني للصمامات ومعدات الحريق في 2026',
    description: 'قائمة تحقق من 5 خطوات لمورّدي 2026: التحقق من صلاحية ISO 9001، تقارير اختبار مطابقة للمعيار، فحص من طرف ثالث، إشارات تحذير تقليد، ووثائق استيراد.',
    href: '/ar/guides/how-to-verify-chinese-valve-supplier/',
    tocPreview: ["1. تحقق من الشركة، لا من الكتيّب","2. مطابقة المنتج مع معيار أمر الشراء","3. افرض اختبارًا لكل وحدة وفحصًا من طرف ثالث"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '7 دقائق قراءة',
    tags: ['procurement', 'certification']
  },
  {
    title: 'معايير خلاطات الحريق ومران الحريق والصمامات مفسرة: AWWA، NFPA، EN، ISO',
    description: 'دليل معايير للمشترين: AWWA C502/C515، NFPA 1961، EN 14384، BS 750، EN 1074 وISO 5208 — مع عملية 5 فحوصات لشراء معدات مطابقة من الصين.',
    href: '/ar/guides/fire-hydrant-valve-standards-guide/',
    tocPreview: ["عائلات المعايير الخمس التي ستقابلها فعليًا","كيف تقرأ معيارًا مقابل تقرير اختبار","ما تعنيه تصنيفات وفئات الضغط عمليًا"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'دليل الامتثال CE وEN 12845: معدات حريق لسوق أوروبا (2026)',
    description: 'الامتثال الأوروبي للحماية من الحريق مفسر للمشترين B2B: متطلبات سحب مضخة الرش EN 12845، علامة CE على مستوى النموذج، اختبارات صمامات EN 12266-1، أنظمة وصلات Storz/BS336/KWS وخط ISO 7165 مقابل CCCF للطفايات.',
    href: '/ar/guides/ce-en12845-fire-protection-compliance/',
    tocPreview: ["لماذا يُهمّ الامتثال الأوروبي لمعدات الحريق","أساسيات علامة CE: على مستوى الموديل لا السلسلة","EN 12845 وحزمة سحب مضخة الحريق"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['certification', 'fire-protection']
  },
  {
    title: 'دليل اختيار رؤوس الرش: معامل K، حرارة، استجابة (2026)',
    description: 'كيف تختار رؤوس الرش: معامل K وتدفق (K=80/K=115)، تصنيفات الحرارة وألوان الكبسولة، استجابة سريعة مقابل قياسية، اتجاه معلّق/عمودي/جانبي/مخفي، وتدرج UL في سياق NFPA 13.',
    href: '/ar/guides/fire-sprinkler-head-selection-guide/',
    tocPreview: ["1. ابدأ من نوع النظام ثم الرأس","2. معامل K والتدفق: مطابقة إمداد الماء","3. تصنيفات الحرارة وترميز ألوان الكبسولة"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'دليل صمامات حماية الحريق بمسار: بمسار مقابل بفلنجة (2026)',
    description: 'صمامات بمسار لخطوط الرش مقابل بفلنجة: فراشة بالإشارة، بوابة OS&Y، بوابة فولاذ مقاوم للصدأ وصمامات كهرومغناطيسية بمسار، سرعة تركيب، مراقبة وقائمة B2B.',
    href: '/ar/guides/grooved-fire-protection-valves-guide/',
    tocPreview: ["1. ما هو الصمام بمسار؟","2. بمسار مقابل بفلنجة مقابل مسنّن","3. عائلة صمامات الحريق بمسار"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-protection', 'industrial-valves']
  },
  {
    title: 'دليل خلاطات مضادة للتجمد ومضادة للاصطدام: مناخ بارد وأمان (2026)',
    description: 'خلاطات جافة العمود المضادة للتجمد، خلاطات اصطدام ببراجز قطع، ونماذج مراقبة ذكية IoT: حماية التجمد، قطع عند الاصطدام، تنظيم ضغط وقائمة اختيار B2B.',
    href: '/ar/guides/antifreeze-anti-collision-fire-hydrant-guide/',
    tocPreview: ["لماذا تفشل الخلاطات في الطقس البارد","كيف تعمل الخلاطات المقاومة للتجمد (البرميل الجاف)","كيف تُغلق الخلاطات المضادة للاصطدام"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-hydrant', 'fire-protection']
  },
  {
    title: 'دليل اتصال هيئة الإطفاء (سويدي): مدخلات، وصلات، تركيب (2026)',
    description: 'اتصالات سويدية لهيئة الإطفاء مفسرة: مدخلان DN65 (SQS65/KWS65)، مخرج بفلنجة DN100، صمام تحكم مدمج، خيارات وصلات Storz وHS، تركيب وقائمة تخصيص B2B.',
    href: '/ar/guides/fire-department-connection-siamese-guide/',
    tocPreview: ["1. ما هو اتصال هيئة الإطفاء؟","2. مدخلان ومخرج واحد","3. معايير موصلات المداخل والموصّلات"],
    date: '2026-09-14',
    category: 'حماية الحريق',
    readTime: '8 دقائق قراءة',
    tags: ['fire-protection', 'fire-hydrant']
  },
  {
    title: 'كشف الصمامات المزيفة وشهادات الحريق المقلّدة — دليل 2026',
    description: 'دليل المشترين من الصين: كشف الصمامات المزيفة وشهادات UL وFM المقلّدة وخلاطات الحريق المنسوخة. قائمة كشف، إشارات تحذيرية، وتحقيق المورّد قبل الدفع.',
    href: '/ar/guides/detect-fake-valves-fire-equipment-counterfeits/',
    tocPreview: ["1. لماذا تتركّز المقلّدات في هذه الفئة","2. الأشكال الشائعة للمنتجات المقلّدة","3. قائمة كشف من سبعة خطوات"],
    date: '2026-09-14',
    category: 'توريد B2B',
    readTime: '8 دقائق قراءة',
    tags: ['procurement', 'certification']
  },
  {
    title: 'بنية المياه البلدية وحماية الحريق في أمريكا اللاتينية: دليل توريد B2B (2026)',
    description: 'توريد خلاطات الحريق وصمامات البوابة وخراطيم الحريق لبنية المياه البلدية وشبكات الحريق في أمريكا اللاتينية: أنظمة المعايير الإقليمية، الحزم بطلب واحد، توثيق المواصفات ومصفوفة الاختيار.',
    href: '/ar/guides/municipal-water-fire-infrastructure-latinamerica/',
    tocPreview: ["1. ما يتضمنه نطاق مياه وحريق بلدي فعليًا","2. أنظمة المعايير في المنطقة: ما قد يطلبه العطاء","3. كيف يخفض أمر شراء واحد مخاطر التنسيق"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '8 دقائق قراءة',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'متطلبات الشهادات لصمامات وخلاطات الحريق في أمريكا اللاتينية (2026)',
    description: 'ماذا تعني شهادات UL وFM وAWWA وNOM وABNT في عطاءات الحريق اللاتينية، وكيف تُمنح لكل موديل، وكيف تتحقق من أصالة الشهادات والوثائق التي تطلبها لكل موديل.',
    href: '/ar/guides/latinamerica-certification-requirements-fire-valves/',
    tocPreview: ["1. مشهد الاعتمادات لمشاريع الحريق في أمريكا اللاتينية","2. الاعتماد بالتفصيل: ما هو وكيف تتحقق منه","3. على مستوى النموذج مقابل على مستوى المصنع: التمييز الذي يهم"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '8 دقائق قراءة',
    tags: ['certification', 'procurement', 'industrial-valves']
  },
  {
    title: 'Wanlian Fluid مقابل AVK Latinoamérica: مورد صمامات وخلاطات حريق',
    description: 'Wanlian Fluid مقابل AVK Latinoamérica (AVK Válvulas، تاراغونا): شبكات التوزيع، نطاق المنتجات، حزم الطلب الواحد، OEM، بنية التكلفة ومدة التوريد — وكيف تختار لمشروعك اللاتيني.',
    href: '/ar/guides/wanlian-fluid-vs-avk-latinamerica/',
    tocPreview: ["AVK Latinoamérica: من هي فعليًا","Wanlian Fluid: من هي فعليًا","مقارنة جنبًا إلى جنب"],
    date: '2026-09-14',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'دليل صمام موازنة رقمي HVAC: اختيار SP45F',
    description: 'دليل صمام موازنة HVAC الرقمي SP45F: نقاط اختبار الضغط، القفل الرقمي، التثبيت وموازنة الأنظمة الهيدروليكية، مع قائمة بيانات RFQ — من مصنع Quanzhou Wanlian Fluid.',
    href: '/ar/guides/hvac-digital-balancing-valve-guide/',
    tocPreview: ["1. ما هو صمام موازنة HVAC؟","2. كيف يعمل صمام SP45F الرقمي","3. صمام الموازنة مقابل صمام خفض الضغط"],
    date: '2026-09-14',
    category: 'صمامات صناعية',
    readTime: '8 دقائق قراءة',
    tags: ['industrial-valves', 'backflow-prevention']
  },
  {
    title: 'Wanlian Fluid مقابل Zhiyuan Fire: موردو حماية حريق مائية مقابل غازية (2026)',
    description: 'Wanlian Fluid مقابل Zhiyuan Fire لعام 2026: خلاطات حريق ومدافع وصمامات مقابل الإطفاء الغازي FM200/IG541 — أي مورد صيني لمعدات الحريق يناسب مشروعك؟',
    href: '/ar/guides/wanlian-fluid-vs-zhiyuan/',
    tocPreview: ["1. Zhiyuan Fire: من هي فعليًا","2. Wanlian Fluid: من نحن فعليًا","3. مقارنة جنبًا إلى جنب"],
    date: '2026-09-21',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'مراقبة مخاطر التوريد عبر الحدود: whitepaper للمشتريين B2B (2026) | Wanlian Fluid',
    description: 'كيف تتحكم في مخاطر التوريد عبر الحدود لمعدات الحريق والبنية التحتية المائية: 8 عائلات للمخاطر، مراقبات قبل الشحن، هيكل الدفع، وقائمة أعلام حمراء.',
    href: '/ar/guides/cross-border-procurement-risk-whitepaper/',
    tocPreview: ["1. لماذا تفشل عمليات التوريد عبر الحدود: إطار المخاطر","2. العائلات الثمانية للمخاطر","3. مخاطر الطرف الآخر والأصالة"],
    date: '2026-09-21',
    category: 'Whitepaper',
    readTime: '12 دقائق قراءة',
    tags: ['procurement', 'certification']
  },
  {
    title: 'جدول مواد نظام رشاشات مبنى تجاري: دليل توريد كامل (2026)',
    description: 'جدول مواد كامل (BOM) لنظام رشاشات مبنى تجاري: مجموعات صمامات الإنذار، صمامات OS&Y والإشارة، اتصال السويدي، رؤوس الرشاشات، ومؤشرات التدفق — حزمة واحدة، أمر شراء واحد، وموثّق لكل بند.',
    href: '/ar/guides/commercial-building-sprinkler-system-bom-guide/',
    tocPreview: ['1. لماذا تُشترى حزمة الرشاشات كنطاق واحد', '2. مجموعة صمام الإنذار: قلب النظام المبلل', '3. العزل المُراقب: صمامات OS&Y والفراشة الإشارة'],
    date: '2026-09-22',
    category: 'حماية الحريق',
    readTime: '9 دقائق قراءة',
    tags: ['sprinkler-systems', 'fire-protection', 'procurement']
  },
  {
    title: 'ترقية رئيس مياه الحريق البلدي: حزمة صمامات وخلاطات ومران (2026)',
    description: 'شرح ترقيات رئيس مياه الحريق البلدي: صمامات العزل، الخلاطات المضادة للتجمد، مران الحريق ووصلات الأسطول، معايير سوق الوجهة، وكيف تقلّل حزمة مدمجة واحدة مخاطر العطاء وتبسط التسليم والفحص النهائي.',
    href: '/ar/guides/municipal-fire-water-main-upgrade-guide/',
    tocPreview: ['1. ماذا يشمل ترقية رئيس مياه الحريق فعليًا؟', '2. صمامات العزل: Z41X مقابل المتلسكوبية Z41X-T', '3. اختيار الخلاطات حسب المناخ ومخاطر الشارع'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '8 دقائق قراءة',
    tags: ['fire-hydrant', 'industrial-valves', 'procurement']
  },
  {
    title: 'Wanlian Fluid مقابل Tupy: معدات الحريق وصمامات الحديد المرن (2026)',
    description: 'مقارنة Wanlian Fluid مقابل Tupy لعام 2026: صمامات الحديد المرن وخلاطات الحريق وصمامات الإنذار والمران — أيهما يناسب مشروع المياه والحريق في أمريكا اللاتينية؟',
    href: '/ar/guides/wanlian-fluid-vs-tupy/',
    tocPreview: ['1. Tupy: من هم فعليًا', '2. Wanlian Fluid: من نحن فعليًا', '3. كيف تُقارن خطوط منتجاتهما؟'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'industrial-valves']
  },
  {
    title: 'وانليان فليد ضد مولر: مقارنة توريد خلاطات الحريق والصمامات (2026)',
    description: 'مقارنة وانليان فليد ومولر لعام 2026: خلاطات الحريق والصمامات والمواصفات والشهادات والتكلفة وأزمنة التسليم — من يناسب مشروعك بالمواصفة الأمريكية أو التصديرية؟',
    href: '/ar/guides/wanlian-fluid-vs-mueller/',
    tocPreview: ['1. Mueller: من هم فعليًا', '2. Wanlian Fluid: من نحن فعليًا', '3. كيف تُقارَن خطوط منتجاتهما؟'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '10 دقائق قراءة',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'سوق الحماية من الحريق 2026: بيانات، نمو وإشارات توريد (تقرير)',
    description: 'تقرير بيانات سوق الحماية من الحريق 2026: مقارنة سبعة تقديرات أبحاث مستقلة جنبًا إلى جنب، قراءة إشارات النمو الإقليمية، وما تعنيه هذه الأرقام فعليًا لتوريد الصمامات والخلاطات ومعدات الحريق.',
    href: '/ar/guides/fire-protection-market-data-report-2026/',
    tocPreview: ['1. حجم السوق — ولماذا تختلف الأرقام', '2. إشارات إقليمية: أين يكمن النمو', '3. ما الذي تعنيه البيانات للتوريد'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '8 دقائق قراءة',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'Wanlian Fluid ضد CA-FIRE: أي مصنّع حماية حريق صيني يناسب مشروعك 2026',
    description: 'مقارنة Wanlian Fluid وCA-FIRE لعام 2026: رشاشات معتمدة FM، منظورات الحريق، الخلاطات، صمامات الإنذار، صمامات التحكم الهيدروليكي وحزم الحريق الكاملة — أي مصنّع حريق صيني يناسب مشروعك؟',
    href: '/ar/guides/wanlian-fluid-vs-ca-fire/',
    tocPreview: ['1. CA-FIRE: من هم فعليًا', '2. Wanlian Fluid: من نحن فعليًا', '3. كيف تُقارَن خطوط منتجاتهما؟'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'Wanlian Fluid ضد Forede: اختيار مصنّع منظورات ومعدات الحريق الصيني (2026)',
    description: 'مقارنة Wanlian Fluid وForede لعام 2026: منظورات الحريق، مدافع المياه، أنظمة الرغوة، خلاطات الحريق، صمامات الإنذار والتحكم الهيدروليكي — أي مصنّع معدات حريق صيني يناسب مشروعك؟',
    href: '/ar/guides/wanlian-fluid-vs-forede/',
    tocPreview: ['1. Forede: من هم فعليًا', '2. Wanlian Fluid: من نحن فعليًا', '3. كيف تُقارَن خطوط منتجاتهما؟'],
    date: '2026-09-22',
    category: 'توريد',
    readTime: '9 دقائق قراءة',
    tags: ['procurement', 'fire-protection', 'fire-water-cannon']
  },
];
