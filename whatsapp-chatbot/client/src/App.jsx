import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const initialFormState = {
  question: "",
  keywords: "",
  answer: "",
  isActive: true,
};

function App() {
  const [faqs, setFaqs] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formTitle = useMemo(() => (editingId ? "Edit FAQ" : "Add FAQ"), [editingId]);

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/api/faqs`);
      setFaqs(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch FAQs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      question: formData.question.trim(),
      keywords: formData.keywords
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
      answer: formData.answer.trim(),
      isActive: formData.isActive,
    };

    try {
      if (editingId) {
        await axios.put(`${API_BASE}/api/faqs/${editingId}`, payload);
      } else {
        await axios.post(`${API_BASE}/api/faqs`, payload);
      }

      resetForm();
      fetchFaqs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save FAQ");
    }
  };

  const handleEdit = (faq) => {
    setEditingId(faq._id);
    setFormData({
      question: faq.question,
      keywords: (faq.keywords || []).join(", "),
      answer: faq.answer,
      isActive: faq.isActive,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this FAQ?")) return;

    try {
      await axios.delete(`${API_BASE}/api/faqs/${id}`);
      fetchFaqs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete FAQ");
    }
  };

  const handleToggle = async (faq) => {
    try {
      await axios.put(`${API_BASE}/api/faqs/${faq._id}`, { isActive: !faq.isActive });
      fetchFaqs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to toggle FAQ status");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">WhatsApp FAQ Admin Panel</h1>

        {error && <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">{error}</div>}

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">{formTitle}</h2>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <input
              className="rounded border border-gray-300 p-2"
              name="question"
              placeholder="Question"
              value={formData.question}
              onChange={handleChange}
              required
            />
            <input
              className="rounded border border-gray-300 p-2"
              name="keywords"
              placeholder="Keywords (comma separated)"
              value={formData.keywords}
              onChange={handleChange}
            />
            <textarea
              className="min-h-28 rounded border border-gray-300 p-2"
              name="answer"
              placeholder="Answer"
              value={formData.answer}
              onChange={handleChange}
              required
            />
            <label className="flex items-center gap-2 text-sm font-medium">
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
              Active
            </label>
            <div className="flex gap-2">
              <button className="rounded bg-blue-600 px-4 py-2 font-medium text-white" type="submit">
                {editingId ? "Update FAQ" : "Create FAQ"}
              </button>
              {editingId && (
                <button
                  className="rounded bg-gray-300 px-4 py-2 font-medium text-gray-800"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="overflow-x-auto rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">FAQ List</h2>
          {loading ? (
            <p>Loading FAQs...</p>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-2">Question</th>
                  <th className="p-2">Keywords</th>
                  <th className="p-2">Answer</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {faqs.map((faq) => (
                  <tr className="border-b" key={faq._id}>
                    <td className="p-2">{faq.question}</td>
                    <td className="p-2">{(faq.keywords || []).join(", ")}</td>
                    <td className="p-2">{faq.answer}</td>
                    <td className="p-2">
                      <button
                        className={`rounded px-2 py-1 text-xs font-semibold ${
                          faq.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => handleToggle(faq)}
                        type="button"
                      >
                        {faq.isActive ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="p-2">
                      <div className="flex gap-2">
                        <button
                          className="rounded bg-yellow-400 px-3 py-1 text-xs font-semibold text-black"
                          onClick={() => handleEdit(faq)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          className="rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white"
                          onClick={() => handleDelete(faq._id)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!faqs.length && (
                  <tr>
                    <td className="p-4 text-center text-gray-500" colSpan="5">
                      No FAQs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
