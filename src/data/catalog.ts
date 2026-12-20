import type { CategoryInfo, ColorFamily, FabricGroup, OrderRecord, Product } from '../types/store';

export const BRAND = {
  nameFa: 'متینا حجاب',
  nameEn: 'MATINA HIJAB',
  displayName: 'متینا حجاب | MATINA',
  tagline: 'زندگی کوتاه‌تر از اینه که لباس شیک نپوشی',
  story:
    'متینا حجاب حاصل تلاش و عشق دو خواهر کارآفرین است؛ تولیدکننده مستقیم عبا، چادر، مانتو و ست‌های سوزن‌دوزی با کارگاه اختصاصی در کرمان. هر اثر با برش دقیق مزونی، پارچه‌های دست‌چین و ارسال بیمه‌شده به سراسر ایران آماده می‌شود.',
  announcements: [
    'اسنپ‌پی متینا فعال شد! امکان خرید ۴ قسطی تمام مدل‌های کالکشن جدید',
    'تولیدکننده مستقیم عبا، چادر، مانتو و وست‌های سوزن‌دوزی · ارسال به سراسر کشور',
    'ثبت سفارش آنلاین در سایت، دایرکت @matina.hijab، ایتا و بله · کد تخفیف MATINA10',
  ],
  socials: {
    instagram: 'https://www.instagram.com/matina.hijab/',
    instagramHandle: '@matina.hijab',
    eitaa: 'https://eitaa.com/matina_hijab',
    bale: 'https://ble.ir/join/E8F2LPn7xC',
    neshan: 'https://nshn.ir/17sbPZDVQjmTeZ',
    balad: 'https://balad.ir/p/292CEthGBpgRAj',
    followers: '۶۸.۷K',
    posts: '۵۹۱',
  },
};

export const HERO_COPY = {
  eyebrow: 'کالکشن پاییز و زمستان متینا حجاب · امکان خرید قسطی اسنپ‌پی',
  headline: 'شکوهِ آرامِ بنفش،\nبر قامتِ وقارِ شما',
  subtitle:
    'تولیدکننده تخصصی عبا، چادر، مانتوهای مزونی و ست‌های سوزن‌دوزی؛ ساخته‌شده با عشق توسط دو خواهر کارآفرین در کارگاه اختصاصی متینا حجاب.',
  primaryCta: 'مشاهده فروشگاه',
  secondaryCta: 'داستان متینا',
};

export const LOOKBOOK_COPY = {
  eyebrow: 'دفتر تصویرِ متینا حجاب',
  title: 'وقتی اصالتِ دوخت و زیباییِ مدرن به هم می‌رسند',
  subtitle: 'از کارگاه دوخت کرمان تا کمد لباس بانوان خوش‌سلیقه سراسر ایران',
  story:
    'زندگی کوتاه‌تر از اینه که لباس شیک نپوشی! هر قطعه در متینا حجاب از انتخاب پارچه‌های کرپ الیزه، جولیا لمه‌دار، مازراتی و ژاکارد وارداتی تا سوزن‌دوزی‌های ظریف و دوخت تمیز کارگاهی، با وسواس و عشق دوخته می‌شود.',
  cta: 'کشف همه آثار فروشگاه',
};

export const FEATURED_SPOTLIGHT = {
  productId: 'mat-aba-sanam',
  eyebrow: 'پرفروش‌ترین عبا · تولید اختصاصی متینا',
  title: 'عبای مجلسی «صنم» با خرجکار طلاکوب',
  subtitle: 'کرپ الیزه درجه‌یک با نواردوزی سفید و مچ‌های گلدوزی‌شده',
  description:
    'عبا صنم یکی از محبوب‌ترین تولیدات کارگاه متینا حجاب است؛ ریزش بی‌نظیر کرپ الیزه، نواردوزی عمودی سفید برای جلوه‌ی کشیده‌تر و سرآستین‌های پهن با گلدوزی طلاکوب، حضوری خاص و باوقار می‌سازد.',
  details: [
    { label: 'جنس پارچه', value: 'کرپ الیزه مشکی تمام‌مات و ضدچروک' },
    { label: 'جزئیات دوخت', value: 'نواردوزی عمودی سفید و سرآستین خرجکار طلاکوب' },
    { label: 'پرداخت قسطی', value: 'امکان خرید در ۴ قسط بدون کارمزد با اسنپ‌پی' },
    { label: 'ارسال', value: 'ارسال به کل کشور و تحویل حضوری شعبه کرمان' },
  ],
};

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'abaya-chador',
    name: 'عبا و چادر مجلسی',
    shortName: 'عبا و چادر',
    descriptor: 'عبا صنم، الورا، ژاکارد وارداتی و چادر',
    image: '/images/real/abaya-sanam.jpg',
    count: 4,
  },
  {
    slug: 'manto-sets',
    name: 'ست شومیز و وست',
    shortName: 'ست شومیز و وست',
    descriptor: 'ست‌های کرپ الیزه و سوزن‌دوزی',
    image: '/images/real/elise-collection.jpg',
    count: 4,
  },
  {
    slug: 'silk-shawls',
    name: 'وست‌های سوزن‌دوزی',
    shortName: 'وست سوزن‌دوزی',
    descriptor: 'نور، بهار و مدل‌های تماماً گلدوزی',
    image: '/images/real/vest-bahar.jpg',
    count: 2,
  },
  {
    slug: 'satin-scarves',
    name: 'مانتوهای مزونی',
    shortName: 'مانتو مزونی',
    descriptor: 'مانتو پاپیون و پاییزه ترنم زیرچادری',
    image: '/images/real/manto-papion-hq.jpg',
    count: 2,
  },
  {
    slug: 'maghnaeh-underscarf',
    name: 'پالتو زمستانه',
    shortName: 'پالتو زمستانه',
    descriptor: 'فوتر گرم با امکان خرید اسنپ‌پی',
    image: '/images/real/winter-foter.jpg',
    count: 2,
  },
  {
    slug: 'accessories',
    name: 'شال و کالکشن ابریشم',
    shortName: 'شال و اکسسوری',
    descriptor: 'شال‌های هماهنگ با عبا و ست‌ها',
    image: '/images/scarf-amethyst.jpg',
    count: 2,
  },
];

export const COLOR_PALETTE_SWATCHES: Array<{
  family: ColorFamily;
  label: string;
  hex: string;
  note: string;
}> = [
  {
    family: 'black',
    label: 'مشکی کلاسیک',
    hex: '#1C1620',
    note: 'محبوب‌ترین رنگ عباهای صنم، ژاکارد و وست نور با جلوه‌ی تمام‌مات.',
  },
  {
    family: 'plum',
    label: 'آمتیست و سرمه‌ای',
    hex: '#4A235A',
    note: 'رنگ امضای برند متینا حجاب در کنار سرمه‌ای و سبز یشمی عمیق.',
  },
  {
    family: 'ivory',
    label: 'کرم و عاجی',
    hex: '#F0EAE0',
    note: 'پالت روشن و دلنشین در وست بهار و شومیزهای کرپ مازراتی.',
  },
  {
    family: 'champagne',
    label: 'نسکافه‌ای و طلایی',
    hex: '#BFA177',
    note: 'ترکیب شکلاتی، نسکافه‌ای و گلدوزی‌های طلایی در مانتو پاپیون.',
  },
  {
    family: 'lilac',
    label: 'سبز پسته و یاسی',
    hex: '#8C9B8E',
    note: 'رنگ‌های خاص فصلی مانند عبا الورا جولیا لمه‌دار و شال‌های یاسی.',
  },
];

export const FABRIC_FILTERS: Array<{ group: FabricGroup | 'all'; label: string; note: string }> = [
  { group: 'all', label: 'همه پارچه‌ها', note: 'منتخب کارگاه متینا حجاب از بهترین پارچه‌های مجلسی و روزمره' },
  { group: 'crepe', label: 'کرپ الیزه و مازراتی', note: 'ایستایی عالی، ضدچروک و مناسب استایل زیر چادر و مجالس' },
  { group: 'jacquard', label: 'ژاکارد وارداتی', note: 'بافت برجسته‌ی خاص با طرح پروانه و مدل‌های جواهردوزی' },
  { group: 'satin', label: 'جولیا لمه‌دار', note: 'درخشش ظریف مجلسی و لطافت ریزش‌دار در عبا الورا' },
  { group: 'modal', label: 'لنین سوزن‌دوزی', note: 'گلدوزی‌های پرکار سنتی و مدرن روی پارچه تنفس‌پذیر' },
  { group: 'silk', label: 'ابریشم و شال', note: 'شال‌های هماهنگ و خوش‌ایست برای تکمیل استایل عبا' },
  { group: 'metal', label: 'فوتر زمستانه', note: 'پالتوهای گرم و خوش‌فرم مناسب پاییز و زمستان' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'mat-aba-sanam',
    title: 'عبای مجلسی «صنم» با مچ گلدوزی',
    subtitle: 'کرپ الیزه مشکی با نواردوزی سفید و خرجکار طلاکوب',
    categorySlug: 'abaya-chador',
    price: 3490000,
    badge: 'پرفروش',
    fabric: 'کرپ الیزه درجه‌یک ضدچروک',
    fabricGroup: 'crepe',
    sizes: ['قد ۱۳۵', 'قد ۱۴۰', 'قد ۱۴۵'],
    colors: [
      { name: 'مشکی / گلدوزی طلاکوب', hex: '#1C1620', family: 'black', image: '/images/real/abaya-sanam.jpg' },
    ],
    stock: 9,
    rating: 4.9,
    reviewCount: 48,
    description:
      'عبای محبوب «صنم» تولید مستقیم کارگاه متینا حجاب با پارچه کرپ الیزه، نواردوزی عمودی سفید و سرآستین‌های پهن خرجکار طلاکوب. بسیار خوش‌ایست، سبک و مناسب مهمانی‌ها و مجالس رسمی.',
    careNote:
      'شست‌وشوی ملایم با آب سرد و شامپو مشکین‌شوی یا خشکشویی؛ اتوی بخار با حرارت کم از پشت پارچه.',
    tags: ['عبا', 'پرفروش', 'کرپ الیزه', 'اسنپ‌پی'],
    images: ['/images/real/abaya-sanam.jpg', '/images/real/abaya-jacquard.jpg'],
    createdAt: '2026-11-28',
    popularity: 100,
  },
  {
    id: 'mat-aba-elora',
    title: 'عبای مجلسی «الورا» جولیا لمه‌دار',
    subtitle: 'مدل کمربنددار با سرآستین چین‌دار و جواهردوزی',
    categorySlug: 'abaya-chador',
    price: 3400000,
    compareAtPrice: 3600000,
    badge: 'تخفیف',
    fabric: 'پارچه جولیا لمه‌دار سبک و درخشان',
    fabricGroup: 'satin',
    sizes: ['قد ۱۳۵', 'قد ۱۴۰', 'قد ۱۴۵'],
    colors: [
      { name: 'سبز پسته‌ای لمه‌دار', hex: '#B4C1B2', family: 'lilac', image: '/images/real/abaya-elora.jpg' },
      { name: 'آمتیست یاسی', hex: '#8E7299', family: 'plum', image: '/images/hero-portrait.jpg' },
    ],
    stock: 7,
    rating: 4.9,
    reviewCount: 36,
    description:
      'عبای پرطرفدار «الورا» از پارچه جولیا لمه‌دار با درخششی ملایم، کمربند هم‌رنگ و سرآستین کشی ظریف. با رنگ‌بندی و سایزبندی کامل و امکان پرداخت ۴ قسطی با اسنپ‌پی.',
    careNote:
      'با آب سرد به‌صورت دستی شسته شود؛ از چلاندن و نور مستقیم خورشید پرهیز گردد.',
    tags: ['عبا الورا', 'مجلسی', 'لمه‌دار', 'جواهردوزی'],
    images: ['/images/real/abaya-elora.jpg', '/images/hero-portrait.jpg'],
    createdAt: '2026-09-24',
    popularity: 98,
  },
  {
    id: 'mat-aba-jacquard',
    title: 'عبای ژاکارد وارداتی طرح پروانه',
    subtitle: 'کالکشن خاص ژاکارد متینا · ساده یا جواهردوزی',
    categorySlug: 'abaya-chador',
    price: 4300000,
    badge: 'جدید',
    fabric: 'ژاکارد وارداتی مشکی تمام‌مات',
    fabricGroup: 'jacquard',
    sizes: ['سایز ۱ (قد ۱۳۵)', 'سایز ۲ (قد ۱۴۰)', 'سایز ۳ (قد ۱۴۵ تا سایز ۵۰)'],
    colors: [
      { name: 'مشکی ژاکارد پروانه', hex: '#1C1620', family: 'black', image: '/images/real/abaya-jacquard.jpg' },
      { name: 'آلویی تیره (نسخه ویژه)', hex: '#43203B', family: 'plum', image: '/images/abaya-full.jpg' },
    ],
    stock: 5,
    rating: 5.0,
    reviewCount: 29,
    description:
      'از کالکشن خاص عباهای ژاکارد متینا؛ بافت لطیف و برجسته با طرح پروانه‌های هم‌رنگ، برش دقیق و دوخت تمیز کارگاهی. قابل سفارش در دو نسخه ساده (۴٬۳۰۰) و جواهردوزی (۴٬۷۵۰).',
    careNote:
      'خشکشویی تخصصی توصیه می‌شود؛ به‌صورت آویزان روی چوب‌لباسی نگهداری شود.',
    tags: ['ژاکارد', 'کالکشن خاص', 'وارداتی', 'سایز تا ۵۰'],
    images: ['/images/real/abaya-jacquard.jpg', '/images/real/abaya-sanam.jpg'],
    createdAt: '2026-11-25',
    popularity: 96,
  },
  {
    id: 'mat-aba-pearl',
    title: 'عبای مجلسی ژاکارد جواهردوزی‌شده',
    subtitle: 'سفارش ویژه با کار دست روی سرآستین تا سایز ۵۰',
    categorySlug: 'abaya-chador',
    price: 4750000,
    badge: 'محدود',
    fabric: 'ژاکارد وارداتی درجه‌یک با سنگ‌دوزی دست',
    fabricGroup: 'jacquard',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۶)', 'سایز ۳ (۴۸–۵۰)'],
    colors: [
      { name: 'مشکی جواهردوزی', hex: '#16141A', family: 'black', image: '/images/real/abaya-sanam.jpg' },
      { name: 'آمتیست رویال', hex: '#4A235A', family: 'plum', image: '/images/abaya-full.jpg' },
    ],
    stock: 3,
    rating: 5.0,
    reviewCount: 19,
    description:
      'نسخه جواهردوزی‌شده کالکشن عباهای ژاکارد وارداتی متینا حجاب؛ طراحی‌شده برای بانوانی که به پوشیدگی، وقار و جزئیات فاخر استایلشان اهمیت می‌دهند.',
    careNote:
      'تنها با خشکشویی تخصصی تمیز شود و در کاور پارچه‌ای نگهداری گردد.',
    tags: ['جواهردوزی', 'محدود', 'مجلسی فاخر', 'تا سایز ۵۰'],
    images: ['/images/abaya-full.jpg', '/images/real/abaya-sanam.jpg'],
    createdAt: '2026-11-26',
    popularity: 94,
  },
  {
    id: 'mat-vest-noor',
    title: 'وست سوزن‌دوزی مجلسی «نور»',
    subtitle: 'گلدوزی ظریف طلایی و کرم روی زمینه مشکی مخملی',
    categorySlug: 'silk-shawls',
    price: 2980000,
    badge: 'جدید',
    fabric: 'لنین ضخیم و سوزن‌دوزی پرکار طلایی',
    fabricGroup: 'modal',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۸)'],
    colors: [
      { name: 'مشکی / طلایی کرم', hex: '#1C1620', family: 'black', image: '/images/real/vest-noor.jpg' },
    ],
    stock: 6,
    rating: 4.9,
    reviewCount: 22,
    description:
      'وست سوزن‌دوزی «نور» با نقوش متقارن طلایی و کرم، به‌راحتی روی پیراهن، شومیز الیزه یا استایل‌های مشکی ساده می‌نشیند و درخششی سنتی و مدرن خلق می‌کند.',
    careNote:
      'شست‌وشوی ملایم دستی با آب سرد و بدون سفیدکننده؛ اتو از پشت کار با پارچه محافظ.',
    tags: ['وست', 'سوزن‌دوزی', 'مجلسی', 'جدید'],
    images: ['/images/real/vest-noor.jpg', '/images/real/elise-collection.jpg'],
    createdAt: '2026-12-12',
    popularity: 95,
  },
  {
    id: 'mat-vest-bahar',
    title: 'وست سوزن‌دوزی بلند «بهار»',
    subtitle: 'گل‌دوزی رنگارنگ ظریف با حاشیه هندسی پایین دامن',
    categorySlug: 'silk-shawls',
    price: 2650000,
    badge: 'جدید',
    fabric: 'لنین درجه‌یک تماماً سوزن‌دوزی‌شده',
    fabricGroup: 'modal',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۶)', 'سایز ۳ (۴۸–۵۰)'],
    colors: [
      { name: 'کرم استخوانی / گلدار', hex: '#EFE9DD', family: 'ivory', image: '/images/real/vest-bahar.jpg' },
    ],
    stock: 8,
    rating: 4.9,
    reviewCount: 31,
    description:
      'وست «بهار» با سوزن‌دوزی رنگارنگ و چشم‌نواز و حاشیه بافت‌دار، بهار را به استایل پاییزی و بهاری شما می‌آورد. امکان سفارش شومیز کرپ الیزه ست همراه آن نیز وجود دارد.',
    careNote:
      'با آب سرد و شوینده ملایم به‌صورت مجزا شسته شود.',
    tags: ['وست بهار', 'سوزن‌دوزی', 'شومیز ست'],
    images: ['/images/real/vest-bahar.jpg', '/images/real/shomiz-vest-set.jpg'],
    createdAt: '2026-12-11',
    popularity: 93,
  },
  {
    id: 'mat-set-elise',
    title: 'کالکشن ست وست سوزن‌دوزی و شومیز الیزه',
    subtitle: '۶ رنگ‌بندی خاص با نواردوزی کرم روی شومیز',
    categorySlug: 'manto-sets',
    price: 3850000,
    badge: 'پرفروش',
    fabric: 'شومیز کرپ الیزه + وست تماماً سوزن‌دوزی',
    fabricGroup: 'crepe',
    sizes: ['سایز ۱ (۳۸–۴۰)', 'سایز ۲ (۴۲–۴۴)', 'سایز ۳ (۴۶–۴۸)'],
    colors: [
      { name: 'سبز یشمی', hex: '#1E463F', family: 'lilac', image: '/images/real/elise-collection.jpg' },
      { name: 'سرمه‌ای', hex: '#1D2948', family: 'plum', image: '/images/real/set-pine-green.jpg' },
      { name: 'کرم نسکافه‌ای', hex: '#D8C2AA', family: 'champagne', image: '/images/real/vest-bahar.jpg' },
      { name: 'مشکی', hex: '#1C1620', family: 'black', image: '/images/real/vest-noor.jpg' },
    ],
    stock: 10,
    rating: 5.0,
    reviewCount: 41,
    description:
      'کالکشن پرطرفدار ست دو‌تکه وست سوزن‌دوزی و شومیز کرپ الیزه متینا حجاب؛ در ۶ رنگ جذاب سبز یشمی، سرمه‌ای، صورتی چرک، نسکافه‌ای، کرم و مشکی با دوخت دقیق کارگاهی.',
    careNote:
      'شست‌وشوی ملایم با آب ۳۰ درجه؛ از خشک‌کن دور بالا استفاده نشود.',
    tags: ['ست', 'شومیز الیزه', 'وست سوزن‌دوزی', 'عید'],
    images: ['/images/real/elise-collection.jpg', '/images/real/set-pine-green.jpg'],
    createdAt: '2026-12-08',
    popularity: 97,
  },
  {
    id: 'mat-set-pine',
    title: 'ست وست و شومیز سبز کاجی',
    subtitle: 'شومیز الیزه مغزی‌دوزی + وست گل‌دار مشکی',
    categorySlug: 'manto-sets',
    price: 3680000,
    badge: 'جدید',
    fabric: 'کرپ الیزه لطیف + وست سوزن‌دوزی',
    fabricGroup: 'crepe',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۸)'],
    colors: [
      { name: 'سبز کاجی / مشکی گلدار', hex: '#1D3E3A', family: 'plum', image: '/images/real/set-pine-green.jpg' },
    ],
    stock: 6,
    rating: 4.8,
    reviewCount: 18,
    description:
      'ترکیب چشم‌نواز شومیز سبز کاجی با مغزی‌دوزی کرم ظریف و وست سوزن‌دوزی گل‌ریز روی زمینه مشکی؛ مناسب مهمانی‌های رسمی، دورهمی‌ها و استایل عیدانه.',
    careNote:
      'شست‌وشوی ملایم دستی یا برنامه‌ی مخصوص لباس‌های حساس.',
    tags: ['ست', 'مجلسی', 'سبز کاجی'],
    images: ['/images/real/set-pine-green.jpg', '/images/real/elise-collection.jpg'],
    createdAt: '2026-12-06',
    popularity: 89,
  },
  {
    id: 'mat-set-yalda',
    title: 'ست وست و شومیز ویژه «یلدا»',
    subtitle: 'تماماً سوزن‌دوزی با شومیز الیزه هم‌ست',
    categorySlug: 'manto-sets',
    price: 3590000,
    badge: 'پرفروش',
    fabric: 'کرپ الیزه + وست تماماً سوزن‌دوزی',
    fabricGroup: 'crepe',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۸)'],
    colors: [
      { name: 'سبز جنگلی / اناری', hex: '#1C3E35', family: 'plum', image: '/images/real/set-yalda-green.jpg' },
    ],
    stock: 5,
    rating: 4.9,
    reviewCount: 27,
    description:
      'یکی از پرفروش‌ترین ست‌های شب یلدا و مهمانی‌های فصل سرد؛ وست تماماً سوزن‌دوزی با رنگ‌بندی شاد در کنار شومیز الیزه نرم و خوش‌فرم.',
    careNote:
      'با آب سرد شسته شود و در سایه خشک گردد.',
    tags: ['یلدا', 'ست', 'سوزن‌دوزی'],
    images: ['/images/real/set-yalda-green.jpg', '/images/real/set-pine-green.jpg'],
    createdAt: '2026-12-04',
    popularity: 92,
  },
  {
    id: 'mat-set-mazrati',
    title: 'ست شومیز مازراتی و وست لنین سوزن‌دوزی',
    subtitle: 'قابل سفارش به‌صورت جداگانه · سایز ۴۰ تا ۴۸',
    categorySlug: 'manto-sets',
    price: 3290000,
    badge: null,
    fabric: 'شومیز مازراتی سفید + وست لنین سوزن‌دوزی',
    fabricGroup: 'modal',
    sizes: ['سایز ۴۰–۴۲', 'سایز ۴۴–۴۶', 'سایز ۴۸'],
    colors: [
      { name: 'کرم / سفید', hex: '#EFE9DD', family: 'ivory', image: '/images/real/shomiz-vest-set.jpg' },
    ],
    stock: 11,
    rating: 4.9,
    reviewCount: 52,
    description:
      'ست خاطره‌انگیز و پرفروش متینا حجاب؛ شومیز سفید مازراتی خنک همراه با وست لنین سوزن‌دوزی با گل‌های ظریف سرخ، که هم به‌صورت ست و هم جداگانه قابل سفارش است.',
    careNote:
      'شست‌وشوی ملایم دستی در دمای زیر ۳۰ درجه.',
    tags: ['شومیز مازراتی', 'وست لنین', 'عیدانه'],
    images: ['/images/real/shomiz-vest-set.jpg', '/images/real/vest-bahar.jpg'],
    createdAt: '2026-03-03',
    popularity: 91,
  },
  {
    id: 'mat-mnt-papion',
    title: 'مانتو گلدوزی «پاپیون» (شارژ مجدد)',
    subtitle: 'کرپ مازراتی با گلدوزی پاپیون طلایی روی آستین',
    categorySlug: 'satin-scarves',
    price: 2780000,
    badge: 'پرفروش',
    fabric: 'کرپ مازراتی درجه‌یک بدون آبرفت',
    fabricGroup: 'crepe',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۶)', 'سایز ۳ (۴۸–۵۰)'],
    colors: [
      { name: 'شکلاتی', hex: '#4B3630', family: 'champagne', image: '/images/real/manto-papion-hq.jpg' },
      { name: 'مشکی کلاسیک', hex: '#1C1620', family: 'black', image: '/images/real/manto-papion-hq.jpg' },
      { name: 'سرمه‌ای', hex: '#1E2845', family: 'plum', image: '/images/real/manto-papion-hq.jpg' },
    ],
    stock: 8,
    rating: 4.9,
    reviewCount: 44,
    description:
      'مانتو پاپیون که با استقبال بی‌نظیر شما به شارژ مجدد رسید؛ یقه پیراهنی مرتب، دکمه‌های هم‌رنگ و گلدوزی ظریف پاپیون‌های طلایی روی آستین‌ها.',
    careNote:
      'با برنامه‌ی ملایم ماشین لباس‌شویی در دمای ۳۰ درجه شسته شود.',
    tags: ['مانتو پاپیون', 'مازراتی', 'گلدوزی', 'شارژ مجدد'],
    images: ['/images/real/manto-papion-hq.jpg'],
    createdAt: '2026-12-14',
    popularity: 96,
  },
  {
    id: 'mat-mnt-taranom',
    title: 'مانتو پاییزه زیرچادری «ترنم»',
    subtitle: 'رکورددار فروش هرساله متینا · قد قابل تغییر',
    categorySlug: 'satin-scarves',
    price: 2450000,
    badge: 'پرفروش',
    fabric: 'کرپ مازراتی پاییزه نرم و ضدچروک',
    fabricGroup: 'crepe',
    sizes: ['سایز ۳۸–۴۲', 'سایز ۴۴–۴۶', 'سایز ۴۸–۵۰'],
    colors: [
      { name: 'آلویی دودی', hex: '#4A235A', family: 'plum', image: '/images/hero-portrait.jpg' },
      { name: 'مشکی کلاسیک', hex: '#1C1620', family: 'black', image: '/images/real/abaya-sanam.jpg' },
    ],
    stock: 12,
    rating: 4.9,
    reviewCount: 63,
    description:
      'مانتویی که هر سال رکورد فروش کارگاه متینا حجاب را می‌شکند! طراحی‌شده برای استایل راحت زیر چادر با امکان تغییر قد به سفارش شما.',
    careNote:
      'شست‌وشوی ملایم با آب سرد؛ بدون نیاز به اتوی سنگین.',
    tags: ['مانتو ترنم', 'زیرچادری', 'قد قابل تغییر'],
    images: ['/images/hero-portrait.jpg', '/images/real/manto-papion-hq.jpg'],
    createdAt: '2026-12-15',
    popularity: 95,
  },
  {
    id: 'mat-win-coat',
    title: 'پالتو زمستانه بلند متینا (خرید اسنپ‌پی)',
    subtitle: 'امکان خرید ۴ قسطی زیر ۴ میلیون تومان با اسنپ‌پی',
    categorySlug: 'maghnaeh-underscarf',
    price: 3890000,
    badge: 'جدید',
    fabric: 'فوتر درجه‌یک گرم و بدون پرزدهی',
    fabricGroup: 'metal',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۶)', 'سایز ۳ (۴۸–۵۰)'],
    colors: [
      { name: 'سرمه‌ای / مشکی', hex: '#1C1C28', family: 'black', image: '/images/real/winter-coat-snapp.jpg' },
    ],
    stock: 6,
    rating: 4.8,
    reviewCount: 17,
    description:
      'پالتوی زمستانه کلاسیک متینا با جیب‌های کاربردی، ایستایی شیک و گرم؛ با فعال‌شدن اسنپ‌پی متینا حجاب می‌توانید این پالتو را در ۴ قسط تهیه کنید.',
    careNote:
      'ترجیحاً خشکشویی شود و با چوب‌لباسی پهن نگهداری گردد.',
    tags: ['پالتو', 'زمستانه', 'فوتر', 'اسنپ‌پی'],
    images: ['/images/real/winter-coat-snapp.jpg', '/images/real/winter-foter.jpg'],
    createdAt: '2026-12-07',
    popularity: 88,
  },
  {
    id: 'mat-win-foter',
    title: 'پالتو فوتر خوش‌فرم زمستانه متینا',
    subtitle: 'گرم، سبک و خوش‌قیمت · تعداد محدود',
    categorySlug: 'maghnaeh-underscarf',
    price: 2950000,
    compareAtPrice: 3450000,
    badge: 'تخفیف',
    fabric: 'فوتر بافت متراکم و گرم',
    fabricGroup: 'metal',
    sizes: ['سایز ۱ (۳۸–۴۲)', 'سایز ۲ (۴۴–۴۶)'],
    colors: [
      { name: 'کرم استخوانی', hex: '#ECE5D8', family: 'ivory', image: '/images/real/winter-foter.jpg' },
      { name: 'مشکی کلاسیک', hex: '#1C1620', family: 'black', image: '/images/real/winter-coat-snapp.jpg' },
    ],
    stock: 4,
    rating: 4.8,
    reviewCount: 14,
    description:
      'یکی از خوش‌قیمت‌ترین پالتوهای فوتر زمستانه متینا با برش ساده و قابل ست‌کردن با شال‌های بافت و روسری‌های پاییزی.',
    careNote:
      'خشکشویی توصیه می‌شود؛ دور از رطوبت نگهداری شود.',
    tags: ['پالتو فوتر', 'تخفیف', 'زمستانه'],
    images: ['/images/real/winter-foter.jpg', '/images/real/winter-coat-snapp.jpg'],
    createdAt: '2026-12-05',
    popularity: 86,
  },
  {
    id: 'mat-shl-amethyst',
    title: 'شال تمام‌ابریشم آمیتیست (هماهنگ با عبا)',
    subtitle: 'ایستایی عالی روی سر بدون سر خوردن · قواره بلند',
    categorySlug: 'accessories',
    price: 1680000,
    badge: 'جدید',
    fabric: 'ابریشم توییل نیم‌مات با دوردوزی تمیز',
    fabricGroup: 'silk',
    sizes: ['فری‌سایز (۷۵×۲۱۰)'],
    colors: [
      { name: 'آمتیست رویال', hex: '#4A235A', family: 'plum', image: '/images/scarf-amethyst.jpg' },
      { name: 'یاسی دودی', hex: '#B399BE', family: 'lilac', image: '/images/scarf-lilac.jpg' },
      { name: 'عاجی مرواریدی', hex: '#F0EAE0', family: 'ivory', image: '/images/scarf-ivory.jpg' },
    ],
    stock: 14,
    rating: 4.9,
    reviewCount: 33,
    description:
      'شال ابریشمی با رنگ‌های امضای متینا حجاب؛ مکمل بی‌نقص برای عباهای مشکی صنم، ژاکارد و الورا.',
    careNote:
      'شست‌وشوی دستی با آب سرد و شوینده ملایم مخصوص ابریشم.',
    tags: ['شال', 'ابریشم', 'آمتیست', 'یاسی'],
    images: ['/images/scarf-amethyst.jpg', '/images/scarves-trio.jpg'],
    createdAt: '2026-12-01',
    popularity: 90,
  },
  {
    id: 'mat-acc-pearl',
    title: 'روسری ساتن مرواریددوز مجلسی',
    subtitle: 'مناسب ضیافت و هماهنگ با عباهای کارگاه متینا',
    categorySlug: 'accessories',
    price: 1490000,
    badge: null,
    fabric: 'ساتن ابریشم لطیف با لبه‌دوزی مرواریدی',
    fabricGroup: 'silk',
    sizes: ['قواره ۱۴۰×۱۴۰'],
    colors: [
      { name: 'شامپاینی عاجی', hex: '#D8C3A5', family: 'champagne', image: '/images/lookbook-pearl-shawl.jpg' },
      { name: 'یاسی روشن', hex: '#B399BE', family: 'lilac', image: '/images/scarf-lilac.jpg' },
    ],
    stock: 9,
    rating: 4.8,
    reviewCount: 21,
    description:
      'درخشش نرم ساتن در کنار مرواریددوزی ظریف، ظاهری خاص و آراسته برای مراسم رسمی و عروسی‌ها می‌سازد.',
    careNote:
      'ترجیحاً خشکشویی شود و با دمای پایین از پشت اتو گردد.',
    tags: ['روسری', 'مروارید', 'مجلسی'],
    images: ['/images/lookbook-pearl-shawl.jpg', '/images/scarf-ivory.jpg'],
    createdAt: '2026-11-18',
    popularity: 84,
  },
];

export const TRUST_PILLARS = [
  {
    title: 'تولید مستقیم کارگاهی',
    description: 'طراحی و دوخت توسط دو خواهر کارآفرین در کارگاه اختصاصی متینا حجاب.',
    icon: 'sparkles',
  },
  {
    title: 'خرید قسطی با اسنپ‌پی',
    description: 'امکان پرداخت در ۴ قسط بدون دغدغه برای تمامی سفارش‌های فصل.',
    icon: 'gift',
  },
  {
    title: 'ارسال به کل کشور',
    description: 'ارسال ایمن و پیگیری‌شده به سراسر ایران + خرید حضوری شعبه کرمان.',
    icon: 'truck',
  },
  {
    title: 'شرایط شفاف تعویض',
    description: 'راهنمای دقیق سایزبندی و امکان تعویض مطابق قوانین متینا حجاب.',
    icon: 'refresh',
  },
] as const;

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'فاطمه مرادی',
    city: 'کرمان',
    date: 'آذر ۱۴۰۵',
    rating: 5,
    productId: 'mat-aba-sanam',
    productTitle: 'عبای مجلسی «صنم» با مچ گلدوزی',
    image: '/images/real/abaya-sanam.jpg',
    comment:
      'از شعبه کرمان خرید حضوری داشتم؛ ایستایی کرپ الیزه و گلدوزی سرآستین عبا صنم واقعاً بی‌نظیره. برخورد صمیمی و باحوصله بچه‌های مجموعه هم عالی بود.',
  },
  {
    id: 'rev-2',
    name: 'زهرا حسینی',
    city: 'تهران',
    date: 'آبان ۱۴۰۵',
    rating: 5,
    productId: 'mat-set-elise',
    productTitle: 'کالکشن ست وست سوزن‌دوزی و شومیز الیزه',
    image: '/images/real/elise-collection.jpg',
    comment:
      'ست سبز یشمی رو سفارش دادم، دوختش بسیار تمیز و دقیقاً مثل عکس‌های پیج بود. خیلی خوشحالم از این دو خواهر کارآفرین خرید کردم.',
  },
  {
    id: 'rev-3',
    name: 'مریم اکبری',
    city: 'شیراز',
    date: 'آبان ۱۴۰۵',
    rating: 5,
    productId: 'mat-mnt-papion',
    productTitle: 'مانتو گلدوزی «پاپیون»',
    image: '/images/real/manto-papion-hq.jpg',
    comment:
      'رنگ شکلاتی مانتو پاپیون فوق‌العاده شیکه و گلدوزی پاپیون‌های طلایی روی آستینش خیلی ظریفه. ارسال به شیراز هم سریع و منظم انجام شد.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'چگونه می‌توانم سفارش خود را ثبت کنم؟',
    answer:
      'علاوه بر ثبت سفارش آنلاین در همین وب‌سایت، می‌توانید از طریق دایرکت اینستاگرام @matina.hijab و پیام‌رسان‌های ایتا و بله هم با مشاوران فروش متینا حجاب در ارتباط باشید.',
  },
  {
    question: 'آیا امکان خرید قسطی وجود دارد؟',
    answer:
      'بله! اسنپ‌پی متینا حجاب فعال شده و می‌توانید سفارش‌های خود را در ۴ قسط راحت پرداخت کنید.',
  },
  {
    question: 'آدرس و ساعات کاری شعبه حضوری کجاست؟',
    answer:
      'شعبه حضوری متینا حجاب در کرمان، بلوار امام حسن مجتبی (ع)، بعد از دانشکده الزهرا، نبش امام حسن مجتبی (ع) ۲۲ قرار دارد. ساعات کاری: صبح‌ها ۹:۳۰ تا ۱۲:۳۰ و عصرها ۱۶:۰۰ تا ۲۰:۰۰.',
  },
  {
    question: 'ارسال به شهرهای دیگر چگونه انجام می‌شود؟',
    answer:
      'ارسال به کل کشور انجام می‌شود و پس از آماده‌سازی در کارگاه کرمان، کد رهگیری برای شما ارسال خواهد شد.',
  },
  {
    question: 'چگونه سایز مناسب عبا و مانتو را انتخاب کنم؟',
    answer:
      'بسیاری از مدل‌های متینا حجاب از سایز ۳۸ تا ۵۰ موجود هستند و در مدل‌هایی مثل مانتو ترنم امکان تغییر قد نیز وجود دارد. جدول راهنمای سایز در صفحه هر محصول قرار دارد.',
  },
];

export const SEED_ORDERS: OrderRecord[] = [
  {
    trackingCode: 'MTN-48215',
    createdAt: '۱۴۰۵/۰۹/۲۲',
    status: 'shipped',
    customer: {
      fullName: 'فاطمه مرادی',
      phone: '09123456789',
      province: 'کرمان',
      city: 'کرمان',
      address: 'بلوار امام حسن مجتبی، کوچه ۲۲',
    },
    shippingMethod: 'pishtaz',
    paymentMethod: 'online',
    items: [
      {
        title: 'عبای مجلسی «صنم» با مچ گلدوزی',
        colorName: 'مشکی / گلدوزی طلاکوب',
        size: 'قد ۱۴۰',
        quantity: 1,
        unitPrice: 3490000,
        image: '/images/real/abaya-sanam.jpg',
      },
    ],
    giftWrap: false,
    subtotal: 3490000,
    discountAmount: 0,
    shippingFee: 0,
    giftWrapFee: 0,
    total: 3490000,
  },
];

export const FOOTER_INFO = {
  boutiqueTitle: 'شعبه حضوری متینا حجاب — کرمان',
  address: 'کرمان، بلوار امام حسن مجتبی (ع)، بعد از دانشکده الزهرا، نبش امام حسن مجتبی (ع) ۲۲',
  phone: '034-00000000',
  phoneFa: 'ثبت سفارش: دایرکت اینستاگرام، ایتا و بله',
  whatsapp: 'eitaa.com/matina_hijab',
  email: 'matina.hijab',
  instagram: '@matina.hijab',
  workingHours: 'صبح‌ها: ۹:۳۰ تا ۱۲:۳۰ | عصرها: ۱۶:۰۰ تا ۲۰:۰۰',
  copyright: '© ۱۴۰۵ متینا حجاب (@matina.hijab). تمامی حقوق محفوظ است.',
};
