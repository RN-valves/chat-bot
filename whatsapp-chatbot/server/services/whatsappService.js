import axios from "axios";

export const sendMessage = async (to, message) => {
  try {
    const { ACCESS_TOKEN, PHONE_NUMBER_ID } = process.env;

    if (!ACCESS_TOKEN || !PHONE_NUMBER_ID) {
      throw new Error("Missing ACCESS_TOKEN or PHONE_NUMBER_ID in environment");
    }

    const url = `https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`;

    const payload = {
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: {
        body: message,
      },
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error sending WhatsApp message:", error.response?.data || error.message);
    throw error;
  }
};
