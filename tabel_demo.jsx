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
    title: "Smart-City Accessibility Data Framework",
    subtitle: "Academic × GIS × Project Management Intelligence",
    intro_title: "Welcome to the Accessibility Data Framework",
    intro_text: "This comprehensive tool helps cities plan and implement accessibility improvements by leveraging existing administrative data. Explore 22 key accessibility domains, understand implementation phases, and access academic frameworks to transform raw data into actionable accessibility intelligence.",
    tab_data: "Master Data Table",
    tab_framework: "Academic Framework",
    tab_phasing: "Project Phasing",
    tab_resources: "Resources & References",
    search_placeholder: "Search attributes, owners, or gaps...",
    filter_all: "All Domains",
    filter_high_impact: "High Impact",
    filter_low_effort: "Low Effort",
    col_domain: "Accessibility Domain",
    col_meaning: "Plain Language Meaning",
    col_type: "Data Type",
    col_owner: "Owner / Admin",
    col_collection: "Collection Method",
    col_gis: "GIS Representation",
    col_update: "Update Reality",
    col_risk: "Gaps & Risks",
    col_examples: "Real-World Examples",
    col_explanation: "Detailed Explanation",
    col_case_studies: "Case Studies",
    phase_2: "Phase 2: Cheap Augmentation",
    phase_3: "Phase 3: Intelligence",
    insight_title: "Key Insight",
    insight_text: "No city started by 'measuring accessibility directly'. Successful cities used existing asset data and reframed it around people.",
    diagram_input: "Raw Administrative Data",
    diagram_process: "GIS Transformation",
    diagram_output: "Accessibility Intelligence",
    status_high: "High",
    status_medium: "Medium",
    status_low: "Low",
    status_very_low: "Very Low",
    priority_high: "High Priority",
    priority_medium: "Medium Priority",
    priority_low: "Low Priority",
    sub_col_attribute: "Granular Attribute",
    sub_col_standard: "Technical Standard / Case Study",
    sub_col_challenge: "Collection Challenge",
    cta_title: "Ready to Get Started?",
    cta_text: "Download our implementation checklist, connect with experts, or contribute your city's case study to help others.",
    cta_button: "Download Checklist",
    resources_title: "Further Reading & Resources",
    resources_academic: "Academic Papers",
    resources_standards: "Standards & Guidelines",
    resources_tools: "Tools & Software",
    resources_examples: "City Examples"
  },
  ar: {
    title: "إطار بيانات الوصولية للمدن الذكية",
    subtitle: "الذكاء الأكاديمي × نظم المعلومات الجغرافية × إدارة المشاريع",
    intro_title: "مرحباً بك في إطار بيانات الوصولية",
    intro_text: "هذه الأداة الشاملة تساعد المدن في التخطيط وتنفيذ تحسينات الوصولية من خلال الاستفادة من البيانات الإدارية الموجودة. استكشف 22 مجال وصولية رئيسي، فهم مراحل التنفيذ، والوصول إلى الإطارات الأكاديمية لتحويل البيانات الخام إلى ذكاء وصولية قابل للتنفيذ.",
    tab_data: "جدول البيانات الرئيسي",
    tab_framework: "الإطار الأكاديمي",
    tab_phasing: "مراحل المشروع",
    tab_resources: "الموارد والمراجع",
    search_placeholder: "بحث في السمات، المالكين، أو الفجوات...",
    filter_all: "جميع المجالات",
    filter_high_impact: "تأثير عالي",
    filter_low_effort: "جهد منخفض",
    col_domain: "مجال الوصولية",
    col_meaning: "المعنى بلغة مبسطة",
    col_type: "نوع البيانات",
    col_owner: "المالك / المسؤول",
    col_collection: "طريقة الجمع",
    col_gis: "تمثيل نظم المعلومات الجغرافية",
    col_update: "واقع التحديث",
    col_risk: "الفجوات والمخاطر",
    col_priority: "درجة الأولوية",
    col_examples: "أمثلة حقيقية",
    col_explanation: "شرح مفصل",
    col_case_studies: "دراسات حالة",
    phase_2: "المرحلة 2: التحسين منخفض التكلفة",
    phase_3: "المرحلة 3: الذكاء التحليلي",
    insight_title: "رؤية جوهرية",
    insight_text: "لم تبدأ أي مدينة بـ 'قياس الوصول مباشرة'. المدن الناجحة استخدمت بيانات الأصول الموجودة وأعادت صياغتها حول الناس.",
    diagram_input: "البيانات الإدارية الخام",
    diagram_process: "تحويل نظم المعلومات الجغرافية",
    diagram_output: "ذكاء الوصولية",
    status_high: "عالي",
    status_medium: "متوسط",
    status_low: "منخفض",
    status_very_low: "منخفض جداً",
    priority_high: "أولوية عالية",
    priority_medium: "أولوية متوسطة",
    priority_low: "أولوية منخفضة",
    sub_col_attribute: "السمة التفصيلية",
    sub_col_standard: "المعيار الفني / دراسة حالة",
    sub_col_challenge: "تحديات الجمع",
    cta_title: "جاهز للبدء؟",
    cta_text: "قم بتنزيل قائمة التحقق الخاصة بالتنفيذ، تواصل مع الخبراء، أو ساهم بدراسة حالة مدينتك لمساعدة الآخرين.",
    cta_button: "تنزيل قائمة التحقق",
    resources_title: "قراءات إضافية وموارد",
    resources_academic: "الأبحاث الأكاديمية",
    resources_standards: "المعايير والإرشادات",
    resources_tools: "الأدوات والبرمجيات",
    resources_examples: "أمثلة المدن"
  }
};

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
    gis_en: "Network edges",
    gis_ar: "حواف الشبكة (Edges)",
    update: "Low",
    risk_en: "Drawn once, never verified",
    risk_ar: "رُسمت مرة واحدة ولم يتم التحقق منها",
    priority: "high",
    examples_en: "NYC Open Data sidewalk inventory; London's pavement condition surveys",
    examples_ar: "مخزون الرصيف في بيانات نيويورك المفتوحة؛ مسوحات حالة الرصف في لندن",
    explanation_en: "Sidewalks are the primary pedestrian infrastructure. Missing or discontinuous sidewalks force people onto roads, creating safety hazards. Continuity gaps at driveways are particularly dangerous for wheelchair users.",
    explanation_ar: "الرصف هو البنية التحتية الرئيسية للمشاة. الرصف المفقود أو غير المتصل يجبر الناس على الطرق، مما يخلق مخاطر أمان. الفجوات في الاستمرارية عند مداخل السيارات خطيرة بشكل خاص لمستخدمي الكراسي المتحركة.",
    case_studies_en: "Barcelona's 2018 sidewalk audit found 40% of sidewalks inaccessible; Tokyo's network analysis showed 15% gaps in connectivity",
    case_studies_ar: "تدقيق برشلونة للرصف عام 2018 وجد أن 40% من الرصف غير قابل للوصول؛ تحليل شبكة طوكيو أظهر 15% فجوات في الاتصال",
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
    gis_en: "Attribute on sidewalk",
    gis_ar: "سمة على الرصيف",
    update: "Low",
    risk_en: "No numeric precision, subjective",
    risk_ar: "لا دقة رقمية، تقييم شخصي",
    priority: "high",
    examples_en: "World Bank's pavement condition index; MIT's sidewalk quality mapping",
    examples_ar: "مؤشر حالة الرصف في البنك الدولي؛ رسم خرائط جودة الرصف في MIT",
    explanation_en: "Surface condition affects safety and comfort. Cracks, uneven surfaces, and trip hazards can cause falls. Tree roots and poor maintenance are common causes of deterioration.",
    explanation_ar: "حالة السطح تؤثر على السلامة والراحة. التشققات والأسطح غير المستوية والمخاطر التعثر يمكن أن تسبب السقوط. جذور الأشجار والصيانة السيئة أسباب شائعة للتدهور.",
    case_studies_en: "Singapore's smart pavement sensors detected 25% of sidewalks needing repair; Copenhagen's annual condition surveys reduced fall incidents by 30%",
    case_studies_ar: "حساسات الرصف الذكية في سنغافورة اكتشفت 25% من الرصف يحتاج إصلاح؛ مسوحات كوبنهاغن السنوية قللت من حوادث السقوط بنسبة 30%",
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
    gis_en: "Nodes",
    gis_ar: "نقاط (Nodes)",
    update: "Medium",
    risk_en: "Often missing or blocked",
    risk_ar: "غالباً مفقودة أو مسدودة",
    priority: "high",
    examples_en: "NYC curb ramp inventory; London's tactile paving standards",
    examples_ar: "مخزون منحدرات الأرصفة في نيويورك؛ معايير الرصف اللمسي في لندن",
    explanation_en: "Curb ramps enable wheelchair users to transition between sidewalks and streets. Missing ramps or blocked landings prevent independent mobility. Proper slope and landing area are critical for safety.",
    explanation_ar: "منحدرات الأرصفة تمكن مستخدمي الكراسي المتحركة من الانتقال بين الرصف والشوارع. المنحدرات المفقودة أو المنصات المسدودة تمنع الحركة المستقلة. الميل المناسب ومنطقة الهبوط حاسمة للسلامة.",
    case_studies_en: "Seattle's curb ramp program installed 15,000 ramps, reducing crossing barriers by 80%; Melbourne's audit found 60% of ramps non-compliant",
    case_studies_ar: "برنامج منحدرات الأرصفة في سياتل ركب 15,000 منحدر، مما قلل من حواجز العبور بنسبة 80%؛ تدقيق ملبورن وجد 60% من المنحدرات غير متوافقة",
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
    gis_en: "Attributes on crossings",
    gis_ar: "سمات المعابر",
    update: "High",
    risk_en: "Designed for average adults",
    risk_ar: "مصممة للبالغين متوسطي السرعة",
    priority: "high",
    examples_en: "London pedestrian crossing times; ADA crossing width standards",
    examples_ar: "أوقات عبور المشاة في لندن؛ معايير عرض العبور في ADA",
    explanation_en: "Crossing times must accommodate slower pedestrians including elderly, children, and people with mobility impairments. Signal timing based on vehicle speed often creates dangerous situations.",
    explanation_ar: "يجب أن تتناسب أوقات العبور مع المشاة الأبطأ بما في ذلك كبار السن والأطفال وذوي الإعاقات الحركية. توقيت الإشارات بناءً على سرعة السيارات غالباً ما يخلق مواقف خطيرة.",
    case_studies_en: "Boston increased crossing times by 20%, reducing pedestrian accidents by 35%; Sydney's smart signals adjust timing based on pedestrian detection",
    case_studies_ar: "بوسطن زادت أوقات العبور بنسبة 20%، مما قلل من حوادث المشاة بنسبة 35%؛ إشارات سيدني الذكية تضبط التوقيت بناءً على كشف المشاة",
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
    gis_en: "Crossing attributes",
    gis_ar: "سمات المعبر",
    update: "Medium",
    risk_en: "Rarely audited",
    risk_ar: "نادراً ما يتم تدقيقها",
    priority: "medium",
    examples_en: "UK's audible pedestrian signals; Japan's tactile traffic lights",
    examples_ar: "إشارات المشاة الصوتية في المملكة المتحدة؛ أضواء المرور اللمسية في اليابان",
    explanation_en: "Visual and hearing impaired pedestrians rely on audible signals and tactile indicators. Many crossings lack these features or have malfunctioning equipment.",
    explanation_ar: "يعتمد المشاة ذوي الإعاقات البصرية والسمعية على الإشارات الصوتية والمؤشرات اللمسية. العديد من التقاطعات تفتقر لهذه الميزات أو تحتوي على معدات معطلة.",
    case_studies_en: "Vancouver installed APS at 200 crossings, improving blind pedestrian safety by 50%; Berlin's tactile signals reduced crossing errors by 70%",
    case_studies_ar: "فانكوفر ركبت APS في 200 تقاطع، مما حسّن سلامة المشاة المكفوفين بنسبة 50%؛ إشارات برلين اللمسية قللت من أخطاء العبور بنسبة 70%",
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
    gis_en: "Context attribute",
    gis_ar: "سمة السياق",
    update: "Medium",
    risk_en: "Not designed for pedestrians",
    risk_ar: "غير مصممة للمشاة",
    priority: "medium",
    examples_en: "MIT's shared space studies; PCI pavement condition surveys",
    examples_ar: "دراسات المساحات المشتركة في MIT؛ مسوحات حالة الرصف PCI",
    explanation_en: "When sidewalks fail, pedestrians may need to use the road edge. Poor road surface conditions, puddles, and debris can make this dangerous or impossible.",
    explanation_ar: "عندما يفشل الرصف، قد يحتاج المشاة إلى استخدام حافة الطريق. حالات سطح الطريق السيئة والمياه الراكدة والأنقاض يمكن أن تجعل هذا خطيراً أو مستحيلاً.",
    case_studies_en: "Portland's curb extension program improved pedestrian safety at 50 intersections; Amsterdam's shared space design reduced vehicle speeds by 20%",
    case_studies_ar: "برنامج تمديد الأرصفة في بورتلاند حسّن سلامة المشاة في 50 تقاطع؛ تصميم المساحات المشتركة في أمستردام قلل من سرعات السيارات بنسبة 20%",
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
    gis_en: "Nodes with status",
    gis_ar: "نقاط مع حالة",
    update: "High",
    risk_en: "Private ownership coverage low",
    risk_ar: "تغطية الملكية الخاصة منخفضة",
    priority: "high",
    examples_en: "Tokyo's barrier-free station elevators; NYC subway accessibility maps",
    examples_ar: "مصاعد محطات طوكيو الخالية من الحواجز؛ خرائط وصول مترو نيويورك",
    explanation_en: "Elevators in transit stations and buildings enable vertical movement for wheelchair users and those with mobility impairments. Out-of-service elevators create significant barriers.",
    explanation_ar: "تمكن المصاعد في محطات النقل والمباني من الحركة العمودية لمستخدمي الكراسي المتحركة وذوي الإعاقات الحركية. المصاعد خارج الخدمة تخلق حواجز كبيرة.",
    case_studies_en: "London Underground's elevator maintenance program achieved 98% uptime; Chicago's building code updates required elevators in all new construction",
    case_studies_ar: "برنامج صيانة مصاعد مترو لندن حقق 98% وقت تشغيل؛ تحديثات كود البناء في شيكاغو تتطلب مصاعد في جميع الإنشاءات الجديدة",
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
    gis_en: "POI attributes",
    gis_ar: "سمات النقاط المهمة (POI)",
    update: "Low",
    risk_en: "No standard format",
    risk_ar: "لا يوجد تنسيق موحد",
    priority: "high",
    examples_en: "Barcelona's public building accessibility audits; EU accessibility directives",
    examples_ar: "تدقيقات وصول المباني العامة في برشلونة؛ توجيهات الاتحاد الأوروبي للوصولية",
    explanation_en: "Building entrances with steps or narrow doors prevent access for wheelchair users and people with mobility aids. Ramps and automatic doors are essential accessibility features.",
    explanation_ar: "مداخل المباني ذات الدرجات أو الأبواب الضيقة تمنع الوصول لمستخدمي الكراسي المتحركة وذوي المساعدات الحركية. المنحدرات والأبواب الآلية ميزات وصولية أساسية.",
    case_studies_en: "Madrid's building retrofit program added ramps to 500 historic buildings; Toronto's entrance audit found 70% of commercial buildings inaccessible",
    case_studies_ar: "برنامج تجديد المباني في مدريد أضاف منحدرات إلى 500 مبنى تاريخي؛ تدقيق المداخل في تورونتو وجد 70% من المباني التجارية غير قابلة للوصول",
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
    gis_en: "POI attributes",
    gis_ar: "سمات النقاط المهمة (POI)",
    update: "Very Low",
    risk_en: "Almost never digitized",
    risk_ar: "نادراً جداً ما تكون رقمية",
    priority: "high",
    examples_en: "UCL's universal design door studies; ADA door clearance requirements",
    examples_ar: "دراسات أبواب التصميم الشامل في UCL؛ متطلبات مساحة الأبواب في ADA",
    explanation_en: "Door width and type determine whether wheelchair users can enter buildings independently. Automatic doors and adequate clearance are critical for accessibility.",
    explanation_ar: "يحدد عرض الباب ونوعه ما إذا كان بإمكان مستخدمي الكراسي المتحركة دخول المباني بشكل مستقل. الأبواب الآلية والمساحة الكافية حاسمة للوصولية.",
    case_studies_en: "Stockholm's door automation program equipped 2000 buildings; Sydney's door width audit revealed 40% below minimum standards",
    case_studies_ar: "برنامج أتمتة الأبواب في ستوكهولم جهز 2000 مبنى؛ تدقيق عرض الأبواب في سيدني كشف 40% أقل من المعايير الدنيا",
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
    gis_en: "Points + Buffers",
    gis_ar: "نقاط + نطاقات",
    update: "Medium",
    risk_en: "Brightness not measured",
    risk_ar: "السطوع لا يقاس",
    priority: "high",
    examples_en: "London's street lighting inventory; Barcelona's night safety mapping",
    examples_ar: "مخزون إضاءة الشوارع في لندن؛ رسم خرائط أمان الليل في برشلونة",
    explanation_en: "Adequate lighting is essential for pedestrian safety at night, especially for people with visual impairments. Missing or malfunctioning lights create security and navigation hazards.",
    explanation_ar: "الإضاءة الكافية أساسية لسلامة المشاة ليلاً، خاصة للأشخاص ذوي الإعاقات البصرية. الأضواء المفقودة أو المعطلة تخلق مخاطر أمنية وتنقل.",
    case_studies_en: "Amsterdam's LED lighting upgrade improved pedestrian safety by 25%; Boston's lighting maintenance program reduced night-time incidents by 30%",
    case_studies_ar: "ترقية إضاءة LED في أمستردام حسّنت سلامة المشاة بنسبة 25%؛ برنامج صيانة الإضاءة في بوسطن قلل من الحوادث الليلية بنسبة 30%",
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
    gis_en: "Raster / Score",
    gis_ar: "نقاط / تسجيل (Score)",
    update: "Low",
    risk_en: "No lux sensors",
    risk_ar: "لا توجد حساسات ضوء (Lux)",
    priority: "high",
    examples_en: "Barcelona's night visibility studies; UCL's pedestrian lighting research",
    examples_ar: "دراسات الرؤية الليلية في برشلونة؛ أبحاث إضاءة المشاة في UCL",
    explanation_en: "Night visibility includes adequate lighting without glare. Poor lighting or excessive glare can make navigation difficult or dangerous for pedestrians.",
    explanation_ar: "تشمل الرؤية الليلية الإضاءة الكافية بدون وهج. الإضاءة السيئة أو الوهج الزائد يمكن أن يجعل التنقل صعباً أو خطيراً للمشاة.",
    case_studies_en: "Copenhagen's glare reduction program improved night navigation for visually impaired by 40%; Melbourne's lighting uniformity study guided street light placement",
    case_studies_ar: "برنامج تقليل الوهج في كوبنهاغن حسّن التنقل الليلي لضعاف البصر بنسبة 40%؛ دراسة تجانس الإضاءة في ملبورن وجهت وضع أعمدة الإضاءة",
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
    gis_en: "Raster overlay",
    gis_ar: "تراكب نقطي",
    update: "Medium",
    risk_en: "Seasonal variation",
    risk_ar: "التغير الموسمي",
    priority: "medium",
    examples_en: "UCL's heat walkability research; Phoenix's shade mapping project",
    examples_ar: "أبحاث المشي الحراري في UCL؛ مشروع رسم الظل في فينيكس",
    explanation_en: "Shade from trees, buildings, and structures protects pedestrians from heat and sun exposure. Lack of shade can make walking uncomfortable or dangerous in hot climates.",
    explanation_ar: "يحمي الظل من الأشجار والمباني والهياكل المشاة من الحرارة وتعرض الشمس. نقص الظل يمكن أن يجعل المشي غير مريح أو خطيراً في المناخات الحارة.",
    case_studies_en: "Los Angeles planted 400,000 trees, creating shade coverage for 60% of sidewalks; Singapore's solar radiation mapping guided shade structure placement",
    case_studies_ar: "لوس أنجلوس زرعت 400,000 شجرة، مما خلق تغطية ظل لـ60% من الرصف؛ رسم إشعاع الشمس في سنغافورة وجه وضع هياكل الظل",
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
    gis_en: "Raster",
    gis_ar: "نقطي (Raster)",
    update: "Medium",
    risk_en: "Resolution limits",
    risk_ar: "حدود الدقة",
    priority: "low",
    examples_en: "MIT's urban heat island studies; Phoenix's surface temperature mapping",
    examples_ar: "دراسات جزيرة الحرارة الحضرية في MIT؛ رسم درجات حرارة السطح في فينيكس",
    explanation_en: "Hot surfaces from dark pavement or materials can cause burns and discomfort. High surface temperatures make walking unbearable in hot climates.",
    explanation_ar: "يمكن أن تسبب الأسطح الساخنة من الرصف الداكن أو المواد حروق وعدم راحة. درجات حرارة السطح العالية تجعل المشي غير محتمل في المناخات الحارة.",
    case_studies_en: "Barcelona's cool pavement pilot reduced surface temperatures by 20°C; Los Angeles' reflective coating program lowered heat island effect by 15%",
    case_studies_ar: "تجربة الرصف البارد في برشلونة قللت درجات حرارة السطح بـ20 درجة مئوية؛ برنامج الطلاء العاكس في لوس أنجلوس خفض تأثير جزيرة الحرارة بنسبة 15%",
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
    gis_en: "Raster",
    gis_ar: "نقطي (Raster)",
    update: "Low",
    risk_en: "Sparse sensors",
    risk_ar: "حساسات نادرة",
    priority: "low",
    examples_en: "WHO noise guidelines; EU environmental noise mapping",
    examples_ar: "إرشادات منظمة الصحة العالمية للضوضاء؛ رسم خرائط الضوضاء البيئية في الاتحاد الأوروبي",
    explanation_en: "Excessive noise can cause stress, hearing damage, and communication difficulties. Traffic, construction, and urban activities contribute to noise pollution.",
    explanation_ar: "يمكن أن تسبب الضوضاء الزائدة توتراً وتلف السمع وصعوبات في التواصل. تساهم حركة المرور والبناء والأنشطة الحضرية في تلوث الضوضاء.",
    case_studies_en: "Copenhagen's noise barrier program reduced traffic noise by 10dB; Zurich's quiet zones mapping improved pedestrian comfort in 20 neighborhoods",
    case_studies_ar: "برنامج حواجز الضوضاء في كوبنهاغن قلل ضوضاء المرور بـ10 ديسيبل؛ رسم مناطق الهدوء في زيورخ حسّن راحة المشاة في 20 حياً",
    category: "Environment",
    subData: [
      { attr_en: "Decibel (dBA)", attr_ar: "ديسيبل (dBA)", std_en: "Barcelona urban noise maps.", std_ar: "خرائط ضوضاء برشلونة.", ch_en: "Averages hide peak loud events.", ch_ar: "المتوسطات تخفي الأحداث الصاخبة." },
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
    gis_en: "Time-enabled polygons",
    gis_ar: "مضلعات زمنية",
    update: "High",
    risk_en: "Contractors under-report",
    risk_ar: "المقاولون لا يبلغون بدقة",
    priority: "medium",
    examples_en: "NYC construction permit tracking; London's street works notices",
    examples_ar: "تتبع تصاريح الإنشاء في نيويورك؛ إشعارات أعمال الشوارع في لندن",
    explanation_en: "Construction sites can block sidewalks and create hazards. Poor detour planning forces pedestrians into unsafe conditions or significantly longer routes.",
    explanation_ar: "يمكن أن تغلق مواقع الإنشاء الرصف وتخلق مخاطر. التخطيط السيء للتحويلات يجبر المشاة على ظروف غير آمنة أو مسارات أطول بكثير.",
    case_studies_en: "Singapore's construction coordination center reduced sidewalk closures by 40%; Berlin's detour mapping system improved pedestrian flow during major projects",
    case_studies_ar: "مركز تنسيق الإنشاءات في سنغافورة قلل إغلاقات الرصف بنسبة 40%؛ نظام رسم التحويلات في برلين حسّن تدفق المشاة أثناء المشاريع الكبرى",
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
    gis_en: "Network edits",
    gis_ar: "تعديلات الشبكة",
    update: "Very Low",
    risk_en: "Almost never accessible",
    risk_ar: "نادراً جداً ما تكون ميسرة",
    priority: "medium",
    examples_en: "London's diversion route planning; NYC sidewalk shed regulations",
    examples_ar: "تخطيط مسارات التحويل في لندن؛ لوائح مظلات الرصف في نيويورك",
    explanation_en: "When sidewalks are blocked, detour routes must be accessible. Poor detour planning often forces wheelchair users and others into dangerous road conditions.",
    explanation_ar: "عندما يتم إغلاق الرصف، يجب أن تكون مسارات التحويل ميسرة. التخطيط السيء للتحويلات غالباً ما يجبر مستخدمي الكراسي المتحركة وغيرهم على ظروف طرق خطيرة.",
    case_studies_en: "Vancouver's accessible detour program equipped 50 construction sites with proper ramps; Paris's detour mapping reduced pedestrian complaints by 60%",
    case_studies_ar: "برنامج التحويلات الميسرة في فانكوفر جهز 50 موقع إنشاء بمنحدرات مناسبة؛ رسم التحويلات في باريس قلل شكاوى المشاة بنسبة 60%",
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
    gis_en: "Stop attributes",
    gis_ar: "سمات الموقف",
    update: "Medium",
    risk_en: "Data not labeled 'accessibility'",
    risk_ar: "البيانات غير مصنفة كـ 'وصول'",
    priority: "high",
    examples_en: "London's accessible bus stop inventory; Tokyo's barrier-free transit mapping",
    examples_ar: "مخزون مواقف الباصات الميسرة في لندن؛ رسم النقل الخالي من الحواجز في طوكيو",
    explanation_en: "Accessible boarding requires proper vehicle-to-platform alignment, ramps, and space for wheelchairs. Poor boarding conditions prevent independent travel.",
    explanation_ar: "يتطلب الصعود الميسر محاذاة مناسبة بين المركبة والمنصة والمنحدرات ومساحة للكراسي المتحركة. ظروف الصعود السيئة تمنع السفر المستقل.",
    case_studies_en: "Seattle's bus ramp program achieved 95% accessible boarding; Berlin's low-floor bus fleet eliminated boarding barriers for 80% of stops",
    case_studies_ar: "برنامج منحدرات الباصات في سياتل حقق 95% صعود ميسر؛ أسطول الباصات ذات الطابق المنخفض في برلين أزال حواجز الصعود لـ80% من المواقف",
    category: "Transport",
    subData: [
      { attr_en: "Gap Width", attr_ar: "عرض الفجوة", std_en: "London bus accessibility.", std_ar: "سهولة وصول باصات لندن.", ch_en: "Depends on driver parking skill.", ch_ar: "تعتمد على مهارة السائق." },
      { attr_en: "Ramp Deploy", attr_ar: "نشر المنحدر", std_en: "Dwell time logs.", std_ar: "سجلات وقت التوقف.", ch_en: "Mechanical failure or obstruction.", ch_ar: "عطل ميكانيكي أو انسداد." }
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
    gis_en: "POIs",
    gis_ar: "نقاط اهتمام (POIs)",
    update: "Low",
    risk_en: "Private data locked",
    risk_ar: "بيانات خاصة مغلقة",
    priority: "high",
    examples_en: "OpenStreetMap toilet accessibility tags; EU accessible toilet standards",
    examples_ar: "علامات وصول دورات المياه في OpenStreetMap؛ معايير دورات المياه الميسرة في الاتحاد الأوروبي",
    explanation_en: "Accessible toilets are essential for long trips and medical needs. Lack of accessible facilities can prevent people from leaving their homes or completing journeys.",
    explanation_ar: "دورات المياه الميسرة أساسية للرحلات الطويلة والاحتياجات الطبية. نقص المرافق الميسرة يمكن أن يمنع الناس من مغادرة منازلهم أو إكمال الرحلات.",
    case_studies_en: "UK's Changing Places program installed 200 accessible toilets, enabling independent travel for 10,000+ people; Singapore's universal toilet design improved accessibility by 90%",
    case_studies_ar: "برنامج Changing Places في المملكة المتحدة ركب 200 دورة مياه ميسرة، مما مكّن السفر المستقل لأكثر من 10,000 شخص؛ تصميم دورات المياه الشامل في سنغافورة حسّن الوصولية بنسبة 90%",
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
    gis_en: "Score",
    gis_ar: "نقاط (Score)",
    update: "Very Low",
    risk_en: "Hard to quantify",
    risk_ar: "صعب القياس كمياً",
    priority: "high",
    examples_en: "UCL's pedestrian wayfinding research; Barcelona's cognitive accessibility mapping",
    examples_ar: "أبحاث التوجيه المشاة في UCL؛ رسم الوصولية الإدراكية في برشلونة",
    explanation_en: "Clear wayfinding helps all users navigate, especially those with cognitive impairments or visual limitations. Poor signage and complex layouts create confusion and barriers.",
    explanation_ar: "يساعد التوجيه الواضح جميع المستخدمين في التنقل، خاصة أولئك ذوي الإعاقات الإدراكية أو القيود البصرية. اللافتات السيئة والتخطيطات المعقدة تخلق ارتباكاً وحواجز.",
    case_studies_en: "London's Legible London program reduced wayfinding errors by 70%; Tokyo's universal design signage improved navigation for 50,000+ people with disabilities",
    case_studies_ar: "برنامج Legible London في لندن قلل أخطاء التوجيه بنسبة 70%؛ لافتات التصميم الشامل في طوكيو حسّنت التنقل لأكثر من 50,000 شخص ذوي الإعاقة",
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
    gis_en: "Network weight",
    gis_ar: "وزن الشبكة (Weight)",
    update: "High",
    risk_en: "Often ignored in routing",
    risk_ar: "غالباً تتجاهل في التوجيه",
    priority: "high",
    examples_en: "University of Washington's AccessMap; EU slope accessibility standards",
    examples_ar: "خريطة الوصول جامعة واشنطن؛ معايير وصولية الميل في الاتحاد الأوروبي",
    explanation_en: "Steep slopes and elevation changes can make walking impossible for wheelchair users and difficult for others. Navigation apps often ignore slope data, leading to inaccessible routes.",
    explanation_ar: "يمكن أن تجعل المنحدرات الحادة وتغييرات الارتفاع المشي مستحيلاً لمستخدمي الكراسي المتحركة وصعباً للآخرين. غالباً ما تتجاهل تطبيقات التنقل بيانات الميل، مما يؤدي إلى مسارات غير ميسرة.",
    case_studies_en: "Seattle's slope inventory identified 300 miles of inaccessible sidewalks; Zurich's elevation-aware routing reduced wheelchair user complaints by 80%",
    case_studies_ar: "مخزون الميل في سياتل حدد 300 ميل من الرصف غير الميسر؛ التوجيه الواعي بالارتفاع في زيورخ قلل شكاوى مستخدمي الكراسي المتحركة بنسبة 80%",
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
    gis_en: "Time-stamped points",
    gis_ar: "نقاط زمنية",
    update: "High",
    risk_en: "Bias & fatigue",
    risk_ar: "التحيز والإرهاق",
    priority: "high",
    examples_en: "AXS Map citizen reporting platform; NYC 311 accessibility complaints",
    examples_ar: "منصة إبلاغ المواطنين خريطة AXS؛ شكاوى الوصولية في بلاغات نيويورك",
    explanation_en: "Official data may be outdated or inaccurate. Citizen reports provide real-time validation of accessibility conditions and identify issues missed by formal assessments.",
    explanation_ar: "قد تكون البيانات الرسمية قديمة أو غير دقيقة. توفر بلاغات المواطنين تحققاً في الوقت الفعلي لحالات الوصولية وتحدد المشكلات التي فاتت التقييمات الرسمية.",
    case_studies_en: "AXS Map collected 50,000+ accessibility reports, identifying issues in 80 cities; Boston's citizen reporting system led to fixes for 70% of reported barriers",
    case_studies_ar: "جمعت خريطة AXS أكثر من 50,000 بلاغ وصولية، مما حدد مشكلات في 80 مدينة؛ نظام الإبلاغ المدني في بوسطن أدى إلى إصلاح 70% من الحواجز المبلغ عنها",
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
    gis_en: "Global Variable",
    gis_ar: "متغير عالمي",
    update: "Mixed",
    risk_en: "Inconsistent quality",
    risk_ar: "جودة غير متسقة",
    priority: "medium",
    examples_en: "OpenStreetMap wheelchair routing; Wheelmap.org accessibility database",
    examples_ar: "توجيه الكراسي المتحركة في خريطة الشارع المفتوح؛ قاعدة بيانات الوصولية في Wheelmap.org",
    explanation_en: "Open volunteered geographic information provides accessibility data for areas not covered by official sources. Community contributions fill critical gaps in accessibility mapping.",
    explanation_ar: "توفر المعلومات الجغرافية التطوعية المفتوحة بيانات الوصولية للمناطق غير المغطاة بالمصادر الرسمية. تسد المساهمات المجتمعية فجوات حاسمة في رسم خرائط الوصولية.",
    case_studies_en: "Wheelmap has mapped over 1 million accessibility features worldwide; OpenStreetMap's accessibility data powers routing apps for 50+ countries",
    case_studies_ar: "رسم Wheelmap أكثر من مليون ميزة وصولية حول العالم؛ تغذي بيانات الوصولية في خريطة الشارع المفتوح تطبيقات التوجيه لأكثر من 50 دولة",
    category: "Crowdsource",
    subData: [
      { attr_en: "Tag Completeness", attr_ar: "اكتمال الوسوم", std_en: "OSM Wheelchair tags.", std_ar: "وسوم الكراسي في OSM.", ch_en: "Urban vs Rural disparity.", ch_ar: "تفاوت بين الحضر والريف." },
      { attr_en: "Verification", attr_ar: "التوثيق", std_en: "Crowd review.", std_ar: "مراجعة الجمهور.", ch_en: "Vandalism or amateur errors.", ch_ar: "التخريب أو أخطاء الهواة." }
    ]
  }
];

// --- COMPONENTS ---

const StatusBadge = ({ status, lang, dict }) => {
  let colorClass = "bg-gray-100 text-gray-800";
  let label = dict.status_low;

  // Normalize input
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

const DiagramNode = ({ icon: Icon, title, items, color, lang }) => (
  <div className={`flex flex-col p-4 bg-white rounded-lg shadow-sm border-t-4 ${color} min-h-[160px]`}>
    <div className="flex items-center gap-2 mb-3">
      <div className={`p-2 rounded-lg ${color.replace('border-', 'bg-').replace('500', '100')}`}>
        <Icon className={`w-5 h-5 ${color.replace('border-', 'text-')}`} />
      </div>
      <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
    </div>
    <ul className={`text-xs text-gray-600 space-y-1.5 ${lang === 'ar' ? 'pr-2' : 'pl-2'}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${color.replace('border-', 'bg-')}`}></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const FrameworkDiagram = ({ lang, dict }) => {
  const isRtl = lang === 'ar';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="w-full bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-slate-800">{dict.tab_framework}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
        {/* Input */}
        <div className="md:col-span-2">
          <DiagramNode 
            lang={lang}
            icon={Database}
            title={dict.diagram_input}
            color="border-blue-500"
            items={lang === 'en' ? ["Permit Systems", "Asset Registries", "Maintenance Logs"] : ["أنظمة التصاريح", "سجلات الأصول", "سجلات الصيانة"]}
          />
        </div>

        {/* Arrow */}
        <div className="hidden md:flex justify-center text-slate-400">
          <Arrow className="w-8 h-8" />
        </div>

        {/* Process */}
        <div className="md:col-span-2">
          <DiagramNode 
            lang={lang}
            icon={Layers}
            title={dict.diagram_process}
            color="border-purple-500"
            items={lang === 'en' ? ["Standardize Attributes", "Network Topology", "Temporal Merging"] : ["توحيد السمات", "طوبولوجيا الشبكة", "الدمج الزمني"]}
          />
        </div>

        {/* Arrow */}
        <div className="hidden md:flex justify-center text-slate-400">
          <Arrow className="w-8 h-8" />
        </div>

        {/* Output */}
        <div className="md:col-span-2">
          <DiagramNode 
            lang={lang}
            icon={Map}
            title={dict.diagram_output}
            color="border-emerald-500"
            items={lang === 'en' ? ["Walkability Scores", "Safe Routing", "Gap Analysis"] : ["نتائج المشي", "التوجيه الآمن", "تحليل الفجوات"]}
          />
        </div>
      </div>
      
      <div className="mt-8 bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-blue-900 text-sm mb-1">{dict.insight_title}</h4>
          <p className="text-sm text-blue-800">{dict.insight_text}</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('data');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [expandedRowId, setExpandedRowId] = useState(null);

  const dict = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const toggleRow = (id) => {
    if (expandedRowId === id) {
      setExpandedRowId(null);
    } else {
      setExpandedRowId(id);
    }
  };

  const filteredData = useMemo(() => {
    return DATA_ROWS.filter(row => {
      const matchesSearch = 
        row.domain_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.domain_ar.includes(searchTerm) ||
        row.meaning_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.owner_en.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = filterCategory === 'all' || row.category === filterCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, filterCategory, lang]);

  const categories = Array.from(new Set(DATA_ROWS.map(r => r.category)));

  return (
    <div className={`min-h-screen bg-slate-50 font-sans ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* HEADER */}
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
            
            <button 
              onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors border border-slate-700 text-sm font-medium"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* INTRODUCTION */}
        <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Info className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className={`flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
              <h2 className="text-xl font-bold text-blue-900 mb-2">{dict.intro_title}</h2>
              <p className="text-blue-800 leading-relaxed">{dict.intro_text}</p>
            </div>
          </div>
        </div>
        
        {/* TABS */}
        <div className="flex border-b border-slate-200 mb-6 overflow-x-auto">
          {[
            { id: 'data', label: dict.tab_data, icon: Database },
            { id: 'framework', label: dict.tab_framework, icon: Layers },
            { id: 'phasing', label: dict.tab_phasing, icon: BarChart3 },
            { id: 'resources', label: dict.tab_resources, icon: BookOpen },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors
                ${activeTab === tab.id 
                  ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* VIEW: DATA TABLE */}
        {activeTab === 'data' && (
          <div className="space-y-4">
            {/* CONTROLS */}
            <div className="flex flex-col md:flex-row gap-4 justify-between bg-white p-4 rounded-lg shadow-sm border border-slate-200">
              <div className="relative flex-1">
                <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 ${isRtl ? 'right-3' : 'left-3'}`} />
                <input
                  type="text"
                  placeholder={dict.search_placeholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${isRtl ? 'pr-10 pl-4' : ''}`}
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto">
                <Filter className="w-4 h-4 text-slate-500" />
                <button
                   onClick={() => setFilterCategory('all')}
                   className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filterCategory === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {dict.filter_all}
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filterCategory === cat ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* SUPER TABLE */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              {/* Scroll hint - hidden on mobile */}
              <div className="hidden md:flex px-4 py-2 bg-blue-50 border-b border-blue-100 text-xs text-blue-700 items-center gap-2">
                <ArrowRight className="w-3 h-3" />
                <span>Scroll horizontally to see all columns</span>
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
                <table className="w-full text-sm text-left rtl:text-right border-collapse min-w-[1200px]">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200 sticky top-0 z-20">
                      <tr>
                        <th className="w-8 px-4 py-4 sticky left-0 bg-slate-50 z-30 border-r border-slate-200"></th>
                        <th className="px-4 py-4 font-bold text-slate-700 min-w-[180px] sticky left-8 bg-slate-50 z-30 border-r border-slate-200">{dict.col_domain}</th>
                        <th className="px-4 py-4 font-medium min-w-[200px]">{dict.col_meaning}</th>
                        <th className="px-4 py-4 font-medium min-w-[120px]">{dict.col_type}</th>
                        <th className="px-4 py-4 font-medium min-w-[150px]">{dict.col_owner}</th>
                        <th className="px-4 py-4 font-medium min-w-[150px]">{dict.col_gis}</th>
                        <th className="px-4 py-4 font-medium min-w-[100px]">{dict.col_update}</th>
                        <th className="px-4 py-4 font-medium min-w-[150px] text-red-600">{dict.col_risk}</th>
                        <th className="px-4 py-4 font-medium min-w-[100px]">{dict.col_priority}</th>
                        <th className="px-4 py-4 font-medium min-w-[200px]">{dict.col_examples}</th>
                        <th className="px-4 py-4 font-medium min-w-[250px]">{dict.col_explanation}</th>
                        <th className="px-4 py-4 font-medium min-w-[200px]">{dict.col_case_studies}</th>
                      </tr>
                    </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredData.map((row) => (
                      <React.Fragment key={row.id}>
                        {/* MAIN ROW */}
                        <tr 
                          onClick={() => toggleRow(row.id)}
                          className={`cursor-pointer transition-colors group ${expandedRowId === row.id ? 'bg-blue-50/40' : 'hover:bg-slate-50'}`}
                        >
                          <td className="px-4 py-4 text-slate-400 sticky left-0 bg-white border-r border-slate-200">
                            {expandedRowId === row.id ? <ChevronUp className="w-4 h-4 text-blue-600" /> : <ChevronDown className="w-4 h-4" />}
                          </td>
                          <td className="px-4 py-4 font-semibold text-slate-900 sticky left-8 bg-white border-r border-slate-200 min-w-[180px]">
                            {isRtl ? row.domain_ar : row.domain_en}
                            <div className="mt-1 text-xs text-slate-400 font-normal">{row.category}</div>
                          </td>
                          <td className="px-4 py-4 text-slate-600 leading-relaxed min-w-[200px]">
                            {isRtl ? row.meaning_ar : row.meaning_en}
                          </td>
                          <td className="px-4 py-4 min-w-[120px]">
                            <code className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded whitespace-nowrap">
                              {row.type}
                            </code>
                          </td>
                          <td className="px-4 py-4 text-slate-600 min-w-[150px]">
                            {isRtl ? row.owner_ar : row.owner_en}
                          </td>
                          <td className="px-4 py-4 text-slate-600 min-w-[150px]">
                            {isRtl ? row.gis_ar : row.gis_en}
                          </td>
                          <td className="px-4 py-4 min-w-[100px]">
                            <StatusBadge status={row.update} lang={lang} dict={dict} />
                          </td>
                          <td className="px-4 py-4 text-red-600/80 text-xs font-medium min-w-[150px]">
                            <div className="flex items-start gap-1.5 p-2 rounded-md bg-red-50/50 border border-red-100">
                              <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                              {isRtl ? row.risk_ar : row.risk_en}
                            </div>
                          </td>
                          <td className="px-4 py-4 min-w-[100px]">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              row.priority === 'high' ? 'bg-green-100 text-green-800' :
                              row.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {row.priority === 'high' ? dict.priority_high :
                               row.priority === 'medium' ? dict.priority_medium :
                               dict.priority_low}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-slate-600 text-sm leading-relaxed min-w-[200px]">
                            {isRtl ? row.examples_ar : row.examples_en}
                          </td>
                          <td className="px-4 py-4 text-slate-600 text-sm leading-relaxed min-w-[250px]">
                            {isRtl ? row.explanation_ar : row.explanation_en}
                          </td>
                          <td className="px-4 py-4 text-slate-600 text-sm leading-relaxed min-w-[200px]">
                            {isRtl ? row.case_studies_ar : row.case_studies_en}
                          </td>
                        </tr>

                        {/* SUB ROW (COLLAPSIBLE) */}
                        {expandedRowId === row.id && row.subData && (
                          <tr className="bg-slate-50/80 border-b border-slate-200 shadow-inner">
                            <td colSpan={13} className="p-0">
                              <div className="p-6 pr-12 pl-12">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
                                  <FileText className="w-4 h-4" />
                                  {isRtl ? 'تفاصيل البيانات الدقيقة' : 'Granular Data Specifications'}
                                </h4>
                                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
                                  <table className="w-full text-sm">
                                    <thead className="bg-slate-100 text-xs font-semibold text-slate-500 uppercase">
                                      <tr>
                                        <th className="px-6 py-3 text-left rtl:text-right w-1/4">{dict.sub_col_attribute}</th>
                                        <th className="px-6 py-3 text-left rtl:text-right w-1/3">{dict.sub_col_standard}</th>
                                        <th className="px-6 py-3 text-left rtl:text-right w-1/3">{dict.sub_col_challenge}</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                      {row.subData.map((sub, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/50">
                                          <td className="px-6 py-4 font-medium text-slate-800">
                                            {isRtl ? sub.attr_ar : sub.attr_en}
                                          </td>
                                          <td className="px-6 py-4 text-slate-600">
                                            <div className="flex items-start gap-2">
                                              <BookOpen className="w-3.5 h-3.5 mt-1 text-blue-400 flex-shrink-0" />
                                              {isRtl ? sub.std_ar : sub.std_en}
                                            </div>
                                          </td>
                                          <td className="px-6 py-4 text-slate-500 italic">
                                            {isRtl ? sub.ch_ar : sub.ch_en}
                                          </td>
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

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4 p-4">
                {filteredData.map((row) => (
                  <div key={row.id} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 text-sm">
                          {isRtl ? row.domain_ar : row.domain_en}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">{row.category}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ml-2 ${
                        row.priority === 'high' ? 'bg-green-100 text-green-800' :
                        row.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {row.priority === 'high' ? dict.priority_high :
                         row.priority === 'medium' ? dict.priority_medium :
                         dict.priority_low}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="font-medium text-slate-600">Meaning:</span>
                        <p className="text-slate-700 mt-1">{isRtl ? row.meaning_ar : row.meaning_en}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="font-medium text-slate-600">Type:</span>
                          <code className="block mt-1 text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded">
                            {row.type}
                          </code>
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Owner:</span>
                          <p className="text-slate-700 mt-1">{isRtl ? row.owner_ar : row.owner_en}</p>
                        </div>
                      </div>

                      <div>
                        <span className="font-medium text-slate-600">Examples:</span>
                        <p className="text-slate-700 mt-1">{isRtl ? row.examples_ar : row.examples_en}</p>
                      </div>

                      <div>
                        <span className="font-medium text-slate-600">Key Insight:</span>
                        <p className="text-slate-700 mt-1">{isRtl ? row.explanation_ar : row.explanation_en}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleRow(row.id)}
                      className="mt-3 text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center gap-1"
                    >
                      {expandedRowId === row.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {expandedRowId === row.id ? 'Hide Details' : 'Show Details'}
                    </button>

                    {expandedRowId === row.id && row.subData && (
                      <div className="mt-3 pt-3 border-t border-slate-200">
                        <h4 className="font-medium text-slate-700 text-xs mb-2">Technical Details:</h4>
                        <div className="space-y-2">
                          {row.subData.map((sub, i) => (
                            <div key={i} className="bg-white rounded p-2 text-xs">
                              <div className="font-medium text-slate-800">{isRtl ? sub.attr_ar : sub.attr_en}</div>
                              <div className="text-slate-600 mt-1">{isRtl ? sub.std_ar : sub.std_en}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-400 flex justify-between items-center">
                <span>{filteredData.length} records found</span>
                <button className="flex items-center gap-1 hover:text-slate-600">
                  <Download className="w-3 h-3" /> Export CSV
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: FRAMEWORK DIAGRAM */}
        {activeTab === 'framework' && (
           <FrameworkDiagram lang={lang} dict={dict} />
        )}

        {/* VIEW: PROJECT PHASING */}
        {activeTab === 'phasing' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            {/* Phase 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4"></div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">{dict.phase_1}</h3>
              <ul className="space-y-3 relative z-10">
                {['Sidewalks', 'Crossings', 'Signals', 'Permits'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -mr-4 -mt-4"></div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">{dict.phase_2}</h3>
              <ul className="space-y-3 relative z-10">
                {['Street Images', 'Shade Modeling', 'Complaint Mining'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                     <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-4 -mt-4"></div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 relative z-10">{dict.phase_3}</h3>
              <ul className="space-y-3 relative z-10">
                {['Persona Routing', 'Time-of-day Access', 'Failure Prediction'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                     <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* VIEW: RESOURCES */}
        {activeTab === 'resources' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{dict.resources_title}</h2>
              <p className="text-slate-600">Explore academic research, standards, tools, and real-world examples to advance your accessibility initiatives.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Academic Papers */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{dict.resources_academic}</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Accessibility Data Frameworks for Smart Cities</a>
                      <p className="text-sm text-slate-600 mt-1">MIT Senseable City Lab, 2023</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Leveraging Administrative Data for Urban Accessibility</a>
                      <p className="text-sm text-slate-600 mt-1">UCL Bartlett School, 2022</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">GIS-Based Accessibility Assessment Methods</a>
                      <p className="text-sm text-slate-600 mt-1">World Bank Urban Development Series, 2021</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Standards & Guidelines */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{dict.resources_standards}</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-green-600 hover:text-green-800 font-medium">ADA Standards for Accessible Design</a>
                      <p className="text-sm text-slate-600 mt-1">U.S. Department of Justice, 2010</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-green-600 hover:text-green-800 font-medium">EN 301 549 Accessibility Requirements</a>
                      <p className="text-sm text-slate-600 mt-1">European Telecommunications Standards Institute</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-green-600 hover:text-green-800 font-medium">ISO 21542 Building Construction Accessibility</a>
                      <p className="text-sm text-slate-600 mt-1">International Organization for Standardization</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Tools & Software */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{dict.resources_tools}</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-purple-600 hover:text-purple-800 font-medium">OpenStreetMap Accessibility Tools</a>
                      <p className="text-sm text-slate-600 mt-1">Community-driven mapping platform with accessibility features</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-purple-600 hover:text-purple-800 font-medium">AXS Map Platform</a>
                      <p className="text-sm text-slate-600 mt-1">Crowdsourced accessibility data and routing</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-purple-600 hover:text-purple-800 font-medium">AccessMap (University of Washington)</a>
                      <p className="text-sm text-slate-600 mt-1">Slope-based pedestrian routing and accessibility analysis</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* City Examples */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Map className="w-5 h-5 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{dict.resources_examples}</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-orange-600 hover:text-orange-800 font-medium">Barcelona's Superblocks</a>
                      <p className="text-sm text-slate-600 mt-1">Pedestrian-priority urban planning reducing vehicle dominance</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-orange-600 hover:text-orange-800 font-medium">Singapore's Universal Design</a>
                      <p className="text-sm text-slate-600 mt-1">City-wide accessibility standards and barrier-free certification</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <a href="#" className="text-orange-600 hover:text-orange-800 font-medium">Copenhagen's Green Routes</a>
                      <p className="text-sm text-slate-600 mt-1">Bicycle and pedestrian infrastructure integrating accessibility</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* CALL TO ACTION */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-emerald-900 mb-4">{dict.cta_title}</h2>
            <p className="text-emerald-800 mb-6 leading-relaxed">{dict.cta_text}</p>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors shadow-sm">
              <Download className="w-5 h-5" />
              {dict.cta_button}
            </button>
          </div>
        </div>

      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;600;700&family=Noto+Sans:wght@300;400;600;700&display=swap');
        .font-arabic { font-family: 'Noto Kufi Arabic', sans-serif; }
        .font-sans { font-family: 'Noto Sans', sans-serif; }

        /* Custom scrollbar styles */
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: rgb(203 213 225) rgb(241 245 249);
        }
        .scrollbar-thin::-webkit-scrollbar {
          height: 8px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgb(241 245 249);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgb(203 213 225);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgb(148 163 184);
        }

        /* Scroll indicator */
        .scroll-indicator {
          position: absolute;
          top: 0;
          right: 0;
          width: 20px;
          height: 100%;
          background: linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.1) 100%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .scroll-indicator.show {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}