import FAQ from "../models/FAQ.js";

export const getAllFaqs = async (_req, res) => {
  try {
    const faqs = await FAQ.find().sort({ createdAt: -1 });
    res.json({ success: true, data: faqs });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch FAQs", error: error.message });
  }
};

export const getFaqById = async (req, res) => {
  try {
    const faq = await FAQ.findById(req.params.id);

    if (!faq) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    return res.json({ success: true, data: faq });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch FAQ", error: error.message });
  }
};

export const createFaq = async (req, res) => {
  try {
    const { question, keywords = [], answer, isActive = true } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ success: false, message: "Question and answer are required" });
    }

    const faq = await FAQ.create({
      question,
      keywords: keywords.map((keyword) => String(keyword).toLowerCase().trim()).filter(Boolean),
      answer,
      isActive,
    });

    return res.status(201).json({ success: true, data: faq });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create FAQ", error: error.message });
  }
};

export const updateFaq = async (req, res) => {
  try {
    const { question, keywords, answer, isActive } = req.body;

    const updateFields = {};
    if (question !== undefined) updateFields.question = question;
    if (answer !== undefined) updateFields.answer = answer;
    if (isActive !== undefined) updateFields.isActive = isActive;
    if (keywords !== undefined) {
      updateFields.keywords = keywords.map((keyword) => String(keyword).toLowerCase().trim()).filter(Boolean);
    }

    const faq = await FAQ.findByIdAndUpdate(req.params.id, updateFields, { new: true, runValidators: true });

    if (!faq) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    return res.json({ success: true, data: faq });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update FAQ", error: error.message });
  }
};

export const deleteFaq = async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id);

    if (!faq) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    return res.json({ success: true, message: "FAQ deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete FAQ", error: error.message });
  }
};
