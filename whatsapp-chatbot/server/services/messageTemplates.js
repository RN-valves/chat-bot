import { sendButtonMessage, sendListMessage, sendMessage } from "./whatsappService.js";

const messages = {
  greeting: "👋 Welcome to *RN Valves & Faucets*!\nWe manufacture premium faucets & valves.\n\nPlease select your language:",
  menu: {
    en: "How can we help you today? 😊\nPlease choose an option below:",
    hi: "आज हम आपकी कैसे मदद कर सकते हैं? 😊\nकृपया नीचे से विकल्प चुनें:",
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
  postAction: {
    en: "Is there anything else you need?",
    hi: "क्या आपको और किसी मदद की जरूरत है?",
  },
  talkAgent: {
    en: "👤 Talk to our agent:\n📞 +91-818-780-2314\n🕐 Mon-Sat: 9AM - 6PM",
    hi: "👤 हमारे एजेंट से बात करें:\n📞 +91-818-780-2314\n🕐 सोम-शनि: 9AM-6PM",
  },
};

const getLang = (language) => (language === "hi" ? "hi" : "en");

const mainMenuSections = {
  en: [
    {
      title: "Our Services",
      rows: [
        { id: "menu_catalog", title: "Product Catalog", description: "Browse our full product range" },
        { id: "menu_enquiry", title: "Make an Enquiry", description: "Ask about products or pricing" },
        { id: "menu_delivery", title: "Delivery Info", description: "Shipping & delivery details" },
        { id: "menu_service", title: "Service & Support", description: "Installation & warranty help" },
        { id: "menu_contact", title: "Contact Us", description: "Get our contact details" },
      ],
    },
  ],
  hi: [
    {
      title: "हमारी सेवाएं",
      rows: [
        { id: "menu_catalog", title: "प्रोडक्ट कैटलॉग", description: "हमारी पूरी प्रोडक्ट रेंज देखें" },
        { id: "menu_enquiry", title: "पूछताछ करें", description: "प्रोडक्ट या कीमत की जानकारी लें" },
        { id: "menu_delivery", title: "डिलीवरी जानकारी", description: "शिपिंग और डिलीवरी डिटेल्स" },
        { id: "menu_service", title: "सर्विस और सपोर्ट", description: "इंस्टॉलेशन और वारंटी सहायता" },
        { id: "menu_contact", title: "संपर्क करें", description: "हमारे संपर्क विवरण पाएं" },
      ],
    },
  ],
};

export const sendGreeting = async (to) => {
  try {
    return await sendButtonMessage(to, messages.greeting, [
      { id: "lang_en", title: "English" },
      { id: "lang_hi", title: "हिंदी" },
    ]);
  } catch (error) {
    console.error("Error sending greeting template:", error.message);
    throw error;
  }
};

export const sendMainMenu = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    return await sendListMessage(to, messages.menu[lang], "View Options", mainMenuSections[lang]);
  } catch (error) {
    console.error("Error sending main menu template:", error.message);
    throw error;
  }
};

const sendBackToMenuButtons = async (to, language = "en") => {
  const lang = getLang(language);
  return sendButtonMessage(to, messages.postAction[lang], [
    { id: "back_menu", title: "Main Menu" },
    { id: "talk_agent", title: "Talk to Agent" },
  ]);
};

export const sendCatalog = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.catalog[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending catalog template:", error.message);
    throw error;
  }
};

export const sendEnquiry = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.enquiry[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending enquiry template:", error.message);
    throw error;
  }
};

export const sendDelivery = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.delivery[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending delivery template:", error.message);
    throw error;
  }
};

export const sendService = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.service[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending service template:", error.message);
    throw error;
  }
};

export const sendContact = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.contact[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending contact template:", error.message);
    throw error;
  }
};

export const sendAgentMessage = async (to, language = "en") => {
  const lang = getLang(language);
  try {
    await sendMessage(to, messages.talkAgent[lang]);
    return await sendBackToMenuButtons(to, lang);
  } catch (error) {
    console.error("Error sending agent template:", error.message);
    throw error;
  }
};
