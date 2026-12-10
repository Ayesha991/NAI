import type {
  ProcessStep,
  ProjectItem,
  SectorItem,
  ServiceItem,
  TrustHighlight,
} from './naiData'

export const arabicContent = {
  companyInfo: {
    role: 'مقاول تكييف وتبريد',
    eyebrow: 'مقاول تكييف · مرخص في دبي',
    heroTitleBefore: '48°C في الخارج.',
    heroTitleHighlight: 'برودة مثالية',
    heroTitleAfter: 'في الداخل.',
    heroSubtitle:
      'نورّد ونركّب ونستبدل أنظمة المياه المبردة ومجاري الهواء وأنظمة VRF والتكييف المركزي في جميع أنحاء الإمارات — للأبراج والفلل ومراكز البيانات من المعاينة حتى التسليم.',
    ctaPrimary: 'اطلب معاينة للموقع',
    ctaSecondary: 'تعرّف على خدماتنا',
    navCta: 'تواصل معنا',
    office:
      'مكتب M12-144، مبنى محمد سالم بطي الفلاسي، هور العنز شرق، دبي، الإمارات العربية المتحدة',
    licenseNote: 'مرخص من دائرة الاقتصاد والسياحة في دبي',
    copyright: '© 2026 نخبة الإتقان للأعمال الفنية · دبي، الإمارات العربية المتحدة',
  },
  navLinks: [
    { id: 'services', label: 'الخدمات' },
    { id: 'sectors', label: 'القطاعات' },
    { id: 'projects', label: 'المشاريع' },
    { id: 'contact', label: 'تواصل معنا' },
  ] as const,
  trustHighlights: [
    {
      title: 'رخصة تجارية في دبي',
      subtitle: 'مسجل لدى دائرة الاقتصاد والسياحة في دبي',
    },
    {
      title: 'تركيب أو استبدال',
      subtitle: 'أنظمة جديدة أو استبدال كامل للأنظمة القائمة',
    },
    {
      title: 'من التوريد إلى التسليم',
      subtitle: 'يشمل الفحص والتشغيل التجريبي والموازنة',
    },
    {
      title: 'المياه المبردة ومجاري الهواء',
      subtitle: 'للأبراج السكنية والتجارية والمشاريع الكبرى',
    },
  ] satisfies TrustHighlight[],
  sections: {
    servicesEyebrow: 'خدماتنا',
    servicesTitle: 'حلول التكييف من التصميم حتى التركيب',
    sectorsEyebrow: 'القطاعات',
    sectorsTitle: 'مصممة حسب طبيعة كل مبنى',
    processEyebrow: 'آلية العمل',
    processTitle: 'فريق واحد من المعاينة حتى التسليم',
    projectsEyebrow: 'المشاريع',
    projectsTitle: 'أعمال مختارة',
    fitOutEyebrow: 'أعمال التشطيبات المرخصة',
    fitOutTitle: 'مرخصون أيضاً لأعمال التشطيبات',
    fitOutSubtitle: 'أعمال مساندة ننفذها جنباً إلى جنب مع أنظمة التكييف:',
    brandsTitle: 'العلامات التجارية التي نركّبها',
  },
  services: [
    {
      id: 'chilled-water',
      title: 'أنظمة المياه المبردة',
      description:
        'أنظمة متكاملة للأبراج والمشاريع الكبرى: مبردات (Chillers)، مضخات، شبكات أنابيب، وحدات مناولة الهواء (AHU) ووحدات المروحة والملف (FCU).',
      icon: 'chilled-water',
    },
    {
      id: 'chiller-replacement',
      title: 'تركيب واستبدال المبردات',
      description:
        'توريد وتركيب واستبدال كامل للمبردات المبردة بالهواء والماء مع الصمامات وشبكات الأنابيب.',
      icon: 'chiller',
    },
    {
      id: 'ductwork',
      title: 'تصنيع وتركيب مجاري الهواء',
      description:
        'تصنيع وتركيب مجاري الهواء المجلفنة (GI) مع العزل الحراري والمخمدات وفتحات التوزيع للأبراج والفلل والمباني التجارية.',
      icon: 'ductwork',
    },
    {
      id: 'ducted-split',
      title: 'التكييف المخفي والباكج والسبليت',
      description:
        'وحدات مخفية مع مجاري هواء كاملة، ووحدات باكج وسبليت موزعة بدقة لتبريد هادئ ومتوازن.',
      icon: 'split-ac',
    },
    {
      id: 'vrf-vrv',
      title: 'أنظمة VRF / VRV',
      description:
        'تصميم وتوريد وتركيب أنظمة VRF للفلل والمكاتب والمباني متعددة الاستخدامات.',
      icon: 'vrf',
    },
    {
      id: 'ventilation',
      title: 'التهوية وتنقية الهواء',
      description:
        'وحدات الهواء النقي ومراوح الشفط ومجاري التهوية لجودة هواء صحي ومطابق لاشتراطات الكود.',
      icon: 'ventilation',
    },
    {
      id: 'data-center',
      title: 'تبريد مراكز البيانات',
      description:
        'وحدات تبريد دقيقة وعالية الاعتمادية مع أنظمة احتياطية لغرف الخوادم ومراكز البيانات.',
      icon: 'datacenter',
    },
    {
      id: 'commissioning',
      title: 'الفحص والتشغيل التجريبي',
      description:
        'اختبارات الضغط وتسرب مجاري الهواء وموازنة الهواء والماء (TAB) والتشغيل مع تقارير التسليم النهائية.',
      icon: 'commissioning',
    },
  ] satisfies ServiceItem[],
  sectors: [
    {
      id: 'high-rise',
      title: 'الأبراج الشاهقة',
      description:
        'أنظمة مياه مبردة مع مبردات ووحدات AHU وFCU، ومجاري هواء كاملة وأعمال الصواعد والتركيب لكل طابق.',
    },
    {
      id: 'villas',
      title: 'الفلل السكنية',
      description:
        'تكييف مخفي بمجاري هواء كاملة وأنظمة سبليت وVRF مصممة لكل غرفة مع إخفاء كامل للأنابيب والمجاري.',
    },
    {
      id: 'data-centers',
      title: 'مراكز البيانات',
      description:
        'تبريد دقيق مع أنظمة احتياطية لغرف الخوادم وقاعات البيانات حيث تأتي الاستمرارية أولاً.',
    },
    {
      id: 'commercial',
      title: 'المباني التجارية والفنادق',
      description:
        'تركيب أنظمة المياه المبردة ومجاري الهواء للمكاتب والمراكز التجارية والمدارس والفنادق والمشاريع الكبرى.',
    },
  ] satisfies SectorItem[],
  processSteps: [
    {
      step: 1,
      title: 'معاينة الموقع',
      description: 'نفحص الموقع ونحدد الأحمال الحرارية بدقة.',
      detail: '',
      deliverable: '',
      image: '/images/site survey.jpg',
    },
    {
      step: 2,
      title: 'التصميم والاختيار',
      description: 'نضع مخطط النظام ونختار المعدات المناسبة للمبنى.',
      detail: '',
      deliverable: '',
      image: '/images/design.jpg',
    },
    {
      step: 3,
      title: 'التوريد والتركيب',
      description: 'ينفذ فنيونا التركيب وفق المخططات والجدول الزمني.',
      detail: '',
      deliverable: '',
      image: '/images/supply and installation.jpg',
    },
    {
      step: 4,
      title: 'الفحص والتسليم',
      description: 'يُفحص كل نظام ويُوازن قبل التسليم النهائي.',
      detail: '',
      deliverable: '',
      image: '/images/testing.jpg',
    },
  ] satisfies ProcessStep[],
  selectedProjects: [
    {
      id: 'proj-1',
      name: 'مبنى مكاتب الوصل',
      location: 'دبي',
      scope: 'توريد وتركيب نظام VRF متكامل',
      category: 'VRF / VRV',
      image: '/images/VRF air conditioning installation project.jpg',
    },
    {
      id: 'proj-2',
      name: 'محطة تبريد الخليج التجاري',
      location: 'دبي',
      scope: 'استبدال المبردات وشبكة المياه المبردة',
      category: 'مياه مبردة',
      image: '/images/Industrial chiller installation project.jpg',
    },
    {
      id: 'proj-3',
      name: 'منشأة تجارية في جبل علي',
      location: 'دبي',
      scope: 'تصنيع وتركيب مجاري الهواء GI',
      category: 'مجاري هواء',
      image: '/images/Commercial HVAC ductwork installation.jpg',
    },
  ] satisfies ProjectItem[],
  fitOutTrades: [
    'الأسقف المستعارة والقواطع',
    'أعمال السباكة والصرف الصحي',
    'الأعمال الكهروميكانيكية',
    'تبليط الأرضيات والجدران',
    'النجارة والأرضيات الخشبية',
    'أعمال الجبس واللياسة',
    'تركيب ورق الجدران',
    'أعمال النقش والزخرفة',
  ],
  contact: {
    title: 'اطلب عرض سعر',
    lead: 'أخبرنا عن مشروعك وسنرتب لك معاينة ميدانية للموقع.',
    mobileLabel: 'الجوال / واتساب',
    emailLabel: 'البريد الإلكتروني',
    officeLabel: 'المكتب',
    nameLabel: 'الاسم',
    namePlaceholder: 'الاسم الكامل',
    phoneLabel: 'رقم الهاتف',
    phonePlaceholder: '+971 50 ...',
    typeLabel: 'نوع المشروع',
    messageLabel: 'التفاصيل',
    messagePlaceholder: 'الموقع، نوع المبنى، ونطاق العمل (مياه مبردة، VRF، مجاري هواء)',
    submit: 'إرسال الطلب',
    error: 'يرجى إدخال الاسم ورقم الهاتف حتى نتمكن من التواصل معك.',
    successTitle: 'تم استلام الطلب',
    successBodyPrefix: 'شكراً لك يا',
    successBodyMid: '. وصلتنا بياناتك وسنتواصل معك على الرقم',
    successBodySuffix: 'لتحديد موعد معاينة الموقع.',
    sendAnother: 'إرسال طلب آخر',
  },
  projectTypes: [
    'برج سكني / تجاري',
    'فيلا',
    'مركز بيانات',
    'مبنى تجاري / فندق',
    'استبدال مبردات (Chillers)',
    'تشطيبات وأعمال كهروميكانيكية',
  ],
}
