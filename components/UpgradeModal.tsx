import React, { useState, useContext } from 'react';
import QRCode from 'react-qr-code';
import { AppContext } from '../context/AppContext';
import type { Language } from '../types';
import { useModalBehavior } from '../hooks/useModalBehavior';

const USDTLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png" alt="USDT" className={className} />
);

const BSCLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/smartchain/info/logo.png" alt="BSC" className={className} />
);

const TRXLogo = ({ className = "" }: { className?: string }) => (
  <img src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/tron/info/logo.png" alt="TRX" className={className} />
);

const TONLogo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 56 56" className={className} xmlns="http://www.w3.org/2000/svg">
    <path fill="#0098EA" d="M28,56c15.5,0,28-12.5,28-28S43.5,0,28,0S0,12.5,0,28S12.5,56,28,56z"/>
    <path fill="#FFFFFF" d="M37.6,15.6H18.4c-3.5,0-5.7,3.8-4,6.9l11.8,20.5c0.8,1.3,2.7,1.3,3.5,0l11.8-20.5 C43.3,19.4,41.1,15.6,37.6,15.6L37.6,15.6z M26.3,36.8l-2.6-5l-6.2-11.1c-0.4-0.7,0.1-1.6,1-1.6h7.8L26.3,36.8L26.3,36.8z M38.5,20.7l-6.2,11.1l-2.6,5V19.1h7.8C38.4,19.1,38.9,20,38.5,20.7z"/>
  </svg>
);

interface UpgradeTranslations {
  premiumBadge: string;
  upgradeTitle: string;
  upgradeSubtitle: string;
  selectPlan: string;
  monthly: string;
  perMonth: string;
  billedMonthly: string;
  lifetime: string;
  once: string;
  bestValue: string;
  payOnceForever: string;
  proFeaturesTitle: string;
  features: [string, string, string, string];
  paymentMethodTitle: string;
  binancePay: string;
  cryptoPay: string;
  continueToPay: string;
  secureEncryption: string;
  chooseNetwork: string;
  estArrival: string;
  depositUsdt: string;
  selectedPlan: string;
  monthlyPlanLabel: string;
  lifetimePlanLabel: string;
  networkLabel: string;
  depositAddress: string;
  uploadPaymentProof: string;
  binanceIdLabel: string;
  binanceInstruction: string;
  paymentProofTitle: string;
  paymentProofDesc: string;
  errName: string;
  errWhatsapp: string;
  errProofRequired: string;
  fullNameLabel: string;
  whatsappLabel: string;
  uploadScreenshotLabel: string;
  optionalTag: string;
  removeFile: string;
  chooseFile: string;
  fileHint: string;
  orDivider: string;
  transactionIdLabel: string;
  proofRequirementNote: string;
  processing: string;
  uploadBtn: string;
  welcomePro: string;
  subscriptionActive: string;
  closeLabel: string;
}

const UPGRADE_TEXT: Record<Language, UpgradeTranslations> = {
  en: {
    premiumBadge: 'Premium',
    upgradeTitle: 'Upgrade to Novafact Pro',
    upgradeSubtitle: 'Unlock premium features, remove all ads, and get unlimited access to all verified facts.',
    selectPlan: 'Select a Plan',
    monthly: 'Monthly',
    perMonth: '/mo',
    billedMonthly: 'Billed monthly. Cancel anytime.',
    lifetime: 'Lifetime',
    once: '/once',
    bestValue: 'BEST VALUE',
    payOnceForever: 'Pay once, enjoy forever.',
    proFeaturesTitle: 'Pro Features',
    features: ['Ad-free experience', 'Unlimited AI Research', 'Early access to new features', 'Priority support'],
    paymentMethodTitle: 'Payment Method',
    binancePay: 'Binance Pay',
    cryptoPay: 'Crypto Pay',
    continueToPay: 'Continue to Pay',
    secureEncryption: 'Secure 256-bit encryption',
    chooseNetwork: 'Choose Network',
    estArrival: 'Est. arrival 1 min',
    depositUsdt: 'Deposit USDT',
    selectedPlan: 'Selected Plan',
    monthlyPlanLabel: 'Monthly Plan',
    lifetimePlanLabel: 'Lifetime Plan',
    networkLabel: 'Network',
    depositAddress: 'Deposit Address',
    uploadPaymentProof: 'Upload Payment Proof',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: 'Please send the exact amount to this Binance Pay ID.',
    paymentProofTitle: 'Payment Proof',
    paymentProofDesc: 'Please provide your details and upload the payment proof so we can verify and activate your subscription.',
    errName: 'Please enter your name',
    errWhatsapp: 'Please enter your WhatsApp number',
    errProofRequired: 'Please provide either a transaction ID or a screenshot',
    fullNameLabel: 'Full Name',
    whatsappLabel: 'WhatsApp Number',
    uploadScreenshotLabel: 'Upload Screenshot',
    optionalTag: '(Optional)',
    removeFile: 'Remove file',
    chooseFile: 'Choose file',
    fileHint: 'PNG, JPG up to 5MB',
    orDivider: 'OR',
    transactionIdLabel: 'Transaction ID',
    proofRequirementNote: '* You must provide either a screenshot or a transaction ID to verify your payment.',
    processing: 'Processing...',
    uploadBtn: 'Upload',
    welcomePro: 'Welcome to Pro!',
    subscriptionActive: 'Your subscription is active. Enjoy an ad-free experience with exclusive features.',
    closeLabel: 'Close',
  },
  bn: {
    premiumBadge: 'প্রিমিয়াম',
    upgradeTitle: 'নভাফ্যাক্ট প্রো-তে আপগ্রেড করুন',
    upgradeSubtitle: 'সব প্রিমিয়াম ফিচার আনলক করুন, বিজ্ঞাপন সরান এবং যাচাইকৃত সব তথ্যে সীমাহীন অ্যাক্সেস পান।',
    selectPlan: 'প্ল্যান বেছে নিন',
    monthly: 'মাসিক',
    perMonth: '/মাস',
    billedMonthly: 'প্রতি মাসে বিল। যেকোনো সময় বাতিলযোগ্য।',
    lifetime: 'লাইফটাইম',
    once: '/এককালীন',
    bestValue: 'সেরা অফার',
    payOnceForever: 'একবার পেমেন্ট করুন, আজীবন উপভোগ করুন।',
    proFeaturesTitle: 'প্রো সুবিধাসমূহ',
    features: ['বিজ্ঞাপন-মুক্ত অভিজ্ঞতা', 'সীমাহীন এআই গবেষণা', 'নতুন ফিচারে অগ্রাধিকার অ্যাক্সেস', 'অগ্রাধিকার সাপোর্ট'],
    paymentMethodTitle: 'পেমেন্ট মাধ্যম',
    binancePay: 'বাইনান্স পে',
    cryptoPay: 'ক্রিপ্টো পে',
    continueToPay: 'পেমেন্ট করতে এগিয়ে যান',
    secureEncryption: 'নিরাপদ ২৫৬-বিট এনক্রিপশন',
    chooseNetwork: 'নেটওয়ার্ক বেছে নিন',
    estArrival: 'সম্ভাব্য সময় ১ মিনিট',
    depositUsdt: 'USDT ডিপোজিট করুন',
    selectedPlan: 'নির্বাচিত প্ল্যান',
    monthlyPlanLabel: 'মাসিক প্ল্যান',
    lifetimePlanLabel: 'লাইফটাইম প্ল্যান',
    networkLabel: 'নেটওয়ার্ক',
    depositAddress: 'ডিপোজিট ঠিকানা',
    uploadPaymentProof: 'পেমেন্টের প্রমাণ আপলোড করুন',
    binanceIdLabel: 'বাইনান্স পে আইডি',
    binanceInstruction: 'অনুগ্রহ করে এই বাইনান্স পে আইডিতে সঠিক পরিমাণ অর্থ পাঠান।',
    paymentProofTitle: 'পেমেন্টের প্রমাণ',
    paymentProofDesc: 'আপনার সাবস্ক্রিপশন যাচাই ও সক্রিয় করতে অনুগ্রহ করে তথ্য দিন এবং পেমেন্টের প্রমাণ আপলোড করুন।',
    errName: 'অনুগ্রহ করে আপনার নাম লিখুন',
    errWhatsapp: 'অনুগ্রহ করে আপনার হোয়াটসঅ্যাপ নম্বর দিন',
    errProofRequired: 'অনুগ্রহ করে ট্রানজেকশন আইডি অথবা স্ক্রিনশট দিন',
    fullNameLabel: 'পূর্ণ নাম',
    whatsappLabel: 'হোয়াটসঅ্যাপ নম্বর',
    uploadScreenshotLabel: 'স্ক্রিনশট আপলোড করুন',
    optionalTag: '(ঐচ্ছিক)',
    removeFile: 'ফাইল সরান',
    chooseFile: 'ফাইল বেছে নিন',
    fileHint: 'PNG, JPG সর্বোচ্চ ৫ মেগাবাইট',
    orDivider: 'অথবা',
    transactionIdLabel: 'ট্রানজেকশন আইডি',
    proofRequirementNote: '* পেমেন্ট যাচাইয়ের জন্য স্ক্রিনশট অথবা ট্রানজেকশন আইডি দিতে হবে।',
    processing: 'প্রক্রিয়া চলছে...',
    uploadBtn: 'আপলোড করুন',
    welcomePro: 'প্রো-তে স্বাগতম!',
    subscriptionActive: 'আপনার সাবস্ক্রিপশন সক্রিয় হয়েছে। বিজ্ঞাপন-মুক্ত ও বিশেষ ফিচারসমূহ উপভোগ করুন।',
    closeLabel: 'বন্ধ করুন',
  },
  ru: {
    premiumBadge: 'Премиум',
    upgradeTitle: 'Перейти на Novafact Pro',
    upgradeSubtitle: 'Откройте премиум-функции, уберите рекламу и получите безлимитный доступ ко всем фактам.',
    selectPlan: 'Выберите тариф',
    monthly: 'Ежемесячно',
    perMonth: '/мес',
    billedMonthly: 'Оплата раз в месяц. Отмена в любой момент.',
    lifetime: 'Навсегда',
    once: '/раз',
    bestValue: 'ЛУЧШАЯ ЦЕНА',
    payOnceForever: 'Заплатите один раз и пользуйтесь вечно.',
    proFeaturesTitle: 'Функции Pro',
    features: ['Без рекламы', 'Безлимитные AI-исследования', 'Ранний доступ к функциям', 'Приоритетная поддержка'],
    paymentMethodTitle: 'Способ оплаты',
    binancePay: 'Binance Pay',
    cryptoPay: 'Крипто-оплата',
    continueToPay: 'Перейти к оплате',
    secureEncryption: 'Защищённое 256-битное шифрование',
    chooseNetwork: 'Выберите сеть',
    estArrival: 'Время зачисления ~1 мин',
    depositUsdt: 'Внести USDT',
    selectedPlan: 'Выбранный тариф',
    monthlyPlanLabel: 'Месячный тариф',
    lifetimePlanLabel: 'Пожизненный тариф',
    networkLabel: 'Сеть',
    depositAddress: 'Адрес депозита',
    uploadPaymentProof: 'Загрузить подтверждение оплаты',
    binanceIdLabel: 'ID Binance Pay',
    binanceInstruction: 'Пожалуйста, отправьте точную сумму на этот Binance Pay ID.',
    paymentProofTitle: 'Подтверждение оплаты',
    paymentProofDesc: 'Укажите ваши данные и загрузите подтверждение платежа для активации подписки.',
    errName: 'Пожалуйста, введите ваше имя',
    errWhatsapp: 'Пожалуйста, введите ваш номер WhatsApp',
    errProofRequired: 'Укажите ID транзакции или прикрепите скриншот',
    fullNameLabel: 'Полное имя',
    whatsappLabel: 'Номер WhatsApp',
    uploadScreenshotLabel: 'Загрузить скриншот',
    optionalTag: '(Необязательно)',
    removeFile: 'Удалить файл',
    chooseFile: 'Выбрать файл',
    fileHint: 'PNG, JPG до 5 МБ',
    orDivider: 'ИЛИ',
    transactionIdLabel: 'ID транзакции',
    proofRequirementNote: '* Для проверки оплаты необходимо прикрепить скриншот или ID транзакции.',
    processing: 'Обработка...',
    uploadBtn: 'Отправить',
    welcomePro: 'Добро пожаловать в Pro!',
    subscriptionActive: 'Ваша подписка активна. Наслаждайтесь версией без рекламы и эксклюзивными функциями.',
    closeLabel: 'Закрыть',
  },
  es: {
    premiumBadge: 'Premium',
    upgradeTitle: 'Actualiza a Novafact Pro',
    upgradeSubtitle: 'Desbloquea funciones premium, elimina los anuncios y accede sin límites a todos los datos verificados.',
    selectPlan: 'Elige un plan',
    monthly: 'Mensual',
    perMonth: '/mes',
    billedMonthly: 'Facturación mensual. Cancela cuando quieras.',
    lifetime: 'De por vida',
    once: '/único',
    bestValue: 'MEJOR VALOR',
    payOnceForever: 'Paga una vez, disfrútalo para siempre.',
    proFeaturesTitle: 'Funciones Pro',
    features: ['Experiencia sin anuncios', 'Investigación IA ilimitada', 'Acceso anticipado a funciones', 'Soporte prioritario'],
    paymentMethodTitle: 'Método de pago',
    binancePay: 'Binance Pay',
    cryptoPay: 'Pago Cripto',
    continueToPay: 'Continuar al pago',
    secureEncryption: 'Cifrado seguro de 256 bits',
    chooseNetwork: 'Elegir red',
    estArrival: 'Llegada est. 1 min',
    depositUsdt: 'Depositar USDT',
    selectedPlan: 'Plan seleccionado',
    monthlyPlanLabel: 'Plan Mensual',
    lifetimePlanLabel: 'Plan de por vida',
    networkLabel: 'Red',
    depositAddress: 'Dirección de depósito',
    uploadPaymentProof: 'Subir comprobante de pago',
    binanceIdLabel: 'ID de Binance Pay',
    binanceInstruction: 'Envía el importe exacto a este ID de Binance Pay.',
    paymentProofTitle: 'Comprobante de pago',
    paymentProofDesc: 'Proporciona tus datos y sube el comprobante para verificar y activar tu suscripción.',
    errName: 'Por favor ingresa tu nombre',
    errWhatsapp: 'Por favor ingresa tu número de WhatsApp',
    errProofRequired: 'Proporciona un ID de transacción o una captura',
    fullNameLabel: 'Nombre completo',
    whatsappLabel: 'Número de WhatsApp',
    uploadScreenshotLabel: 'Subir captura',
    optionalTag: '(Opcional)',
    removeFile: 'Eliminar archivo',
    chooseFile: 'Elegir archivo',
    fileHint: 'PNG, JPG hasta 5MB',
    orDivider: 'O',
    transactionIdLabel: 'ID de transacción',
    proofRequirementNote: '* Debes proporcionar una captura o un ID de transacción para verificar tu pago.',
    processing: 'Procesando...',
    uploadBtn: 'Subir',
    welcomePro: '¡Bienvenido a Pro!',
    subscriptionActive: 'Tu suscripción está activa. Disfruta sin anuncios y con funciones exclusivas.',
    closeLabel: 'Cerrar',
  },
  zh: {
    premiumBadge: '高级版',
    upgradeTitle: '升级至 Novafact Pro',
    upgradeSubtitle: '解锁高级功能，移除所有广告，无限访问全部经过验证的知识内容。',
    selectPlan: '选择方案',
    monthly: '月付',
    perMonth: '/月',
    billedMonthly: '按月计费，随时取消。',
    lifetime: '终身版',
    once: '/一次性',
    bestValue: '超值推荐',
    payOnceForever: '一次付款，终身享用。',
    proFeaturesTitle: 'Pro 专属权益',
    features: ['无广告纯净体验', '无限 AI 深度研究', '抢先体验新功能', '优先客户支持'],
    paymentMethodTitle: '支付方式',
    binancePay: 'Binance Pay',
    cryptoPay: '加密货币支付',
    continueToPay: '继续支付',
    secureEncryption: '256 位安全加密',
    chooseNetwork: '选择网络',
    estArrival: '预计约 1 分钟到账',
    depositUsdt: '充值 USDT',
    selectedPlan: '已选方案',
    monthlyPlanLabel: '月付方案',
    lifetimePlanLabel: '终身方案',
    networkLabel: '网络',
    depositAddress: '充值地址',
    uploadPaymentProof: '上传付款凭证',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: '请向此 Binance Pay ID 转入准确金额。',
    paymentProofTitle: '付款凭证',
    paymentProofDesc: '请填写您的信息并上传付款凭证，以便我们核实并激活订阅。',
    errName: '请输入您的姓名',
    errWhatsapp: '请输入您的 WhatsApp 号码',
    errProofRequired: '请提供交易哈希/ID 或上传截图',
    fullNameLabel: '姓名',
    whatsappLabel: 'WhatsApp 号码',
    uploadScreenshotLabel: '上传截图',
    optionalTag: '（可选）',
    removeFile: '移除文件',
    chooseFile: '选择文件',
    fileHint: '支持 PNG, JPG，最大 5MB',
    orDivider: '或',
    transactionIdLabel: '交易 ID',
    proofRequirementNote: '* 您必须提供付款截图或交易 ID 才能完成验证。',
    processing: '处理中...',
    uploadBtn: '提交上传',
    welcomePro: '欢迎加入 Pro！',
    subscriptionActive: '您的订阅已激活，尽情享受无广告与专属高级功能。',
    closeLabel: '关闭',
  },
  hi: {
    premiumBadge: 'प्रीमियम',
    upgradeTitle: 'Novafact Pro में अपग्रेड करें',
    upgradeSubtitle: 'प्रीमियम फ़ीचर्स अनलॉक करें, सभी विज्ञापन हटाएँ और सत्यापित तथ्यों तक असीमित पहुँच पाएँ।',
    selectPlan: 'प्लान चुनें',
    monthly: 'मासिक',
    perMonth: '/माह',
    billedMonthly: 'मासिक बिलिंग। कभी भी रद्द करें।',
    lifetime: 'लाइफटाइम',
    once: '/एक बार',
    bestValue: 'सर्वोत्तम मूल्य',
    payOnceForever: 'एक बार भुगतान करें, हमेशा आनंद लें।',
    proFeaturesTitle: 'Pro विशेषताएँ',
    features: ['विज्ञापन-मुक्त अनुभव', 'असीमित AI रिसर्च', 'नए फ़ीचर्स तक पहले पहुँच', 'प्राथमिकता सहायता'],
    paymentMethodTitle: 'भुगतान का तरीका',
    binancePay: 'Binance Pay',
    cryptoPay: 'क्रिप्टो पे',
    continueToPay: 'भुगतान के लिए आगे बढ़ें',
    secureEncryption: 'सुरक्षित 256-बिट एन्क्रिप्शन',
    chooseNetwork: 'नेटवर्क चुनें',
    estArrival: 'अनुमानित समय 1 मिनट',
    depositUsdt: 'USDT जमा करें',
    selectedPlan: 'चयनित प्लान',
    monthlyPlanLabel: 'मासिक प्लान',
    lifetimePlanLabel: 'लाइफटाइम प्लान',
    networkLabel: 'नेटवर्क',
    depositAddress: 'डिपॉज़िट पता',
    uploadPaymentProof: 'भुगतान प्रमाण अपलोड करें',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: 'कृपया इस Binance Pay ID पर सटीक राशि भेजें।',
    paymentProofTitle: 'भुगतान प्रमाण',
    paymentProofDesc: 'कृपया अपना विवरण दें और भुगतान प्रमाण अपलोड करें ताकि हम आपकी सदस्यता सक्रिय कर सकें।',
    errName: 'कृपया अपना नाम दर्ज करें',
    errWhatsapp: 'कृपया अपना WhatsApp नंबर दर्ज करें',
    errProofRequired: 'कृपया ट्रांज़ैक्शन ID या स्क्रीनशॉट प्रदान करें',
    fullNameLabel: 'पूरा नाम',
    whatsappLabel: 'WhatsApp नंबर',
    uploadScreenshotLabel: 'स्क्रीनशॉट अपलोड करें',
    optionalTag: '(वैकल्पिक)',
    removeFile: 'फ़ाइल हटाएँ',
    chooseFile: 'फ़ाइल चुनें',
    fileHint: 'PNG, JPG अधिकतम 5MB',
    orDivider: 'या',
    transactionIdLabel: 'ट्रांज़ैक्शन ID',
    proofRequirementNote: '* भुगतान सत्यापित करने के लिए स्क्रीनशॉट या ट्रांज़ैक्शन ID देना आवश्यक है।',
    processing: 'प्रोसेस हो रहा है...',
    uploadBtn: 'अपलोड करें',
    welcomePro: 'Pro में आपका स्वागत है!',
    subscriptionActive: 'आपकी सदस्यता सक्रिय हो गई है। विज्ञापन-मुक्त अनुभव और विशेष फ़ीचर्स का आनंद लें।',
    closeLabel: 'बंद करें',
  },
  ar: {
    premiumBadge: 'بريميوم',
    upgradeTitle: 'الترقية إلى Novafact Pro',
    upgradeSubtitle: 'افتح الميزات الحصرية، أزل جميع الإعلانات، واحصل على وصول غير محدود لجميع الحقائق الموثقة.',
    selectPlan: 'اختر خطة',
    monthly: 'شهري',
    perMonth: '/شهر',
    billedMonthly: 'فوترة شهرية. يمكنك الإلغاء في أي وقت.',
    lifetime: 'مدى الحياة',
    once: '/مرة واحدة',
    bestValue: 'أفضل قيمة',
    payOnceForever: 'ادفع مرة واحدة واستمتع للأبد.',
    proFeaturesTitle: 'ميزات Pro',
    features: ['تجربة خالية من الإعلانات', 'بحث ذكي غير محدود بالذكاء الاصطناعي', 'وصول مبكر للميزات الجديدة', 'دعم ذو أولوية'],
    paymentMethodTitle: 'طريقة الدفع',
    binancePay: 'Binance Pay',
    cryptoPay: 'دفع بالعملات الرقمية',
    continueToPay: 'المتابعة للدفع',
    secureEncryption: 'تشفير آمن 256-بت',
    chooseNetwork: 'اختر الشبكة',
    estArrival: 'الوقت المتوقع للوصول: دقيقة واحدة',
    depositUsdt: 'إيداع USDT',
    selectedPlan: 'الخطة المختارة',
    monthlyPlanLabel: 'الخطة الشهرية',
    lifetimePlanLabel: 'خطة مدى الحياة',
    networkLabel: 'الشبكة',
    depositAddress: 'عنوان الإيداع',
    uploadPaymentProof: 'رفع إثبات الدفع',
    binanceIdLabel: 'معرّف Binance Pay',
    binanceInstruction: 'يرجى إرسال المبلغ الدقيق إلى معرّف Binance Pay هذا.',
    paymentProofTitle: 'إثبات الدفع',
    paymentProofDesc: 'يرجى إدخال بياناتك ورفع إثبات الدفع للتحقق من اشتراكك وتفعيله.',
    errName: 'يرجى إدخال اسمك',
    errWhatsapp: 'يرجى إدخال رقم الواتساب الخاص بك',
    errProofRequired: 'يرجى تقديم معرّف المعاملة أو لقطة شاشة',
    fullNameLabel: 'الاسم الكامل',
    whatsappLabel: 'رقم الواتساب',
    uploadScreenshotLabel: 'رفع لقطة شاشة',
    optionalTag: '(اختياري)',
    removeFile: 'إزالة الملف',
    chooseFile: 'اختر ملفاً',
    fileHint: 'PNG, JPG حتى 5 ميجابايت',
    orDivider: 'أو',
    transactionIdLabel: 'معرّف المعاملة',
    proofRequirementNote: '* يجب تقديم لقطة شاشة أو معرّف المعاملة للتحقق من الدفع.',
    processing: 'جارٍ المعالجة...',
    uploadBtn: 'رفع',
    welcomePro: 'مرحباً بك في Pro!',
    subscriptionActive: 'اشتراكك نشط الآن. استمتع بتجربة خالية من الإعلانات وميزات حصرية.',
    closeLabel: 'إغلاق',
  },
  fr: {
    premiumBadge: 'Premium',
    upgradeTitle: 'Passer à Novafact Pro',
    upgradeSubtitle: 'Débloquez les fonctionnalités premium, supprimez les publicités et accédez sans limite aux faits vérifiés.',
    selectPlan: 'Choisir une offre',
    monthly: 'Mensuel',
    perMonth: '/mois',
    billedMonthly: 'Facturé chaque mois. Annulable à tout moment.',
    lifetime: 'À vie',
    once: '/unique',
    bestValue: 'MEILLEURE OFFRE',
    payOnceForever: 'Payez une fois, profitez-en pour toujours.',
    proFeaturesTitle: 'Avantages Pro',
    features: ['Expérience sans publicité', 'Recherche IA illimitée', 'Accès anticipé aux nouveautés', 'Support prioritaire'],
    paymentMethodTitle: 'Mode de paiement',
    binancePay: 'Binance Pay',
    cryptoPay: 'Paiement Crypto',
    continueToPay: 'Continuer vers le paiement',
    secureEncryption: 'Chiffrement sécurisé 256 bits',
    chooseNetwork: 'Choisir le réseau',
    estArrival: 'Arrivée est. 1 min',
    depositUsdt: 'Déposer des USDT',
    selectedPlan: 'Offre sélectionnée',
    monthlyPlanLabel: 'Offre Mensuelle',
    lifetimePlanLabel: 'Offre À vie',
    networkLabel: 'Réseau',
    depositAddress: 'Adresse de dépôt',
    uploadPaymentProof: 'Envoyer la preuve de paiement',
    binanceIdLabel: 'ID Binance Pay',
    binanceInstruction: 'Veuillez envoyer le montant exact à cet identifiant Binance Pay.',
    paymentProofTitle: 'Preuve de paiement',
    paymentProofDesc: 'Renseignez vos informations et téléversez votre justificatif afin d’activer votre abonnement.',
    errName: 'Veuillez saisir votre nom',
    errWhatsapp: 'Veuillez saisir votre numéro WhatsApp',
    errProofRequired: 'Veuillez fournir un ID de transaction ou une capture d’écran',
    fullNameLabel: 'Nom complet',
    whatsappLabel: 'Numéro WhatsApp',
    uploadScreenshotLabel: 'Téléverser une capture',
    optionalTag: '(Optionnel)',
    removeFile: 'Supprimer le fichier',
    chooseFile: 'Choisir un fichier',
    fileHint: 'PNG, JPG jusqu’à 5 Mo',
    orDivider: 'OU',
    transactionIdLabel: 'ID de transaction',
    proofRequirementNote: '* Vous devez fournir une capture d’écran ou un ID de transaction pour vérifier le paiement.',
    processing: 'Traitement...',
    uploadBtn: 'Envoyer',
    welcomePro: 'Bienvenue dans Pro !',
    subscriptionActive: 'Votre abonnement est actif. Profitez d’une expérience sans publicité avec des fonctions exclusives.',
    closeLabel: 'Fermer',
  },
  pt: {
    premiumBadge: 'Premium',
    upgradeTitle: 'Atualize para o Novafact Pro',
    upgradeSubtitle: 'Desbloqueie recursos premium, remova todos os anúncios e tenha acesso ilimitado aos fatos verificados.',
    selectPlan: 'Escolha um plano',
    monthly: 'Mensal',
    perMonth: '/mês',
    billedMonthly: 'Cobrado mensalmente. Cancele quando quiser.',
    lifetime: 'Vitalício',
    once: '/único',
    bestValue: 'MELHOR VALOR',
    payOnceForever: 'Pague uma vez, aproveite para sempre.',
    proFeaturesTitle: 'Recursos Pro',
    features: ['Experiência sem anúncios', 'Pesquisa com IA ilimitada', 'Acesso antecipado a recursos', 'Suporte prioritário'],
    paymentMethodTitle: 'Método de pagamento',
    binancePay: 'Binance Pay',
    cryptoPay: 'Pagamento Cripto',
    continueToPay: 'Continuar para pagamento',
    secureEncryption: 'Criptografia segura de 256 bits',
    chooseNetwork: 'Escolher rede',
    estArrival: 'Chegada est. 1 min',
    depositUsdt: 'Depositar USDT',
    selectedPlan: 'Plano selecionado',
    monthlyPlanLabel: 'Plano Mensal',
    lifetimePlanLabel: 'Plano Vitalício',
    networkLabel: 'Rede',
    depositAddress: 'Endereço de depósito',
    uploadPaymentProof: 'Enviar comprovante de pagamento',
    binanceIdLabel: 'ID do Binance Pay',
    binanceInstruction: 'Envie o valor exato para este ID do Binance Pay.',
    paymentProofTitle: 'Comprovante de pagamento',
    paymentProofDesc: 'Informe seus dados e envie o comprovante para verificarmos e ativarmos sua assinatura.',
    errName: 'Por favor, digite seu nome',
    errWhatsapp: 'Por favor, digite seu número do WhatsApp',
    errProofRequired: 'Forneça um ID de transação ou uma captura de tela',
    fullNameLabel: 'Nome completo',
    whatsappLabel: 'Número do WhatsApp',
    uploadScreenshotLabel: 'Enviar captura',
    optionalTag: '(Opcional)',
    removeFile: 'Remover arquivo',
    chooseFile: 'Escolher arquivo',
    fileHint: 'PNG, JPG até 5MB',
    orDivider: 'OU',
    transactionIdLabel: 'ID da transação',
    proofRequirementNote: '* Você deve fornecer uma captura de tela ou um ID de transação para validar seu pagamento.',
    processing: 'Processando...',
    uploadBtn: 'Enviar',
    welcomePro: 'Bem-vindo ao Pro!',
    subscriptionActive: 'Sua assinatura está ativa. Aproveite a experiência sem anúncios e recursos exclusivos.',
    closeLabel: 'Fechar',
  },
  de: {
    premiumBadge: 'Premium',
    upgradeTitle: 'Auf Novafact Pro upgraden',
    upgradeSubtitle: 'Schalte Premium-Funktionen frei, entferne alle Anzeigen und erhalte unbegrenzten Zugriff auf geprüfte Fakten.',
    selectPlan: 'Tarif wählen',
    monthly: 'Monatlich',
    perMonth: '/Monat',
    billedMonthly: 'Monatliche Abrechnung. Jederzeit kündbar.',
    lifetime: 'Lebenslang',
    once: '/einmalig',
    bestValue: 'BESTER WERT',
    payOnceForever: 'Einmal zahlen, für immer nutzen.',
    proFeaturesTitle: 'Pro-Vorteile',
    features: ['Werbefreie Nutzung', 'Unbegrenzte KI-Recherche', 'Früher Zugriff auf neue Funktionen', 'Priorisierter Support'],
    paymentMethodTitle: 'Zahlungsmethode',
    binancePay: 'Binance Pay',
    cryptoPay: 'Krypto-Zahlung',
    continueToPay: 'Weiter zur Zahlung',
    secureEncryption: 'Sichere 256-Bit-Verschlüsselung',
    chooseNetwork: 'Netzwerk wählen',
    estArrival: 'Geschätzte Dauer ca. 1 Min.',
    depositUsdt: 'USDT einzahlen',
    selectedPlan: 'Gewählter Tarif',
    monthlyPlanLabel: 'Monatstarif',
    lifetimePlanLabel: 'Lebenslang-Tarif',
    networkLabel: 'Netzwerk',
    depositAddress: 'Einzahlungsadresse',
    uploadPaymentProof: 'Zahlungsnachweis hochladen',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: 'Bitte senden Sie den genauen Betrag an diese Binance Pay ID.',
    paymentProofTitle: 'Zahlungsnachweis',
    paymentProofDesc: 'Geben Sie Ihre Daten an und laden Sie einen Zahlungsnachweis zur Aktivierung Ihres Abos hoch.',
    errName: 'Bitte geben Sie Ihren Namen ein',
    errWhatsapp: 'Bitte geben Sie Ihre WhatsApp-Nummer ein',
    errProofRequired: 'Bitte geben Sie eine Transaktions-ID oder einen Screenshot an',
    fullNameLabel: 'Vollständiger Name',
    whatsappLabel: 'WhatsApp-Nummer',
    uploadScreenshotLabel: 'Screenshot hochladen',
    optionalTag: '(Optional)',
    removeFile: 'Datei entfernen',
    chooseFile: 'Datei auswählen',
    fileHint: 'PNG, JPG bis 5 MB',
    orDivider: 'ODER',
    transactionIdLabel: 'Transaktions-ID',
    proofRequirementNote: '* Zur Überprüfung muss entweder ein Screenshot oder eine Transaktions-ID angegeben werden.',
    processing: 'Wird verarbeitet...',
    uploadBtn: 'Hochladen',
    welcomePro: 'Willkommen bei Pro!',
    subscriptionActive: 'Ihr Abo ist aktiv. Genießen Sie die werbefreie Nutzung mit exklusiven Funktionen.',
    closeLabel: 'Schließen',
  },
  ja: {
    premiumBadge: 'プレミアム',
    upgradeTitle: 'Novafact Pro にアップグレード',
    upgradeSubtitle: 'プレミアム機能を解放し、広告を非表示にして、検証済みの全知識へ無制限にアクセスしましょう。',
    selectPlan: 'プランを選択',
    monthly: '月額プラン',
    perMonth: '/月',
    billedMonthly: '毎月請求。いつでも解約可能。',
    lifetime: '買い切りプラン',
    once: '/回',
    bestValue: '一番お得',
    payOnceForever: '一度のお支払いで永久に利用可能。',
    proFeaturesTitle: 'Pro 特典',
    features: ['広告なしの快適体験', '無制限のAIリサーチ', '新機能への先行アクセス', '優先サポート'],
    paymentMethodTitle: 'お支払い方法',
    binancePay: 'Binance Pay',
    cryptoPay: '暗号資産払い',
    continueToPay: 'お支払いへ進む',
    secureEncryption: '安全な256ビット暗号化',
    chooseNetwork: 'ネットワークを選択',
    estArrival: '着金目安 約1分',
    depositUsdt: 'USDT を入金',
    selectedPlan: '選択中のプラン',
    monthlyPlanLabel: '月額プラン',
    lifetimePlanLabel: '買い切りプラン',
    networkLabel: 'ネットワーク',
    depositAddress: '入金アドレス',
    uploadPaymentProof: '支払い証明をアップロード',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: 'この Binance Pay ID に正確な金額を送金してください。',
    paymentProofTitle: '支払い証明',
    paymentProofDesc: '確認してサブスクリプションを有効化するため、必要事項と支払い証明をご提出ください。',
    errName: 'お名前を入力してください',
    errWhatsapp: 'WhatsApp 番号を入力してください',
    errProofRequired: 'トランザクションIDまたはスクリーンショットをご提出ください',
    fullNameLabel: '氏名',
    whatsappLabel: 'WhatsApp 番号',
    uploadScreenshotLabel: 'スクリーンショットをアップロード',
    optionalTag: '（任意）',
    removeFile: 'ファイルを削除',
    chooseFile: 'ファイルを選択',
    fileHint: 'PNG・JPG（最大5MB）',
    orDivider: 'または',
    transactionIdLabel: 'トランザクションID',
    proofRequirementNote: '* 支払い確認のため、スクリーンショットまたはトランザクションIDのいずれかが必要です。',
    processing: '処理中...',
    uploadBtn: 'アップロード',
    welcomePro: 'Pro へようこそ！',
    subscriptionActive: 'サブスクリプションが有効になりました。広告なしの専用機能をお楽しみください。',
    closeLabel: '閉じる',
  },
  ko: {
    premiumBadge: '프리미엄',
    upgradeTitle: 'Novafact Pro로 업그레이드',
    upgradeSubtitle: '프리미엄 기능을 잠금 해제하고 모든 광고를 제거하며 검증된 지식을 무제한으로 이용하세요.',
    selectPlan: '요금제 선택',
    monthly: '월간',
    perMonth: '/월',
    billedMonthly: '매월 결제. 언제든 해지 가능.',
    lifetime: '평생 이용권',
    once: '/1회',
    bestValue: '최고 가치',
    payOnceForever: '한 번 결제로 평생 이용하세요.',
    proFeaturesTitle: 'Pro 혜택',
    features: ['광고 없는 쾌적한 환경', '무제한 AI 리서치', '신규 기능 우선 체험', '우선 고객 지원'],
    paymentMethodTitle: '결제 수단',
    binancePay: 'Binance Pay',
    cryptoPay: '암호화폐 결제',
    continueToPay: '결제 계속하기',
    secureEncryption: '안전한 256비트 암호화',
    chooseNetwork: '네트워크 선택',
    estArrival: '예상 소요 약 1분',
    depositUsdt: 'USDT 입금',
    selectedPlan: '선택한 요금제',
    monthlyPlanLabel: '월간 요금제',
    lifetimePlanLabel: '평생 요금제',
    networkLabel: '네트워크',
    depositAddress: '입금 주소',
    uploadPaymentProof: '결제 증빙 업로드',
    binanceIdLabel: 'Binance Pay ID',
    binanceInstruction: '이 Binance Pay ID로 정확한 금액을 송금해 주세요.',
    paymentProofTitle: '결제 증빙',
    paymentProofDesc: '구독 확인 및 활성화를 위해 정보와 결제 증빙을 제출해 주세요.',
    errName: '이름을 입력해 주세요',
    errWhatsapp: 'WhatsApp 번호를 입력해 주세요',
    errProofRequired: '거래 ID 또는 스크린샷을 제공해 주세요',
    fullNameLabel: '이름',
    whatsappLabel: 'WhatsApp 번호',
    uploadScreenshotLabel: '스크린샷 업로드',
    optionalTag: '(선택 사항)',
    removeFile: '파일 삭제',
    chooseFile: '파일 선택',
    fileHint: 'PNG, JPG 최대 5MB',
    orDivider: '또는',
    transactionIdLabel: '거래 ID',
    proofRequirementNote: '* 결제 확인을 위해 스크린샷 또는 거래 ID 중 하나를 반드시 제출해야 합니다.',
    processing: '처리 중...',
    uploadBtn: '업로드',
    welcomePro: 'Pro에 오신 것을 환영합니다!',
    subscriptionActive: '구독이 활성화되었습니다. 광고 없는 환경과 독점 기능을 즐겨 보세요.',
    closeLabel: '닫기',
  },
};

interface UpgradeModalProps {
  onClose: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose }) => {
  const { language } = useContext(AppContext);
  const t = UPGRADE_TEXT[language] || UPGRADE_TEXT.en;
  useModalBehavior(true, onClose);

  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'lifetime'>('lifetime');
  const [paymentMethod, setPaymentMethod] = useState<'binance' | 'crypto'>('crypto');
  const [cryptoNetwork, setCryptoNetwork] = useState<string>('bsc');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  const [view, setView] = useState<'main' | 'crypto-networks' | 'crypto-deposit' | 'binance-deposit' | 'payment-proof'>('main');

  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [proofError, setProofError] = useState('');

  const binanceId = '521881922';

  const cryptoAddresses: Record<string, string> = {
    bsc: '0xe5bef3f944bb3ffbab737c7e98938d77ac423d6e',
    trx: 'TQqfAL9Y8mGXtaRWRciR2QdMEoihqHgVAY',
    ton: 'UQDofq2dEPluHqI_QEF86e8wcu7ndKxoiRDCiUSsUjoxcaBR'
  };
  
  const networks = [
    { id: 'bsc', name: 'BSC', fullName: 'BNB Smart Chain (BEP20)', Logo: BSCLogo },
    { id: 'trx', name: 'TRX', fullName: 'Tron (TRC20)', Logo: TRXLogo },
    { id: 'ton', name: 'TON', fullName: 'The Open Network (TON)', Logo: TONLogo }
  ];

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubscribe = () => {
    if (paymentMethod === 'crypto') {
      setView('crypto-networks');
      return;
    }
    if (paymentMethod === 'binance') {
      setView('binance-deposit');
      return;
    }
  };

  if (isSuccess) {
    return (
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full p-8 text-center animate-fade-in-scale shadow-2xl border border-emerald-100 dark:border-emerald-900/30"
          onClick={e => e.stopPropagation()}
        >
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{t.welcomePro}</h2>
          <p className="text-slate-600 dark:text-slate-300">{t.subscriptionActive}</p>
        </div>
      </div>
    );
  }

  const selectedPlanLabel = selectedPlan === 'lifetime' ? t.lifetimePlanLabel : t.monthlyPlanLabel;

  const renderCryptoNetworks = () => (
    <div className="p-6 h-full flex flex-col bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setView('main')}
            className="p-2 -ms-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors rtl:rotate-180"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">{t.chooseNetwork}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 -me-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          aria-label={t.closeLabel}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-3 flex-1 overflow-y-auto pe-2 custom-scrollbar">
        {networks.map(net => (
          <div 
            key={net.id}
            onClick={() => {
              setCryptoNetwork(net.id);
              setView('crypto-deposit');
            }}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-colors bg-white dark:bg-slate-900"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{net.name}</span>
                  <span className="text-slate-500 dark:text-slate-400 text-sm ms-2">{net.fullName}</span>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              <p>{t.estArrival}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCryptoDeposit = () => {
    const network = networks.find(n => n.id === cryptoNetwork);
    const address = cryptoAddresses[cryptoNetwork] || '';
    const amount = selectedPlan === 'lifetime' ? '9.99' : '2.99';
    
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView('crypto-networks')} className="p-2 -ms-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rtl:rotate-180">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            {t.depositUsdt}
          </h3>
          <div className="flex gap-2">
            <button onClick={onClose} className="p-2 -me-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300" aria-label={t.closeLabel}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <div className="flex justify-center mb-8 relative">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative">
              <QRCode value={address} size={200} />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg p-1">
                  <USDTLogo className="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-blue-600/70 dark:text-blue-400/70 mb-1 font-medium">{t.selectedPlan}</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900 dark:text-white">{selectedPlanLabel}</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-xl">${amount}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{t.networkLabel}</p>
              <div className="flex items-center gap-3">
                {network && <network.Logo className="w-8 h-8 shrink-0" />}
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-lg">{network?.name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{network?.fullName}</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{t.depositAddress}</p>
              <div className="flex gap-2 items-start">
                <div className="flex-1 font-medium text-base break-all text-yellow-600 dark:text-yellow-500 select-all leading-relaxed" dir="ltr">
                  {address}
                </div>
                <button 
                  onClick={() => handleCopy(address)}
                  className="p-2 h-fit bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-300 transition-colors mt-0.5 shrink-0"
                >
                  {isCopied ? (
                    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 inset-x-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button
            onClick={() => setView('payment-proof')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors text-[15px] shadow-lg shadow-blue-600/20"
          >
            {t.uploadPaymentProof}
          </button>
        </div>
      </div>
    );
  };

  const renderBinanceDeposit = () => {
    const amount = selectedPlan === 'lifetime' ? '9.99' : '2.99';
    
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView('main')} className="p-2 -ms-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rtl:rotate-180">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            {t.binancePay}
          </h3>
          <div className="flex gap-2">
            <button onClick={onClose} className="p-2 -me-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300" aria-label={t.closeLabel}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-[#FCD535]/10 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-[#FCD535]" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-3.5-8.5l3.5-3.5 3.5 3.5-1.414 1.414L12 10.828l-2.086 2.086L8.5 11.5z" />
              </svg>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-blue-600/70 dark:text-blue-400/70 mb-1 font-medium">{t.selectedPlan}</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900 dark:text-white">{selectedPlanLabel}</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-xl">${amount}</span>
              </div>
            </div>
            
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{t.binanceIdLabel}</p>
              <div className="flex gap-2 items-center">
                <div className="flex-1 font-bold text-2xl text-slate-900 dark:text-white select-all" dir="ltr">
                  {binanceId}
                </div>
                <button 
                  onClick={() => handleCopy(binanceId)}
                  className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors shrink-0"
                >
                  {isCopied ? (
                    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 font-medium">{t.binanceInstruction}</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 inset-x-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button 
            onClick={() => setView('payment-proof')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-colors text-[15px] shadow-lg shadow-blue-600/20"
          >
            {t.uploadPaymentProof}
          </button>
        </div>
      </div>
    );
  };

  const renderPaymentProof = () => {
    const handleSubmitProof = () => {
      if (!name.trim()) {
        setProofError(t.errName);
        return;
      }
      if (!whatsapp.trim()) {
        setProofError(t.errWhatsapp);
        return;
      }
      if (!transactionId.trim() && !screenshot) {
        setProofError(t.errProofRequired);
        return;
      }
      
      setProofError('');
      setIsProcessing(true);
      
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      }, 2000);
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 relative">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <button onClick={() => setView(paymentMethod === 'binance' ? 'binance-deposit' : 'crypto-deposit')} className="p-2 -ms-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rtl:rotate-180">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            {t.paymentProofTitle}
          </h3>
          <button onClick={onClose} className="p-2 -me-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300" aria-label={t.closeLabel}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar pb-24 flex-1">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            {t.paymentProofDesc}
          </p>

          {proofError && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
              {proofError}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.fullNameLabel} <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.whatsappLabel} <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white" 
              />
            </div>

            <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.uploadScreenshotLabel} <span className="text-slate-400 font-normal">{t.optionalTag}</span></label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-700 border-dashed rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer relative">
                <div className="space-y-1 text-center w-full">
                  {screenshot ? (
                    <div className="flex flex-col items-center">
                      <svg className="mx-auto h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="mt-2 block text-sm font-medium text-slate-900 dark:text-white truncate max-w-[200px]">{screenshot.name}</span>
                      <button onClick={(e) => { e.preventDefault(); setScreenshot(null); }} className="mt-1 text-xs text-red-500 hover:text-red-600 font-medium">{t.removeFile}</button>
                    </div>
                  ) : (
                    <>
                      <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div className="flex text-sm text-slate-600 dark:text-slate-400 justify-center w-full">
                        <label className="relative cursor-pointer bg-transparent rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 focus-within:outline-none w-full">
                          <span>{t.chooseFile}</span>
                          <input type="file" className="sr-only" accept="image/*" onChange={e => {
                            if (e.target.files && e.target.files[0]) {
                              setScreenshot(e.target.files[0]);
                            }
                          }} />
                        </label>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t.fileHint}</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
              <span className="flex-shrink-0 mx-4 text-slate-400 text-sm font-medium">{t.orDivider}</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.transactionIdLabel} <span className="text-slate-400 font-normal">{t.optionalTag}</span></label>
              <input 
                type="text" 
                value={transactionId}
                onChange={e => setTransactionId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white font-mono text-sm" 
              />
            </div>
            
            <p className="text-[11px] text-amber-600 dark:text-amber-500 mt-2">
              {t.proofRequirementNote}
            </p>
          </div>
        </div>
        
        <div className="p-4 bg-white dark:bg-slate-900 absolute bottom-0 inset-x-0 rounded-b-2xl z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t dark:border-slate-800">
          <button
            onClick={handleSubmitProof}
            disabled={isProcessing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                {t.processing}
              </>
            ) : (
              <>{t.uploadBtn}</>
            )}
          </button>
        </div>
      </div>
    );
  };

  const renderMainView = () => (
    <div className="flex flex-col h-full max-h-[85vh] overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 md:p-8 text-white relative shrink-0">
        <button 
          onClick={onClose}
          className="absolute top-4 end-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          aria-label={t.closeLabel}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="flex items-center gap-3 mb-3">
          <span className="shiny-rgb-badge text-white font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-blue-500/30 border border-white/40 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-cyan-200 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            {t.premiumBadge}
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t.upgradeTitle}</h2>
        <p className="text-blue-100 max-w-md text-sm md:text-base">{t.upgradeSubtitle}</p>
      </div>

      <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 bg-white dark:bg-slate-900 flex-1">
        
        {/* Left Column: Plans */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">{t.selectPlan}</h3>
          
          <div className="space-y-4">
            <button 
              onClick={() => setSelectedPlan('monthly')}
              className={`w-full text-start p-4 rounded-xl border-2 transition-all ${
                selectedPlan === 'monthly' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-900 dark:text-white">{t.monthly}</span>
                <span className="font-bold text-slate-900 dark:text-white">$2.99<span className="text-sm font-normal text-slate-500 dark:text-slate-400">{t.perMonth}</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.billedMonthly}</p>
            </button>

            <button 
              onClick={() => setSelectedPlan('lifetime')}
              className={`w-full text-start p-4 rounded-xl border-2 transition-all relative ${
                selectedPlan === 'lifetime' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="absolute -top-3 end-4 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {t.bestValue}
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-900 dark:text-white">{t.lifetime}</span>
                <span className="font-bold text-slate-900 dark:text-white">$9.99<span className="text-sm font-normal text-slate-500 dark:text-slate-400">{t.once}</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.payOnceForever}</p>
            </button>
          </div>

          <div className="mt-8 hidden md:block">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3 uppercase tracking-wider">{t.proFeaturesTitle}</h3>
            <ul className="space-y-3">
              {t.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Payment */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">{t.paymentMethodTitle}</h3>
          
          <div className="space-y-3 mb-6">
            <div 
              onClick={() => setPaymentMethod('binance')}
              className={`w-full p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'binance' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#FCD535]" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-3.5-8.5l3.5-3.5 3.5 3.5-1.414 1.414L12 10.828l-2.086 2.086L8.5 11.5z" />
                  </svg>
                  <span className="font-semibold text-slate-900 dark:text-white">{t.binancePay}</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'binance' ? 'border-blue-600' : 'border-slate-300'}`}>
                  {paymentMethod === 'binance' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                </div>
              </div>
            </div>

            <div 
              onClick={() => setPaymentMethod('crypto')}
              className={`w-full p-4 rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'crypto' 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <USDTLogo className="w-6 h-6 shrink-0" />
                  <span className="font-semibold text-slate-900 dark:text-white">{t.cryptoPay}</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'crypto' ? 'border-blue-600' : 'border-slate-300'}`}>
                  {paymentMethod === 'crypto' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={handleSubscribe}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 shrink-0"
          >
            <>{t.continueToPay} {selectedPlan === 'lifetime' ? '$9.99' : '$2.99'}</>
          </button>
          <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1.5 shrink-0">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            {t.secureEncryption}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`bg-white dark:bg-slate-900 rounded-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden relative flex flex-col ${view === 'main' ? 'max-w-4xl max-h-[90vh]' : 'max-w-[420px] h-[720px] max-h-[90vh]'}`}
        onClick={e => e.stopPropagation()}
      >
        {view === 'main' && renderMainView()}
        {view === 'crypto-networks' && renderCryptoNetworks()}
        {view === 'crypto-deposit' && renderCryptoDeposit()}
        {view === 'binance-deposit' && renderBinanceDeposit()}
        {view === 'payment-proof' && renderPaymentProof()}
      </div>
    </div>
  );
};

export default UpgradeModal;
