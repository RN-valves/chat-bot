import dotenv from "dotenv";
import mongoose from "mongoose";
import FAQ from "./models/FAQ.js";

dotenv.config();

const sampleFaqs = [
  {
    question: "What is the price of your products?",
    keywords: ["price", "cost", "rate"],
    answer: "Our prices vary by product type and quantity. Please share your requirement for an exact quote.",
    isActive: true,
  },
  {
    question: "How long does delivery take?",
    keywords: ["delivery", "shipping", "days"],
    answer: "Delivery usually takes 3-7 business days depending on your location.",
    isActive: true,
  },
  {
    question: "Can I get your product catalog?",
    keywords: ["catalog", "products", "list"],
    answer: "Yes, we can share our latest product catalog. Please share your email or WhatsApp confirmation.",
    isActive: true,
  },
  {
    question: "Do your products have warranty?",
    keywords: ["warranty", "guarantee"],
    answer: "Yes, selected products include warranty coverage. Warranty duration depends on the item.",
    isActive: true,
  },
  {
    question: "How can I contact support?",
    keywords: ["contact", "call", "phone"],
    answer: "You can call us at +91-818-780-2314 for support and product inquiries.",
    isActive: true,
  },
];

const seedFaqs = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not set");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    await FAQ.deleteMany({});
    await FAQ.insertMany(sampleFaqs);
    console.log("FAQ seed data inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error.message);
    process.exit(1);
  }
};

seedFaqs();
