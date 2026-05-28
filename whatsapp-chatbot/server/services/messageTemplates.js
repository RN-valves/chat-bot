import { sendMessage } from "./whatsappService.js";

const messages = {
  greeting: `👋 Welcome to *RN Valves & Faucets*!
We manufacture premium faucets and valves.

Please select your language:
1️⃣ English
2️⃣ हिंदी (Hindi)`,
  menu: {
    en: `Please select what you need:

1️⃣ 📦 Product Catalog
2️⃣ ❓ Enquiry
3️⃣ 🚚 Delivery Status
4️⃣ 🔧 Service & Support
5️⃣ 📞 Contact Us

Reply with a number (1-5)`,
    hi: `कृपया अपनी जरूरत चुनें:

1️⃣ 📦 प्रोडक्ट कैटलॉग
2️⃣ ❓ पूछताछ
3️⃣ 🚚 डिलीवरी स्टेटस
4️⃣ 🔧 सर्विस और सपोर्ट
5️⃣ 📞 हमसे संपर्क करें

नंबर से जवाब दें (1-5)`,
  },
  catalog: {
    en: `📦 *Our Product Catalog*
View our complete range:
🔗 https://www.rnvalves.com/catalog

Categories:
• Ball Valves
• Gate Valves
• Faucets & Taps
• Industrial Valves

Type *menu* to go back`,
    hi: `📦 *हमारा प्रोडक्ट कैटलॉग*
पूरी रेंज देखें:
🔗 https://www.rnvalves.com/catalog
मेनू पर वापस जाने के लिए *menu* टाइप करें`,
  },
  enquiry: {
    en: `❓ *Product Enquiry*
Please share:
• Product name/type
• Required quantity
• Your city/location

Our team will contact you within 24 hours.
📧 digital@rnvalves.com
📞 +91-818-780-2314`,
    hi: `❓ *प्रोडक्ट पूछताछ*
कृपया साझा करें:
• प्रोडक्ट नाम/प्रकार
• आवश्यक मात्रा
• आपका शहर/लोकेशन

हमारी टीम 24 घंटे में संपर्क करेगी।
📧 digital@rnvalves.com
📞 +91-818-780-2314`,
  },
  delivery: {
    en: `🚚 *Delivery Information*
• Standard delivery: 3-5 business days
• Express delivery: 1-2 business days
• Free shipping on orders above ₹5000

For order tracking, share your Order ID.
📞 +91-818-780-2314`,
    hi: `🚚 *डिलीवरी जानकारी*
• स्टैंडर्ड डिलीवरी: 3-5 कार्य दिवस
• एक्सप्रेस डिलीवरी: 1-2 कार्य दिवस
• ₹5000 से ऊपर के ऑर्डर पर फ्री शिपिंग

ऑर्डर ट्रैकिंग के लिए अपना Order ID साझा करें।
📞 +91-818-780-2314`,
  },
  service: {
    en: `🔧 *Service & Support*
We provide:
• Installation support
• Warranty claims (1 year)
• Replacement parts
• Technical assistance

📞 Call: +91-818-780-2314
🕐 Mon-Sat: 9AM - 6PM`,
    hi: `🔧 *सर्विस और सपोर्ट*
हम प्रदान करते हैं:
• इंस्टॉलेशन सपोर्ट
• वारंटी क्लेम (1 वर्ष)
• रिप्लेसमेंट पार्ट्स
• तकनीकी सहायता

📞 कॉल करें: +91-818-780-2314
🕐 सोम-शनि: 9AM - 6PM`,
  },
  contact: {
    en: `📞 *Contact RN Valves & Faucets*

🏢 B-68, Site-4 Industrial Area
   Sahibabad, Ghaziabad UP 201010

📞 +91-818-780-2314
📧 digital@rnvalves.com
🌐 www.rnvalves.com

🕐 Mon-Sat: 9AM - 6PM`,
    hi: `📞 *RN Valves & Faucets से संपर्क करें*

🏢 B-68, Site-4 Industrial Area
   Sahibabad, Ghaziabad UP 201010

📞 +91-818-780-2314
📧 digital@rnvalves.com
🌐 www.rnvalves.com

🕐 सोम-शनि: 9AM - 6PM`,
  },
};

const getLang = (language) => (language === "hi" ? "hi" : "en");

export const sendGreeting = async (to) => sendMessage(to, messages.greeting);
export const sendMainMenu = async (to, language = "en") => sendMessage(to, messages.menu[getLang(language)]);
export const sendCatalog = async (to, language = "en") => sendMessage(to, messages.catalog[getLang(language)]);
export const sendEnquiry = async (to, language = "en") => sendMessage(to, messages.enquiry[getLang(language)]);
export const sendDelivery = async (to, language = "en") => sendMessage(to, messages.delivery[getLang(language)]);
export const sendService = async (to, language = "en") => sendMessage(to, messages.service[getLang(language)]);
export const sendContact = async (to, language = "en") => sendMessage(to, messages.contact[getLang(language)]);
