import axios from "axios";

const getConfig = () => {
  const { ACCESS_TOKEN, PHONE_NUMBER_ID } = process.env;

  if (!ACCESS_TOKEN || !PHONE_NUMBER_ID) {
    throw new Error("Missing ACCESS_TOKEN or PHONE_NUMBER_ID in environment");
  }

  return {
    url: `https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`,
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
  };
};

const postPayload = async (payload) => {
  const { url, headers } = getConfig();
  const response = await axios.post(url, payload, { headers });
  return response.data;
};

export const sendMessage = async (to, message) => {
  try {
    const payload = {
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: {
        body: message,
      },
    };

    return await postPayload(payload);
  } catch (error) {
    console.error("Error sending WhatsApp message:", error.response?.data || error.message);
    throw error;
  }
};

export const sendButtonMessage = async (to, bodyText, buttons) => {
  try {
    const payload = {
      messaging_product: "whatsapp",
      to,
      type: "interactive",
      interactive: {
        type: "button",
        body: { text: bodyText },
        action: {
          buttons: buttons.slice(0, 3).map((btn) => ({
            type: "reply",
            reply: {
              id: btn.id,
              title: String(btn.title).slice(0, 20),
            },
          })),
        },
      },
    };

    return await postPayload(payload);
  } catch (error) {
    console.error("Error sending WhatsApp button message:", error.response?.data || error.message);
    throw error;
  }
};

export const sendListMessage = async (to, bodyText, buttonLabel, sections) => {
  try {
    const payload = {
      messaging_product: "whatsapp",
      to,
      type: "interactive",
      interactive: {
        type: "list",
        body: { text: bodyText },
        action: {
          button: buttonLabel,
          sections: sections.slice(0, 10).map((section) => ({
            ...section,
            rows: (section.rows || []).slice(0, 10),
          })),
        },
      },
    };

    return await postPayload(payload);
  } catch (error) {
    console.error("Error sending WhatsApp list message:", error.response?.data || error.message);
    throw error;
  }
};
