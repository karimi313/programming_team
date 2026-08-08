/**
* پاسخ‌های چت‌بات به تفکیک زبان
*/
const chatbotResponses = {
  fa: {
    'سلام|هی|درود|سلامت': 'سلام! 👋 خوش آمدید به سایت تیم برنامه‌نویسی. چطور می‌تونم کمک‌تون کنم؟',
    'پروژه|پروژه‌ها|نمونه کار': 'ما پروژه‌های متنوعی در React، Node.js، و ... داریم. برای مشاهده به صفحه پروژه‌ها برید.',
    'خدمات|خدمات ما|چه خدماتی': 'خدمات ما شامل: توسعه وب، مشاوره فنی، آموزش برنامه‌نویسی و پشتیبانی پروژه‌های نرم‌افزاری است.',
    'تماس|ارتباط|راه ارتباطی': 'برای ارتباط با ما از بخش چت تیمی یا از طریق ایمیل support@example.com استفاده کنید.',
    'اعضا|تیم|برنامه‌نویس': 'تیم ما متشکل از برنامه‌نویسان حرفه‌ای با تجربه‌های مختلف در زمینه‌های گوناگون است.',
    'رتبه|لیدر|امتیاز': 'سیستم رتبه‌بندی بر اساس تعداد پروژه‌ها، کیفیت کار و فعالیت اعضا محاسبه می‌شود.',
    'ورود|ثبت‌نام|اکانت': 'برای ورود یا ثبت‌نام به سایت، از دکمه‌های ورود و ثبت‌نام در بالای صفحه استفاده کنید.',
    'قیمت|هزینه|پرداخت': 'اطلاعات قیمت‌گذاری و هزینه‌ها در بخش خدمات قابل مشاهده است.',
    'مدرن|تکنولوژی|ابزار': 'ما از مدرن‌ترین تکنولوژی‌ها مانند React، Node.js، MongoDB و Express استفاده می‌کنیم.',
    'default': 'متوجه نشدم 😅 لطفاً سوالتان را واضح‌تر بپرسید یا از بخش راهنما استفاده کنید.',
  },
  en: {
    'hello|hi|hey|greetings': 'Hello! 👋 Welcome to the Programming Team site. How can I help you?',
    'project|projects|portfolio': 'We have various projects in React, Node.js, and more. Visit the Projects page.',
    'services|what services': 'Our services: web development, technical consulting, programming training, and software project support.',
    'contact|reach|connect': 'Use the Team Chat section or email us at support@example.com to reach us.',
    'members|team|developer': 'Our team consists of professional programmers with various experiences in different fields.',
    'leader|ranking|score': 'The ranking system is calculated based on number of projects, work quality, and member activity.',
    'login|register|account': 'Use the Login and Register buttons in the navbar to access your account.',
    'price|cost|payment': 'Pricing information is available in the Services section.',
    'tech|technology|modern': 'We use modern technologies like React, Node.js, MongoDB, and Express.',
    'default': "I didn't understand 😅 Please ask your question more clearly or use the help section.",
  },
};

/**
* دریافت پاسخ چت‌بات بر اساس پیام و زبان
* @param {string} message - پیام کاربر
* @param {string} language - زبان ('fa' یا 'en')
* @returns {string} پاسخ مناسب
*/
exports.getChatbotResponse = (message, language = 'fa') => {
  const responses = chatbotResponses[language] || chatbotResponses.fa;
  const lowerMsg = message.toLowerCase().trim();

  // جستجوی کلیدواژه با اولویت طولانی‌ترین عبارت
  const sortedKeys = Object.keys(responses)
    .filter(key => key !== 'default')
    .sort((a, b) => b.split('|')[0].length - a.split('|')[0].length);

  for (const key of sortedKeys) {
    const keywords = key.split('|');
    if (keywords.some(kw => lowerMsg.includes(kw))) {
      return responses[key];
    }
  }

  return responses.default;
};

/**
* بررسی وجود کلیدواژه در پیام
*/
exports.hasKeyword = (message, keyword) => {
  return message.toLowerCase().includes(keyword.toLowerCase());
};
