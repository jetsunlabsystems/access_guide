import React, { useState, useMemo } from 'react';
import { 
  Globe, 
  Search, 
  Filter, 
  Map, 
  Database, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  BarChart3, 
  ArrowRight,
  ArrowLeft,
  Download,
  Info,
  ChevronDown,
  ChevronUp,
  FileText,
  Activity,
  BookOpen
} from 'lucide-react';

// --- DATA & TRANSLATIONS ---

const TRANSLATIONS = {
  en: {
    title: "Smart-City Accessibility Guide",
    subtitle: "Administrative data & implementation guidance",
    how_to_use_title: "How to use this guide",
    how_to_use_text: "This page is a reference-first, interactive guide that explains 22 accessibility domains. Use the flows to view curated recommendations and expand any row to learn methods, examples, and references.",
    flows_policy: "Policy Primer",
    flows_data: "Data Readiness",
    flows_implementation: "Implementation Checklist",
    tab_data: "Domains",
    tab_framework: "Framework",
    tab_phasing: "Phases",
    tab_resources: "Resources & References",
    search_placeholder: "Search attributes, owners, or topics...",
    filter_all: "All Domains",
    col_domain: "Accessibility Domain",
    col_meaning: "Plain Language Meaning",
    col_type: "Data Type",
    col_owner: "Owner / Admin",
    col_update: "Update Reality",
    col_risk: "Gaps & Risks",
    col_phase: "Implementation Phase",
    col_data_avail: "Data Availability",
    col_confidence: "Data Confidence",
    sub_col_attribute: "Granular Attribute",
    sub_col_standard: "Technical Standard / Case Study",
    sub_col_challenge: "Collection Challenge",
    resources_title: "Further Reading & Resources",
    resources_academic: "Academic Papers",
    resources_standards: "Standards & Guidelines",
    resources_tools: "Tools & Software",
    resources_examples: "City Examples"
  },
  ar: {
    title: "دليل الوصولية للمدن الذكية",
    subtitle: "البيانات الإدارية وإرشادات التنفيذ",
    how_to_use_title: "كيفية استخدام هذا الدليل",
    how_to_use_text: "تعد هذه الصفحة دليلا تفاعليا وموجهاً، تشرح 22 مجال وصولية. استخدم المسارات لرؤية توصيات مُختارة وقم بتوسيع أي صف لعرض الطرق، الأمثلة، والمراجع.",
    flows_policy: "مقدمة سياسات",
    flows_data: "جاهزية البيانات",
    flows_implementation: "قائمة التحقق للتنفيذ",
    tab_data: "المجالات",
    tab_framework: "الإطار",
    tab_phasing: "المراحل",
    tab_resources: "الموارد والمراجع",
    search_placeholder: "بحث في السمات، المالكين أو المواضيع...",
    filter_all: "جميع المجالات",
    col_domain: "مجال إمكانية الوصول",
    col_meaning: "المعنى بلغة مبسطة",
    col_type: "نوع البيانات",
    col_owner: "المالك / المسؤول",
    col_update: "واقع التحديث",
    col_risk: "الفجوات والمخاطر",
    col_phase: "مرحلة التنفيذ",
    col_data_avail: "توفر البيانات",
    col_confidence: "ثقة البيانات",
    sub_col_attribute: "السمة التفصيلية",
    sub_col_standard: "المعيار الفني / دراسة حالة",
    sub_col_challenge: "تحديات الجمع",
    resources_title: "قراءات إضافية وموارد",
    resources_academic: "الأبحاث الأكاديمية",
    resources_standards: "المعايير والإرشادات",
    resources_tools: "الأدوات والبرمجيات",
    resources_examples: "أمثلة المدن"
  }
};

// Duplicate of DATA_ROWS from tabel_demo.jsx; we will map 'priority' to new categorical fields here
const DATA_ROWS = [
  // 1. Sidewalk existence
  {
    id: 1,
    domain_en: "Sidewalk existence & continuity",
    domain_ar: "وجود واستمرارية الرصيف",
    meaning_en: "Is there a sidewalk, and does it suddenly disappear?",
    meaning_ar: "هل يوجد رصيف وهل ينقطع فجأة؟",
    type: "Vector (Lines)",
    owner_en: "Municipality / Urban Planning",
    owner_ar: "البلدية / التخطيط الحضري",
    update: "Low",
    risk_en: "Drawn once, never verified",
    risk_ar: "رُسمت مرة واحدة ولم يتم التحقق منها",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "NYC Open Data sidewalk inventory; London's pavement condition surveys",
    examples_ar: "مخزون الرصيف في بيانات نيويورك المفتوحة؛ مسوحات حالة الرصف في لندن",
    explanation_en: "Sidewalks are the primary pedestrian infrastructure. Missing or discontinuous sidewalks force people onto roads, creating safety hazards.",
    explanation_ar: "الرصف هو البنية التحتية الرئيسية للمشاة. الرصف المفقود أو غير المتصل يجبر الناس على الطرق، مما يخلق مخاطر أمان.",
    case_studies_en: "Barcelona's 2018 sidewalk audit found 40% inaccessible",
    case_studies_ar: "تدقيق برشلونة للرصف عام 2018 وجد أن 40% من الرصف غير قابل للوصول",
    category: "Infrastructure",
    subData: [
      { attr_en: "Clear Width", attr_ar: "العرض الصافي", std_en: "NYC inventory data (min 1.5m).", std_ar: "بيانات مخزون نيويورك (أدنى 1.5م).", ch_en: "Narrowed by cafes/poles not mapped.", ch_ar: "تضيق بسبب المقاهي والأعمدة غير المرصودة." },
      { attr_en: "Continuity", attr_ar: "الاستمرارية", std_en: "Network topology connectivity.", std_ar: "اتصال طوبولوجيا الشبكة.", ch_en: "Gaps often exist at driveways.", ch_ar: "توجد فجوات غالباً عند مداخل السيارات." }
    ]
  },
  // 2. Sidewalk surface
  {
    id: 2,
    domain_en: "Sidewalk surface condition",
    domain_ar: "حالة سطح الرصيف",
    meaning_en: "Is it cracked, broken, uneven, dangerous?",
    meaning_ar: "هل هو متصدع، مكسور، غير مستوٍ، أو خطير؟",
    type: "Categorical",
    owner_en: "Municipality / Public Works",
    owner_ar: "البلدية / الأشغال العامة",
    update: "Low",
    risk_en: "No numeric precision, subjective",
    risk_ar: "لا دقة رقمية، تقييم شخصي",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "World Bank's pavement condition index; MIT's sidewalk quality mapping",
    examples_ar: "مؤشر حالة الرصف في البنك الدولي؛ رسم خرائط جودة الرصف في MIT",
    explanation_en: "Surface condition affects safety and comfort. Cracks, uneven surfaces, and trip hazards can cause falls.",
    explanation_ar: "حالة السطح تؤثر على السلامة والراحة. التشققات والأسطح غير المستوية والمخاطر التعثر يمكن أن تسبب السقوط.",
    case_studies_en: "Singapore sensors detected 25% of sidewalks needing repair",
    case_studies_ar: "حساسات الرصف الذكية في سنغافورة اكتشفت 25% من الرصف يحتاج إصلاح",
    category: "Infrastructure",
    subData: [
      { attr_en: "Pavement Quality", attr_ar: "جودة الرصف", std_en: "World Bank audit methods.", std_ar: "طرق تدقيق البنك الدولي.", ch_en: "Visual inspections vary by inspector.", ch_ar: "التفتيش البصري يختلف حسب المفتش." },
      { attr_en: "Trip Hazards", attr_ar: "مخاطر التعثر", std_en: ">6mm vertical fault.", std_ar: ">6 مم خلل عمودي.", ch_en: "Tree roots lift tiles unpredictably.", ch_ar: "جذور الأشجار ترفع البلاط بشكل غير متوقع." }
    ]
  },
  // 3. Curb ramps
  {
    id: 3,
    domain_en: "Curb ramps",
    domain_ar: "منحدرات الأرصفة",
    meaning_en: "Can a wheelchair move from sidewalk to crossing?",
    meaning_ar: "هل يمكن للكرسي المتحرك الانتقال من الرصيف للشارع؟",
    type: "Point",
    owner_en: "Roads / DOT",
    owner_ar: "الطرق / وزارة النقل",
    update: "Medium",
    risk_en: "Often missing or blocked",
    risk_ar: "غالباً مفقودة أو مسدودة",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "NYC curb ramp inventory; London's tactile paving standards",
    examples_ar: "مخزون منحدرات الأرصفة في نيويورك؛ معايير الرصف اللمسي في لندن",
    explanation_en: "Curb ramps enable wheelchair users to transition between sidewalks and streets. Missing ramps or blocked landings prevent independent mobility.",
    explanation_ar: "منحدرات الأرصفة تمكن مستخدمي الكراسي المتحركة من الانتقال بين الرصف والشوارع. المنحدرات المفقودة أو المنصات المسدودة تمنع الحركة المستقلة.",
    case_studies_en: "Seattle's curb ramp program installed 15,000 ramps",
    case_studies_ar: "برنامج منحدرات الأرصفة في سياتل ركب 15,000 منحدر",
    category: "Infrastructure",
    subData: [
      { attr_en: "Slope Gradient", attr_ar: "درجة الميل", std_en: "NYC Curb Ramp Program (1:12).", std_ar: "برنامج منحدرات نيويورك (1:12).", ch_en: "As-built differs from design.", ch_ar: "الواقع يختلف عن التصميم." },
      { attr_en: "Landing Area", attr_ar: "منطقة الهبوط", std_en: "Top/bottom maneuvering space.", std_ar: "مساحة المناورة العلوية/السفلية.", ch_en: "Blocked by parked cars/drainage.", ch_ar: "مسدودة بالسيارات أو التصريف." }
    ]
  },
  // 4. Street crossing
  {
    id: 4,
    domain_en: "Street crossing length & time",
    domain_ar: "طول ووقت عبور الشارع",
    meaning_en: "Can a slow walker cross before signal changes?",
    meaning_ar: "هل يمكن للمشي البطيء العبور قبل تغير الإشارة؟",
    type: "Numeric",
    owner_en: "Traffic Authority",
    owner_ar: "هيئة المرور",
    update: "High",
    risk_en: "Designed for average adults",
    risk_ar: "مصممة للبالغين متوسطي السرعة",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "high",
    examples_en: "London pedestrian crossing times; ADA crossing width standards",
    examples_ar: "أوقات عبور المشاة في لندن؛ معايير عرض العبور في ADA",
    explanation_en: "Crossing times must accommodate slower pedestrians including elderly, children, and people with mobility impairments.",
    explanation_ar: "يجب أن تتناسب أوقات العبور مع المشاة الأبطأ بما في ذلك كبار السن والأطفال وذوي الإعاقات الحركية.",
    case_studies_en: "Boston increased crossing times by 20%",
    case_studies_ar: "بوسطن زادت أوقات العبور بنسبة 20%",
    category: "Traffic",
    subData: [
      { attr_en: "Green Time", attr_ar: "وقت الإشارة الخضراء", std_en: "London pedestrian data (1.2m/s).", std_ar: "بيانات مشاة لندن (1.2م/ث).", ch_en: "Dynamic signals hard to query.", ch_ar: "الإشارات الديناميكية صعبة الاستعلام." },
      { attr_en: "Crossing Distance", attr_ar: "مسافة العبور", std_en: "Kerb-to-kerb measurement.", std_ar: "القياس من الرصيف للرصيف.", ch_en: "Diagonal crossings complicate data.", ch_ar: "المعابر القطرية تعقد البيانات." }
    ]
  },
  // 5. Audible signals
  {
    id: 5,
    domain_en: "Audible / visual signals",
    domain_ar: "الإشارات الصوتية / المرئية",
    meaning_en: "Can blind or deaf users cross safely?",
    meaning_ar: "هل يمكن للمكفوفين أو الصم العبور بأمان؟",
    type: "Boolean",
    owner_en: "Traffic Authority",
    owner_ar: "هيئة المرور",
    update: "Medium",
    risk_en: "Rarely audited",
    risk_ar: "نادراً ما يتم تدقيقها",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "UK's audible pedestrian signals; Japan's tactile traffic lights",
    examples_ar: "إشارات المشاة الصوتية في المملكة المتحدة؛ أضواء المرور اللمسية في اليابان",
    explanation_en: "Visual and hearing impaired pedestrians rely on audible signals and tactile indicators. Many crossings lack these features or have malfunctioning equipment.",
    explanation_ar: "يعتمد المشاة ذوي الإعاقات البصرية والسمعية على الإشارات الصوتية والمؤشرات اللمسية.",
    case_studies_en: "Vancouver installed APS at 200 crossings",
    case_studies_ar: "فانكوفر ركبت APS في 200 تقاطع",
    category: "Traffic",
    subData: [
      { attr_en: "APS Installation", attr_ar: "تركيب APS", std_en: "London inclusive signal standards.", std_ar: "معايير لندن للإشارات الشاملة.", ch_en: "Often installed but inactive.", ch_ar: "غالباً مركبة لكن غير مفعلة." },
      { attr_en: "Tactile Spinners", attr_ar: "المغازل اللمسية", std_en: "Vibration under button.", std_ar: "اهتزاز تحت الزر.", ch_en: "Mechanical failure frequent.", ch_ar: "الأعطال الميكانيكية متكررة." }
    ]
  },
  // 6. Road surface near curb (NEW)
  {
    id: 6,
    domain_en: "Road surface near curb",
    domain_ar: "سطح الطريق قرب الرصيف",
    meaning_en: "Is the road edge usable if sidewalk fails?",
    meaning_ar: "هل حافة الطريق صالحة للاستخدام إذا فشل الرصيف؟",
    type: "Visual / Proxy",
    owner_en: "Road Authority",
    owner_ar: "هيئة الطرق",
    update: "Medium",
    risk_en: "Not designed for pedestrians",
    risk_ar: "غير مصممة للمشاة",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "MIT's shared space studies; PCI pavement condition surveys",
    examples_ar: "دراسات المساحات المشتركة في MIT؛ مسوحات حالة الرصف PCI",
    explanation_en: "When sidewalks fail, pedestrians may need to use the road edge. Poor road surface conditions, puddles, and debris can make this dangerous or impossible.",
    explanation_ar: "عندما يفشل الرصف، قد يحتاج المشاة إلى استخدام حافة الطريق.",
    case_studies_en: "Portland's curb extension program improved pedestrian safety",
    case_studies_ar: "برنامج تمديد الأرصفة في بورتلاند حسّن سلامة المشاة",
    category: "Infrastructure",
    subData: [
      { attr_en: "Gutter Condition", attr_ar: "حالة المجرى", std_en: "MIT SCL academic reuse studies.", std_ar: "دراسات إعادة الاستخدام (MIT SCL).", ch_en: "Debris accumulates here.", ch_ar: "تتراكم الأنقاض هنا." },
      { attr_en: "Edge Puddling", attr_ar: "تجمع المياه بالحواف", std_en: "PCI survey vehicle images.", std_ar: "صور مركبات مسح PCI.", ch_en: "Only visible after rain.", ch_ar: "يظهر فقط بعد المطر." }
    ]
  },
  // 7. Elevators
  {
    id: 7,
    domain_en: "Elevators (Stations & Buildings)",
    domain_ar: "المصاعد (المحطات والمباني)",
    meaning_en: "Can someone change levels independently?",
    meaning_ar: "هل يمكن تغيير الطوابق بشكل مستقل؟",
    type: "Point + Status",
    owner_en: "Transport / Building Owners",
    owner_ar: "النقل / أصحاب المباني",
    update: "High",
    risk_en: "Private ownership coverage low",
    risk_ar: "تغطية الملكية الخاصة منخفضة",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "high",
    examples_en: "Tokyo's barrier-free station elevators; NYC subway accessibility maps",
    examples_ar: "مصاعد محطات طوكيو الخالية من الحواجز؛ خرائط وصول مترو نيويورك",
    explanation_en: "Elevators in transit stations and buildings enable vertical movement for wheelchair users and those with mobility impairments.",
    explanation_ar: "تمكن المصاعد في محطات النقل والمباني من الحركة العمودية لمستخدمي الكراسي المتحركة.",
    case_studies_en: "London Underground's elevator maintenance program achieved 98% uptime",
    case_studies_ar: "برنامج صيانة مصاعد مترو لندن حقق 98% وقت تشغيل",
    category: "Vertical",
    subData: [
      { attr_en: "Live Status", attr_ar: "الحالة الحية", std_en: "Tokyo barrier-free stations.", std_ar: "محطات طوكيو الخالية من الحواجز.", ch_en: "APIs often siloed/private.", ch_ar: "الواجهات البرمجية معزولة/خاصة." },
      { attr_en: "Dimensions", attr_ar: "الأبعاد", std_en: "Turning circle requirements.", std_ar: "متطلبات دائرة الدوران.", ch_en: "Old stock often too small.", ch_ar: "المخزون القديم غالباً صغير." }
    ]
  },
  // 8. Building entrances (NEW)
  {
    id: 8,
    domain_en: "Building entrances",
    domain_ar: "مداخل المباني",
    meaning_en: "Is there a step? Is the door usable?",
    meaning_ar: "هل توجد درجة؟ هل الباب قابل للاستخدام؟",
    type: "Boolean",
    owner_en: "Municipality / Licensing",
    owner_ar: "البلدية / التراخيص",
    update: "Low",
    risk_en: "No standard format",
    risk_ar: "لا يوجد تنسيق موحد",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "Barcelona's public building accessibility audits; EU accessibility directives",
    examples_ar: "تدقيقات وصول المباني العامة في برشلونة؛ توجيهات الاتحاد الأوروبي للوصولية",
    explanation_en: "Building entrances with steps or narrow doors prevent access for wheelchair users and people with mobility aids.",
    explanation_ar: "مداخل المباني ذات الدرجات أو الأبواب الضيقة تمنع الوصول لمستخدمي الكراسي المتحركة.",
    case_studies_en: "Madrid's retrofit program added ramps to 500 buildings",
    case_studies_ar: "برنامج تجديد المباني في مدريد أضاف منحدرات إلى 500 مبنى",
    category: "Buildings",
    subData: [
      { attr_en: "Step Count", attr_ar: "عدد الدرجات", std_en: "Barcelona public audits.", std_ar: "تدقيقات برشلونة العامة.", ch_en: "Often omitted in generic maps.", ch_ar: "غالباً محذوفة في الخرائط العامة." },
      { attr_en: "Ramp Availability", attr_ar: "توفر المنحدر", std_en: "Building code accessibility.", std_ar: "كود البناء لسهولة الوصول.", ch_en: "Portable ramps not recorded.", ch_ar: "المنحدرات المتنقلة غير مسجلة." }
    ]
  },
  // 9. Door type & width (NEW)
  {
    id: 9,
    domain_en: "Door type & width",
    domain_ar: "نوع وعرض الباب",
    meaning_en: "Can a wheelchair pass?",
    meaning_ar: "هل يمكن للكرسي المتحرك المرور؟",
    type: "Numeric / Boolean",
    owner_en: "Building Owners",
    owner_ar: "أصحاب المباني",
    update: "Very Low",
    risk_en: "Almost never digitized",
    risk_ar: "نادراً جداً ما تكون رقمية",
    implementation_phase: "phase1",
    data_availability: "private",
    data_confidence: "low",
    examples_en: "UCL's universal design door studies; ADA door clearance requirements",
    examples_ar: "دراسات أبواب التصميم الشامل في UCL؛ متطلبات مساحة الأبواب في ADA",
    explanation_en: "Door width and type determine whether wheelchair users can enter buildings independently.",
    explanation_ar: "يحدد عرض الباب ونوعه ما إذا كان بإمكان مستخدمي الكراسي المتحركة دخول المباني بشكل مستقل.",
    case_studies_en: "Stockholm's door automation program equipped 2000 buildings",
    case_studies_ar: "برنامج أتمتة الأبواب في ستوكهولم جهز 2000 مبنى",
    category: "Buildings",
    subData: [
      { attr_en: "Clear Opening", attr_ar: "الفتحة الصافية", std_en: "UCL Academic UD studies.", std_ar: "دراسات UCL للتصميم الشامل.", ch_en: "Requires manual tape measure.", ch_ar: "يتطلب قياساً يدوياً بالشريط." },
      { attr_en: "Auto-Opener", attr_ar: "الفتح الآلي", std_en: "ADA/ISO standards.", std_ar: "معايير ADA/ISO.", ch_en: "Sensor malfunction common.", ch_ar: "أعطال الحساسات شائعة." }
    ]
  },
  // 10. Lighting presence
  {
    id: 10,
    domain_en: "Lighting presence",
    domain_ar: "وجود الإضاءة",
    meaning_en: "Can users see safely at night?",
    meaning_ar: "هل يمكن للمستخدمين الرؤية بأمان ليلاً؟",
    type: "Point",
    owner_en: "Municipality / Utilities",
    owner_ar: "البلدية / المرافق",
    update: "Medium",
    risk_en: "Brightness not measured",
    risk_ar: "السطوع لا يقاس",
    implementation_phase: "phase2",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "London's street lighting inventory; Barcelona's night safety mapping",
    examples_ar: "مخزون إضاءة الشوارع في لندن؛ رسم خرائط أمان الليل في برشلونة",
    explanation_en: "Adequate lighting is essential for pedestrian safety at night, especially for people with visual impairments.",
    explanation_ar: "الإضاءة الكافية أساسية لسلامة المشاة ليلاً، خاصة للأشخاص ذوي الإعاقات البصرية.",
    case_studies_en: "Amsterdam's LED upgrade improved safety by 25%",
    case_studies_ar: "ترقية إضاءة LED في أمستردام حسّنت السلامة بنسبة 25%",
    category: "Environment",
    subData: [
      { attr_en: "Pole Location", attr_ar: "موقع العمود", std_en: "London lighting registries.", std_ar: "سجلات إضاءة لندن.", ch_en: "GPS drift on asset maps.", ch_ar: "انحراف GPS في خرائط الأصول." },
      { attr_en: "Fixture Type", attr_ar: "نوع المصباح", std_en: "LED vs Sodium.", std_ar: "LED مقابل الصوديوم.", ch_en: "Color rendering (CRI) ignored.", ch_ar: "تجاهل مؤشر تجسيد اللون (CRI)." }
    ]
  },
  // 11. Night visibility (NEW)
  {
    id: 11,
    domain_en: "Night visibility",
    domain_ar: "الرؤية الليلية",
    meaning_en: "Is lighting sufficient or blinding?",
    meaning_ar: "هل الإضاءة كافية أم مبهرة للبصر؟",
    type: "Inferred",
    owner_en: "Municipality / Universities",
    owner_ar: "البلدية / الجامعات",
    update: "Low",
    risk_en: "No lux sensors",
    risk_ar: "لا توجد حساسات ضوء (Lux)",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "Barcelona's night visibility studies; UCL's pedestrian lighting research",
    examples_ar: "دراسات الرؤية الليلية في برشلونة؛ أبحاث إضاءة المشاة في UCL",
    explanation_en: "Night visibility includes adequate lighting without glare. Poor lighting or excessive glare can make navigation difficult or dangerous.",
    explanation_ar: "تشمل الرؤية الليلية الإضاءة الكافية بدون وهج. الإضاءة السيئة أو الوهج الزائد يمكن أن يجعل التنقل صعباً أو خطيراً.",
    case_studies_en: "Copenhagen's glare reduction program improved navigation for visually impaired",
    case_studies_ar: "برنامج تقليل الوهج في كوبنهاغن حسّن التنقل لضعاف البصر",
    category: "Environment",
    subData: [
      { attr_en: "Shadow Pools", attr_ar: "بقع الظل", std_en: "Barcelona night safety studies.", std_ar: "دراسات أمان برشلونة الليلية.", ch_en: "Tree leaves block light in summer.", ch_ar: "أوراق الأشجار تحجب الضوء صيفاً." },
      { attr_en: "Glare", attr_ar: "الوهج", std_en: "Uniformity ratios.", std_ar: "نسب التجانس.", ch_en: "Hard to model without LIDAR.", ch_ar: "صعب النمذجة بدون LIDAR." }
    ]
  },
  // 12. Shade availability
  {
    id: 12,
    domain_en: "Shade availability",
    domain_ar: "توفر الظل",
    meaning_en: "Can people walk in heat?",
    meaning_ar: "هل يمكن المشي في الحرارة؟",
    type: "Derived",
    owner_en: "Municipality / Remote Sensing",
    owner_ar: "البلدية / الاستشعار عن بعد",
    update: "Medium",
    risk_en: "Seasonal variation",
    risk_ar: "التغير الموسمي",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "UCL's heat walkability research; Phoenix's shade mapping project",
    examples_ar: "أبحاث المشي الحراري في UCL؛ مشروع رسم الظل في فينيكس",
    explanation_en: "Shade from trees, buildings, and structures protects pedestrians from heat and sun exposure.",
    explanation_ar: "يحمي الظل من الأشجار والمباني والهياكل المشاة من الحرارة وتعرض الشمس.",
    case_studies_en: "Los Angeles planted 400,000 trees creating shade coverage",
    case_studies_ar: "لوس أنجلوس زرعت 400,000 شجرة، مما خلق تغطية ظل واسعة",
    category: "Environment",
    subData: [
      { attr_en: "Canopy Coverage", attr_ar: "تغطية المظلة", std_en: "UCL heat walkability research.", std_ar: "أبحاث UCL للمشي الحراري.", ch_en: "Drones/Satellite required.", ch_ar: "يتطلب طائرات مسيرة/أقمار صناعية." },
      { attr_en: "Building Shadows", attr_ar: "ظلال المباني", std_en: "Time-of-day simulation.", std_ar: "محاكاة وقت اليوم.", ch_en: "Requires 3D city models.", ch_ar: "يتطلب نماذج مدن ثلاثية الأبعاد." }
    ]
  },
  // 13. Surface heat (NEW)
  {
    id: 13,
    domain_en: "Surface heat",
    domain_ar: "حرارة السطح",
    meaning_en: "Does the ground burn or reflect heat?",
    meaning_ar: "هل الأرض تحرق أو تعكس الحرارة؟",
    type: "Raster",
    owner_en: "Environmental Authority",
    owner_ar: "هيئة البيئة",
    update: "Medium",
    risk_en: "Resolution limits",
    risk_ar: "حدود الدقة",
    implementation_phase: "phase3",
    data_availability: "public",
    data_confidence: "low",
    examples_en: "MIT's urban heat island studies; Phoenix's mapping",
    examples_ar: "دراسات جزيرة الحرارة الحضرية في MIT؛ رسم درجات حرارة السطح في فينيكس",
    explanation_en: "Hot surfaces from dark pavement can cause burns and discomfort.",
    explanation_ar: "يمكن أن تسبب الأسطح الساخنة حروق وعدم راحة.",
    case_studies_en: "Barcelona's cool pavement pilot reduced surface temperatures",
    case_studies_ar: "تجربة الرصف البارد في برشلونة قللت درجات حرارة السطح",
    category: "Environment",
    subData: [
      { attr_en: "LST (Land Surface Temp)", attr_ar: "حرارة سطح الأرض", std_en: "MIT Senseable City Lab.", std_ar: "مختبر MIT للمدن الحساسة.", ch_en: "Satellite resolution too coarse.", ch_ar: "دقة القمر الصناعي منخفضة جداً." },
      { attr_en: "Albedo", attr_ar: "الانعكاس (Albedo)", std_en: "Material properties.", std_ar: "خصائص المواد.", ch_en: "Dark asphalt vs white concrete.", ch_ar: "الإسفلت الداكن مقابل الخرسانة." }
    ]
  },
  // 14. Noise levels (NEW)
  {
    id: 14,
    domain_en: "Noise levels",
    domain_ar: "مستويات الضوضاء",
    meaning_en: "Does noise cause stress / confusion?",
    meaning_ar: "هل تسبب الضوضاء توتراً أو ارتباكاً؟",
    type: "Raster",
    owner_en: "Environmental Authority",
    owner_ar: "هيئة البيئة",
    update: "Low",
    risk_en: "Sparse sensors",
    risk_ar: "حساسات نادرة",
    implementation_phase: "phase3",
    data_availability: "public",
    data_confidence: "low",
    examples_en: "WHO noise guidelines; EU noise mapping",
    examples_ar: "إرشادات منظمة الصحة العالمية للضوضاء؛ رسم خرائط الضوضاء في الاتحاد الأوروبي",
    explanation_en: "Excessive noise can cause stress, hearing damage, and communication difficulties.",
    explanation_ar: "يمكن أن تسبب الضوضاء الزائدة توتراً وتلف السمع.",
    case_studies_en: "Copenhagen's noise barriers reduced traffic noise",
    case_studies_ar: "برنامج حواجز الضوضاء في كوبنهاغن قلل ضوضاء المرور",
    category: "Environment",
    subData: [
      { attr_en: "Decibel (dBA)", attr_ar: "ديسيبل (dBA)", std_en: "Barcelona urban noise maps.", std_ar: "خرائط ضوضاء برشلونة.", ch_en: "Averages hide peak events.", ch_ar: "المتوسطات تخفي الأحداث الصاخبة." },
      { attr_en: "Reverberation", attr_ar: "الصدى", std_en: "Urban canyon effect.", std_ar: "تأثير الوادي الحضري.", ch_en: "Disturbs blind navigation cues.", ch_ar: "يشوش إشارات التوجيه للمكفوفين." }
    ]
  },
  // 15. Construction impact
  {
    id: 15,
    domain_en: "Construction impact",
    domain_ar: "تأثير الإنشاءات",
    meaning_en: "Is access blocked today?",
    meaning_ar: "هل الطريق مغلق اليوم؟",
    type: "Temporal Polygons",
    owner_en: "Permitting Authority",
    owner_ar: "سلطة التصاريح",
    update: "High",
    risk_en: "Contractors under-report",
    risk_ar: "المقاولون لا يبلغون بدقة",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "NYC construction permit tracking; London's street works notices",
    examples_ar: "تتبع تصاريح الإنشاء في نيويورك؛ إشعارات أعمال الشوارع في لندن",
    explanation_en: "Construction sites can block sidewalks and create hazards.",
    explanation_ar: "يمكن أن تغلق مواقع الإنشاء الرصف وتخلق مخاطر.",
    case_studies_en: "Singapore's coordination center reduced closures by 40%",
    case_studies_ar: "مركز تنسيق الإنشاءات في سنغافورة قلل الإغلاقات بنسبة 40%",
    category: "Dynamic",
    subData: [
      { attr_en: "Closure Dates", attr_ar: "تاريخ الإغلاق", std_en: "London & NYC notices.", std_ar: "إشعارات لندن ونيويورك.", ch_en: "Often persist after expiry.", ch_ar: "تستمر غالباً بعد الانتهاء." },
      { attr_en: "Permit Zone", attr_ar: "منطقة التصريح", std_en: "GIS boundary.", std_ar: "حدود GIS.", ch_en: "Spills over boundary frequently.", ch_ar: "تتجاوز الحدود بشكل متكرر." }
    ]
  },
  // 16. Temporary detours (NEW)
  {
    id: 16,
    domain_en: "Temporary detours",
    domain_ar: "التحويلات المؤقتة",
    meaning_en: "Is there a safe alternative route?",
    meaning_ar: "هل يوجد مسار بديل آمن؟",
    type: "Vector",
    owner_en: "Contractors / Inspectors",
    owner_ar: "المقاولون / المفتشون",
    update: "Very Low",
    risk_en: "Almost never accessible",
    risk_ar: "نادراً جداً ما تكون ميسرة",
    implementation_phase: "phase2",
    data_availability: "partial",
    data_confidence: "low",
    examples_en: "London's diversion route planning; NYC sidewalk shed regulations",
    examples_ar: "تخطيط مسارات التحويل في لندن؛ لوائح مظلات الرصف في نيويورك",
    explanation_en: "When sidewalks are blocked, detour routes must be accessible.",
    explanation_ar: "عندما يتم إغلاق الرصف، يجب أن تكون مسارات التحويل ميسرة.",
    case_studies_en: "Vancouver's accessible detour program equipped 50 sites",
    case_studies_ar: "برنامج التحويلات الميسرة في فانكوفر جهز 50 موقع إنشاء",
    category: "Dynamic",
    subData: [
      { attr_en: "Path Width", attr_ar: "عرض المسار", std_en: "Manual declarations.", std_ar: "إقرارات يدوية.", ch_en: "Usually pushes walkers to road.", ch_ar: "عادة تدفع المشاة للطريق." },
      { attr_en: "Ramps", attr_ar: "المنحدرات", std_en: "Temporary rubber/wood ramps.", std_ar: "منحدرات مطاطية/خشبية مؤقتة.", ch_en: "Steep and unstable.", ch_ar: "شديدة الانحدار وغير مستقرة." }
    ]
  },
  // 17. Public transport boarding (NEW)
  {
    id: 17,
    domain_en: "Public transport boarding",
    domain_ar: "صعود النقل العام",
    meaning_en: "Can someone board independently?",
    meaning_ar: "هل يمكن الصعود بشكل مستقل؟",
    type: "Event-based",
    owner_en: "Transport Authority",
    owner_ar: "هيئة النقل",
    update: "Medium",
    risk_en: "Data not labeled 'accessibility'",
    risk_ar: "البيانات غير مصنفة كـ 'وصول'",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "high",
    examples_en: "London's accessible bus stop inventory; Tokyo mapping",
    examples_ar: "مخزون مواقف الباصات الميسرة في لندن؛ رسم النقل في طوكيو",
    explanation_en: "Accessible boarding requires proper vehicle-to-platform alignment.",
    explanation_ar: "يتطلب الصعود الميسر محاذاة مناسبة بين المركبة والمنصة.",
    case_studies_en: "Seattle's bus ramp program achieved 95% accessible boarding",
    case_studies_ar: "برنامج منحدرات الباصات في سياتل حقق 95% صعود ميسر",
    category: "Transport",
    subData: [
      { attr_en: "Gap Width", attr_ar: "عرض الفجوة", std_en: "London bus accessibility.", std_ar: "سهولة وصول باصات لندن.", ch_en: "Depends on driver skill.", ch_ar: "تعتمد على مهارة السائق." },
      { attr_en: "Ramp Deploy", attr_ar: "نشر المنحدر", std_en: "Dwell time logs.", std_ar: "سجلات وقت التوقف.", ch_en: "Mechanical failure common.", ch_ar: "عطل ميكانيكي شائع." }
    ]
  },
  // 18. Toilets (accessible) (NEW)
  {
    id: 18,
    domain_en: "Toilets (accessible)",
    domain_ar: "دورات المياه الميسرة",
    meaning_en: "Can users complete long trips?",
    meaning_ar: "هل يمكن للمستخدمين إكمال الرحلات الطويلة؟",
    type: "Point",
    owner_en: "Municipality / Private",
    owner_ar: "البلدية / القطاع الخاص",
    update: "Low",
    risk_en: "Private data locked",
    risk_ar: "بيانات خاصة مغلقة",
    implementation_phase: "phase1",
    data_availability: "partial",
    data_confidence: "medium",
    examples_en: "OpenStreetMap toilet accessibility tags; EU standards",
    examples_ar: "علامات وصول دورات المياه في OSM؛ معايير الاتحاد الأوروبي",
    explanation_en: "Accessible toilets are essential for long trips and medical needs.",
    explanation_ar: "دورات المياه الميسرة أساسية للرحلات الطويلة والاحتياجات الطبية.",
    case_studies_en: "UK's Changing Places program installed 200 accessible toilets, enabling independent travel for 10,000+ people",
    case_studies_ar: "برنامج Changing Places في المملكة المتحدة ركب 200 دورة مياه ميسرة، مما مكّن السفر المستقل لأكثر من 10,000 شخص",
    category: "Buildings",
    subData: [
      { attr_en: "Door Width", attr_ar: "عرض الباب", std_en: "Tokyo & OSM data.", std_ar: "بيانات طوكيو وOSM.", ch_en: "Often used as storage.", ch_ar: "غالباً تستخدم كمخزن." },
      { attr_en: "Transfer Side", attr_ar: "جانب الانتقال", std_en: "Left/Right transfer space.", std_ar: "مساحة الانتقال يمين/يسار.", ch_en: "Crucial detail rarely mapped.", ch_ar: "تفصيل حيوي نادراً ما يرسم." }
    ]
  },
  // 19. Wayfinding clarity (NEW)
  {
    id: 19,
    domain_en: "Wayfinding clarity",
    domain_ar: "وضوح التوجيه (Wayfinding)",
    meaning_en: "Can users understand where to go?",
    meaning_ar: "هل يفهم المستخدمون أين يذهبون؟",
    type: "Derived",
    owner_en: "Universities / City labs",
    owner_ar: "الجامعات / مختبرات المدن",
    update: "Very Low",
    risk_en: "Hard to quantify",
    risk_ar: "صعب القياس كمياً",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "UCL's pedestrian wayfinding research; Barcelona's cognitive accessibility mapping",
    examples_ar: "أبحاث التوجيه المشاة في UCL؛ رسم الوصولية الإدراكية في برشلونة",
    explanation_en: "Clear wayfinding helps all users navigate, especially those with cognitive impairments.",
    explanation_ar: "يساعد التوجيه الواضح جميع المستخدمين في التنقل، خاصة أولئك ذوي الإعاقات الإدراكية.",
    case_studies_en: "London's Legible London program reduced wayfinding errors by 70%",
    case_studies_ar: "برنامج Legible London في لندن قلل أخطاء التوجيه بنسبة 70%",
    category: "Cognitive",
    subData: [
      { attr_en: "Decision Points", attr_ar: "نقاط القرار", std_en: "UCL wayfinding studies.", std_ar: "دراسات التوجيه UCL.", ch_en: "Cognitive load calculation complex.", ch_ar: "حساب العبء الذهني معقد." },
      { attr_en: "Signage Contrast", attr_ar: "تباين اللافتات", std_en: "Visual accessibility.", std_ar: "الوصول البصري.", ch_en: "Fades over time.", ch_ar: "يبهت مع مرور الوقت." }
    ]
  },
  // 20. Slope / elevation (NEW)
  {
    id: 20,
    domain_en: "Slope / elevation",
    domain_ar: "الميل / الارتفاع",
    meaning_en: "Is movement physically possible?",
    meaning_ar: "هل الحركة ممكنة جسدياً؟",
    type: "Numeric",
    owner_en: "Survey / GIS",
    owner_ar: "المساحة / GIS",
    update: "High",
    risk_en: "Often ignored in routing",
    risk_ar: "غالباً تتجاهل في التوجيه",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "high",
    examples_en: "University of Washington's AccessMap; EU slope standards",
    examples_ar: "خريطة الوصول جامعة واشنطن؛ معايير الوصولية للميل في الاتحاد الأوروبي",
    explanation_en: "Steep slopes and elevation changes can make walking impossible for wheelchair users.",
    explanation_ar: "يمكن أن تجعل المنحدرات الحادة وتغييرات الارتفاع المشي مستحيلاً لمستخدمي الكراسي المتحركة.",
    case_studies_en: "Seattle's slope inventory identified inaccessible sidewalks",
    case_studies_ar: "مخزون الميل في سياتل حدد أرصفة غير ميسرة",
    category: "Infrastructure",
    subData: [
      { attr_en: "Gradient %", attr_ar: "نسبة الانحدار", std_en: "University of Washington AccessMap.", std_ar: "خريطة الوصول جامعة واشنطن.", ch_en: "DEMs miss micro-terrain.", ch_ar: "نماذج الارتفاع تفوت التضاريس الدقيقة." },
      { attr_en: "Cross-fall", attr_ar: "الميل الجانبي", std_en: "Max 2%.", std_ar: "الحد الأقصى 2%.", ch_en: "Requires high-res LiDAR.", ch_ar: "يتطلب LiDAR عالي الدقة." }
    ]
  },
  // 21. Citizen failure reports
  {
    id: 21,
    domain_en: "Citizen failure reports",
    domain_ar: "بلاغات المواطنين",
    meaning_en: "Did it actually work today?",
    meaning_ar: "هل المرافق تعمل فعلياً اليوم؟",
    type: "Event",
    owner_en: "Citizens / NGOs",
    owner_ar: "المواطنون / الجمعيات",
    update: "High",
    risk_en: "Bias & fatigue",
    risk_ar: "التحيز والإرهاق",
    implementation_phase: "phase1",
    data_availability: "public",
    data_confidence: "high",
    examples_en: "AXS Map citizen reporting platform; NYC 311 accessibility complaints",
    examples_ar: "منصة إبلاغ المواطنين خريطة AXS؛ شكاوى الوصولية في بلاغات نيويورك",
    explanation_en: "Official data may be outdated or inaccurate. Citizen reports provide real-time validation of accessibility conditions.",
    explanation_ar: "قد تكون البيانات الرسمية قديمة أو غير دقيقة. توفر بلاغات المواطنين تحققاً في الوقت الفعلي.",
    case_studies_en: "AXS Map collected 50,000+ accessibility reports",
    case_studies_ar: "جمعت خريطة AXS أكثر من 50,000 بلاغ وصولية",
    category: "Dynamic",
    subData: [
      { attr_en: "Validation", attr_ar: "التحقق", std_en: "AXS Map, NYC 311.", std_ar: "خريطة AXS، بلاغات نيويورك.", ch_en: "Subjective reporting.", ch_ar: "إبلاغ شخصي/ذاتي." },
      { attr_en: "Decay Time", attr_ar: "وقت التلاشي", std_en: "Report relevance duration.", std_ar: "مدة صلاحية البلاغ.", ch_en: "Unknown fix times.", ch_ar: "أوقات الإصلاح غير معروفة." }
    ]
  },
  // 22. Open volunteered data (NEW)
  {
    id: 22,
    domain_en: "Open volunteered data",
    domain_ar: "البيانات التطوعية المفتوحة",
    meaning_en: "Missing elements not in city DBs",
    meaning_ar: "العناصر المفقودة من قواعد بيانات المدينة",
    type: "Mixed",
    owner_en: "OpenStreetMap",
    owner_ar: "خريطة الشارع المفتوحة",
    update: "Mixed",
    risk_en: "Inconsistent quality",
    risk_ar: "جودة غير متسقة",
    implementation_phase: "phase2",
    data_availability: "public",
    data_confidence: "medium",
    examples_en: "OpenStreetMap wheelchair routing; Wheelmap.org",
    examples_ar: "توجيه الكراسي المتحركة في OSM؛ Wheelmap.org",
    explanation_en: "Open volunteered geographic information provides accessibility data for areas not covered by official sources.",
    explanation_ar: "توفر المعلومات الجغرافية التطوعية المفتوحة بيانات الوصولية للمناطق غير المغطاة بالمصادر الرسمية.",
    case_studies_en: "Wheelmap has mapped over 1 million accessibility features worldwide",
    case_studies_ar: "رسم Wheelmap أكثر من مليون ميزة وصولية حول العالم",
    category: "Crowdsource",
    subData: [
      { attr_en: "Tag Completeness", attr_ar: "اكتمال الوسوم", std_en: "OSM Wheelchair tags.", std_ar: "وسوم الكراسي في OSM.", ch_en: "Urban vs Rural disparity.", ch_ar: "تفاوت بين الحضر والريف." },
      { attr_en: "Verification", attr_ar: "التوثيق", std_en: "Crowd review.", std_ar: "مراجعة الجمهور.", ch_en: "Vandalism or amateur errors.", ch_ar: "التخريب أو أخطاء الهواة." }
    ]
  }
];

// --- COMPONENTS & GUIDE LOGIC ---

const StatusBadge = ({ status, lang, dict }) => {
  let colorClass = "bg-gray-100 text-gray-800";
  let label = dict.status_low;

  const s = status.toLowerCase();

  if (s.includes("high")) {
    colorClass = "bg-emerald-100 text-emerald-800 border border-emerald-200";
    label = dict.status_high;
  } else if (s.includes("medium") || s.includes("mixed")) {
    colorClass = "bg-amber-100 text-amber-800 border border-amber-200";
    label = dict.status_medium;
  } else if (s.includes("very low")) {
    colorClass = "bg-rose-100 text-rose-800 border border-rose-200";
    label = dict.status_very_low;
  } else {
    colorClass = "bg-red-50 text-red-800 border border-red-200";
    label = dict.status_low;
  }

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorClass} whitespace-nowrap`}>
      {label}
    </span>
  );
};

export default function GuideApp() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('data');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [flow, setFlow] = useState(null);

  const dict = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const toggleRow = (id) => {
    if (expandedRowId === id) setExpandedRowId(null);
    else setExpandedRowId(id);
  };

  const applyFlow = (f) => {
    setFlow(f);
    if (f === 'policy') setFilterCategory('Infrastructure');
    if (f === 'data') setFilterCategory('Crowdsource');
    if (f === 'implementation') setFilterCategory('Buildings');
  };

  const filteredData = useMemo(() => {
    return DATA_ROWS.filter(row => {
      const matchesSearch =
        row.domain_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.domain_ar.includes(searchTerm) ||
        row.meaning_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (row.owner_en && row.owner_en.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = filterCategory === 'all' || row.category === filterCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, filterCategory, lang]);

  const categories = Array.from(new Set(DATA_ROWS.map(r => r.category)));

  return (
    <div className={`min-h-screen bg-slate-50 font-sans ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Map className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight">{dict.title}</h1>
                <p className="text-xs text-slate-400 mt-1">{dict.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')} className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors border border-slate-700 text-sm font-medium">
                <Globe className="w-4 h-4" />
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 bg-white p-4 rounded-lg border border-slate-200 flex items-start gap-4">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Info className="w-5 h-5 text-blue-600" />
          </div>
          <div className={`flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="font-semibold text-slate-900">{dict.how_to_use_title}</h3>
            <p className="text-sm text-slate-600 mt-1">{dict.how_to_use_text}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => applyFlow('policy')} className={`px-3 py-1 rounded-full text-xs ${flow==='policy' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}>{dict.flows_policy}</button>
              <button onClick={() => applyFlow('data')} className={`px-3 py-1 rounded-full text-xs ${flow==='data' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}>{dict.flows_data}</button>
              <button onClick={() => applyFlow('implementation')} className={`px-3 py-1 rounded-full text-xs ${flow==='implementation' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}>{dict.flows_implementation}</button>
            </div>
          </div>
        </div>

        {/* Controls & Table (compact by default) */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <div className="relative flex-1">
              <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 ${isRtl ? 'right-3' : 'left-3'}`} />
              <input type="text" placeholder={dict.search_placeholder} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full pl-10 pr-4 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${isRtl ? 'pr-10 pl-4' : ''}`} />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto">
              <Filter className="w-4 h-4 text-slate-500" />
              <button onClick={() => setFilterCategory('all')} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filterCategory === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{dict.filter_all}</button>
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilterCategory(cat)} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filterCategory === cat ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{cat}</button>
              ))}
            </div>
          </div>

          <div className="relative -mx-4 sm:-mx-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden mx-3 sm:mx-6" style={{ maxWidth: 'calc(100vw - 36px)' }}>

            <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 text-xs text-blue-700 hidden md:flex items-center gap-2">
              <ArrowRight className="w-3 h-3" />
              <span>{lang==='en' ? 'Tip: expand any row to see examples, explanation, and references' : 'ملاحظة: قم بتوسيع أي صف لرؤية الأمثلة والشرح والمراجع'}</span>
            </div>

            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
              <table className="w-full text-sm text-left rtl:text-right border-collapse min-w-0 table-fixed">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200 sticky top-0 z-20">
                  <tr>
                    <th className="w-8 px-4 py-4 md:sticky md:left-0 bg-slate-50 z-30 border-r border-slate-200"></th>
                    <th className="px-4 py-4 font-bold text-slate-700 min-w-0 md:min-w-[180px] md:sticky md:left-8 bg-slate-50 z-30 border-r border-slate-200">{dict.col_domain}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[200px]">{dict.col_meaning}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[120px]">{dict.col_type}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[150px]">{dict.col_owner}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[120px]">{dict.col_update}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[150px] text-red-600">{dict.col_risk}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[120px]">{dict.col_phase}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[140px]">{dict.col_data_avail}</th>
                    <th className="px-4 py-4 font-medium min-w-0 md:min-w-[140px]">{dict.col_confidence}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredData.map((row) => (
                    <React.Fragment key={row.id}>
                      <tr onClick={() => toggleRow(row.id)} className={`cursor-pointer transition-colors group ${expandedRowId === row.id ? 'bg-blue-50/40' : 'hover:bg-slate-50'}`}>
                        <td className="px-4 py-4 text-slate-400 sticky left-0 bg-white border-r border-slate-200">{expandedRowId === row.id ? <ChevronUp className="w-4 h-4 text-blue-600" /> : <ChevronDown className="w-4 h-4" />}</td>
                        <td className="px-4 py-4 font-semibold text-slate-900 sticky left-8 bg-white border-r border-slate-200 min-w-[180px]">{isRtl ? row.domain_ar : row.domain_en}<div className="mt-1 text-xs text-slate-400 font-normal">{row.category}</div></td>
                        <td className="px-4 py-4 text-slate-600 leading-relaxed min-w-[200px]">{isRtl ? row.meaning_ar : row.meaning_en}</td>
                        <td className="px-4 py-4 min-w-[120px]"><code className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded whitespace-nowrap">{row.type}</code></td>
                        <td className="px-4 py-4 text-slate-600 min-w-[150px]">{isRtl ? row.owner_ar : row.owner_en}</td>
                        <td className="px-4 py-4 min-w-[120px]"><StatusBadge status={row.update} lang={lang} dict={dict} /></td>
                        <td className="px-4 py-4 text-red-600/80 text-xs font-medium min-w-[150px]"><div className="flex items-start gap-1.5 p-2 rounded-md bg-red-50/50 border border-red-100"><AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />{isRtl ? row.risk_ar : row.risk_en}</div></td>
                        <td className="px-4 py-4 min-w-[120px]"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.implementation_phase==='phase1' ? 'bg-green-100 text-green-800' : row.implementation_phase==='phase2' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'}`}>{row.implementation_phase}</span></td>
                        <td className="px-4 py-4 min-w-[140px]"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.data_availability==='public' ? 'bg-emerald-100 text-emerald-800' : row.data_availability==='partial' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>{row.data_availability}</span></td>
                        <td className="px-4 py-4 min-w-[140px]"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.data_confidence==='high' ? 'bg-emerald-100 text-emerald-800' : row.data_confidence==='medium' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>{row.data_confidence}</span></td>
                      </tr>

                      {expandedRowId === row.id && (
                        <tr className="bg-slate-50/80 border-b border-slate-200 shadow-inner">
                          <td colSpan={10} className="p-0">
                            <div className="p-6 pr-12 pl-12">
                              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-4"><FileText className="w-4 h-4" />{lang==='en' ? 'Examples, Explanation & References' : 'أمثلة، شرح ومراجع'}</h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                  <h5 className="font-semibold text-slate-800 text-sm mb-1">{lang==='en' ? 'Examples' : 'أمثلة'}</h5>
                                  <p className="text-sm text-slate-600">{isRtl ? row.examples_ar : row.examples_en}</p>
                                </div>
                                <div>
                                  <h5 className="font-semibold text-slate-800 text-sm mb-1">{lang==='en' ? 'Explanation' : 'شرح'}</h5>
                                  <p className="text-sm text-slate-600">{isRtl ? row.explanation_ar : row.explanation_en}</p>
                                </div>
                                <div>
                                  <h5 className="font-semibold text-slate-800 text-sm mb-1">{lang==='en' ? 'Case Studies' : 'دراسات حالة'}</h5>
                                  <p className="text-sm text-slate-600">{isRtl ? row.case_studies_ar : row.case_studies_en}</p>
                                </div>
                              </div>

                              <div className="mt-6 bg-white rounded-lg border border-slate-200 p-4">
                                <h5 className="font-semibold text-slate-800 text-sm mb-2">{lang==='en' ? 'Granular Data Specifications' : 'تفاصيل البيانات الدقيقة'}</h5>
                                <table className="w-full text-sm">
                                  <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase">
                                    <tr>
                                      <th className="px-6 py-3 text-left rtl:text-right w-1/3">{dict.sub_col_attribute}</th>
                                      <th className="px-6 py-3 text-left rtl:text-right w-1/3">{dict.sub_col_standard}</th>
                                      <th className="px-6 py-3 text-left rtl:text-right w-1/3">{dict.sub_col_challenge}</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100">
                                    {row.subData && row.subData.map((sub, idx) => (
                                      <tr key={idx} className="hover:bg-slate-50/50">
                                        <td className="px-6 py-4 font-medium text-slate-800">{isRtl ? sub.attr_ar : sub.attr_en}</td>
                                        <td className="px-6 py-4 text-slate-600"><div className="flex items-start gap-2"><BookOpen className="w-3.5 h-3.5 mt-1 text-blue-400 flex-shrink-0" />{isRtl ? sub.std_ar : sub.std_en}</div></td>
                                        <td className="px-6 py-4 text-slate-500 italic">{isRtl ? sub.ch_ar : sub.ch_en}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-400 flex justify-between items-center">
              <span>{filteredData.length} records</span>
              <button className="flex items-center gap-1 hover:text-slate-600"><Download className="w-3 h-3" /> Export (CSV)</button>
            </div>
          </div>
        </div>
      </div>

        {activeTab === 'framework' && (<FrameworkDiagram lang={lang} dict={dict} />)}

        {activeTab === 'phasing' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden"><div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4"></div><h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">Phase 1</h3><ul className="space-y-3 relative z-10">{['Sidewalks', 'Crossings', 'Signals', 'Permits'].map((item,i)=>(<li key={i} className="flex items-center gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-4 h-4 text-blue-500" /><span>{item}</span></li>))}</ul></div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden"><div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -mr-4 -mt-4"></div><h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">Phase 2</h3><ul className="space-y-3 relative z-10">{['Street Images', 'Shade Modeling', 'Complaint Mining'].map((item,i)=>(<li key={i} className="flex items-center gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-4 h-4 text-amber-500" /><span>{item}</span></li>))}</ul></div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden"><div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-4 -mt-4"></div><h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">Phase 3</h3><ul className="space-y-3 relative z-10">{['Persona Routing', 'Time-of-day Access', 'Failure Prediction'].map((item,i)=>(<li key={i} className="flex items-center gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-4 h-4 text-emerald-500" /><span>{item}</span></li>))}</ul></div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-8"> 
            <div className="text-center mb-8"><h2 className="text-2xl font-bold text-slate-800 mb-2">{dict.resources_title}</h2><p className="text-slate-600">Explore research, standards, and tools used in the guide.</p></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8"> 
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"> <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><FileText className="w-5 h-5 text-blue-600" /></div><h3 className="text-lg font-bold text-slate-800">{dict.resources_academic}</h3></div><ul className="space-y-3"><li className="flex items-start gap-3"><div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div><div><a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Accessibility Data Frameworks for Smart Cities</a><p className="text-sm text-slate-600 mt-1">MIT Senseable City Lab, 2023 (DOI/URL)</p></div></li><li className="flex items-start gap-3"><div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div><div><a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Leveraging Administrative Data for Urban Accessibility</a><p className="text-sm text-slate-600 mt-1">UCL Bartlett School, 2022 (DOI/URL)</p></div></li></ul></div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle2 className="w-5 h-5 text-green-600" /></div><h3 className="text-lg font-bold text-slate-800">{dict.resources_standards}</h3></div><ul className="space-y-3"><li className="flex items-start gap-3"><div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div><div><a href="#" className="text-green-600 hover:text-green-800 font-medium">ADA Standards for Accessible Design</a><p className="text-sm text-slate-600 mt-1">U.S. Department of Justice, 2010</p></div></li></ul></div>
            </div>
          </div>
        )}

      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;600;700&family=Noto+Sans:wght@300;400;600;700&display=swap');
        .font-arabic { font-family: 'Noto Kufi Arabic', sans-serif; }
        .font-sans { font-family: 'Noto Sans', sans-serif; }
      `}</style>
    </div>
  );
}