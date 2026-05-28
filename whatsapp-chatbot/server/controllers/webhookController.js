import FAQ from "../models/FAQ.js";
import { sendMessage } from "../services/whatsappService.js";

const DEFAULT_REPLY = `Thank you for contacting RN Valves & Faucets!
We couldn't find an answer.
Call us: +91-818-780-2314`;

const findBestFaqAnswer = async (incomingText) => {
  const normalizedText = incomingText.toLowerCase();
  const words = normalizedText.split(/\s+/).map((word) => word.replace(/[^\w]/g, "")).filter(Boolean);

  const faqs = await FAQ.find({ isActive: true });

  for (const faq of faqs) {
    const hasMatch = faq.keywords.some((keyword) => {
      const normalizedKeyword = String(keyword).toLowerCase().trim();
      return normalizedKeyword && (normalizedText.includes(normalizedKeyword) || words.includes(normalizedKeyword));
    });

    if (hasMatch) {
      return faq.answer;
    }
  }

  return null;
};

export const verifyWebhook = (req, res) => {
  try {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }

    return res.status(403).json({ success: false, message: "Webhook verification failed" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Verification error", error: error.message });
  }
};

export const receiveWebhook = async (req, res) => {
  try {
    const entries = req.body.entry || [];

    for (const entry of entries) {
      const changes = entry.changes || [];

      for (const change of changes) {
        const messages = change.value?.messages || [];

        for (const message of messages) {
          const from = message.from;
          const text = message.text?.body || "";

          if (!from || !text) {
            continue;
          }

          console.log(`Incoming message from ${from}: ${text}`);

          const faqAnswer = await findBestFaqAnswer(text);
          const reply = faqAnswer || DEFAULT_REPLY;

          await sendMessage(from, reply);
          console.log(`Reply sent to ${from}: ${reply}`);
        }
      }
    }

    return res.status(200).json({ success: true, message: "Webhook received" });
  } catch (error) {
    console.error("Webhook processing error:", error.response?.data || error.message);
    return res.status(500).json({ success: false, message: "Failed to process webhook", error: error.message });
  }
};
