import Session from "../models/Session.js";
import {
  sendAgentMessage,
  sendCatalog,
  sendContact,
  sendDelivery,
  sendEnquiry,
  sendGreeting,
  sendMainMenu,
  sendService,
} from "../services/messageTemplates.js";

const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const GREETING_TRIGGERS = ["hi", "hello", "hey", "start"];
const MENU_TRIGGERS = ["menu", "main"];

const getOrCreateSession = async (phone) => {
  let session = await Session.findOne({ phone });

  if (!session) {
    session = await Session.create({
      phone,
      step: "language",
      language: "en",
      lastActivity: new Date(),
    });
    console.log(`Created new session for ${phone}`);
  }

  return session;
};

const updateSession = async (phone, updates) => {
  await Session.findOneAndUpdate(
    { phone },
    {
      ...updates,
      lastActivity: new Date(),
    },
    { new: true }
  );
};

const resetSession = async (phone) => {
  await updateSession(phone, {
    step: "language",
    language: "en",
  });
  console.log(`Session reset for ${phone}`);
};

const resetIfExpired = async (session) => {
  const now = Date.now();
  const lastActivityMs = new Date(session.lastActivity).getTime();
  const inactiveFor = now - lastActivityMs;

  if (inactiveFor > SESSION_TIMEOUT_MS) {
    console.log(`Session expired for ${session.phone}. Inactive for ${inactiveFor} ms`);
    await resetSession(session.phone);
    return true;
  }

  return false;
};

const extractMessage = (message) => {
  if (message.type === "text") {
    return { type: "text", text: message.text?.body || "", id: "" };
  }

  if (message.type === "interactive") {
    if (message.interactive?.type === "button_reply") {
      return {
        type: "interactive",
        id: message.interactive.button_reply.id,
        text: message.interactive.button_reply.title,
      };
    }

    if (message.interactive?.type === "list_reply") {
      return {
        type: "interactive",
        id: message.interactive.list_reply.id,
        text: message.interactive.list_reply.title,
      };
    }
  }

  return { type: "unknown", text: "", id: "" };
};

const handleMessage = async (from, incomingMessage) => {
  const session = await getOrCreateSession(from);
  const msg = incomingMessage || { type: "unknown", text: "", id: "" };
  const text = (msg.text || "").trim().toLowerCase();
  const replyId = msg.id || "";

  const wasExpired = await resetIfExpired(session);
  if (wasExpired) {
    await sendGreeting(from);
    return;
  }

  await updateSession(from, {});
  console.log(
    `Session state for ${from}: step=${session.step}, language=${session.language}, msgType=${msg.type}, text=${text}, id=${replyId}`
  );

  if (msg.type === "text" && GREETING_TRIGGERS.includes(text)) {
    await resetSession(from);
    await sendGreeting(from);
    return;
  }

  if (msg.type === "text" && MENU_TRIGGERS.includes(text)) {
    await updateSession(from, { step: "menu" });
    await sendMainMenu(from, session.language || "en");
    return;
  }

  if (session.step === "language") {
    if (replyId === "lang_en") {
      await updateSession(from, { language: "en", step: "menu" });
      console.log(`Language selected EN by ${from}`);
      await sendMainMenu(from, "en");
      return;
    }

    if (replyId === "lang_hi") {
      await updateSession(from, { language: "hi", step: "menu" });
      console.log(`Language selected HI by ${from}`);
      await sendMainMenu(from, "hi");
      return;
    }

    console.log(`Invalid language choice from ${from}. Re-sending greeting.`);
    await sendGreeting(from);
    return;
  }

  if (session.step === "menu") {
    const lang = session.language || "en";
    console.log(`Menu selection from ${from}: id=${replyId}, text=${text}, lang=${lang}`);

    switch (replyId) {
      case "menu_catalog":
        await sendCatalog(from, lang);
        return;
      case "menu_enquiry":
        await sendEnquiry(from, lang);
        return;
      case "menu_delivery":
        await sendDelivery(from, lang);
        return;
      case "menu_service":
        await sendService(from, lang);
        return;
      case "menu_contact":
        await sendContact(from, lang);
        return;
      case "back_menu":
        await sendMainMenu(from, lang);
        return;
      case "talk_agent":
        await sendAgentMessage(from, lang);
        return;
      default:
        if (msg.type === "text" && text) {
          await sendMainMenu(from, lang);
          return;
        }
    }
  }

  await resetSession(from);
  await sendGreeting(from);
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
          const extractedMessage = extractMessage(message);

          if (!from || extractedMessage.type === "unknown") {
            continue;
          }

          console.log(
            `Incoming message from ${from}: type=${extractedMessage.type}, text=${extractedMessage.text}, id=${extractedMessage.id}`
          );
          await handleMessage(from, extractedMessage);
        }
      }
    }

    return res.status(200).json({ success: true, message: "Webhook received" });
  } catch (error) {
    console.error("Webhook processing error:", error.response?.data || error.message);
    return res.status(500).json({ success: false, message: "Failed to process webhook", error: error.message });
  }
};
