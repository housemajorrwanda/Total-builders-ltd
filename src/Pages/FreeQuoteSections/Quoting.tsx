import { BiPhoneCall } from "react-icons/bi";
import { BsPersonBadge } from "react-icons/bs";
import { CgMail } from "react-icons/cg";
import { FaLocationPin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import axios from "axios";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { url } from "../../url";

type QuoteFormData = {
  name: string;
  email: string;
  message: string;
  attachment: File | null;
};

const MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_ATTACHMENT_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const Quoting = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: "",
    email: "",
    message: "",
    attachment: null,
  });
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{ type: "success" | "error" | ""; message: string }>({
    type: "",
    message: "",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === "attachment" && e.target instanceof HTMLInputElement) {
      const file = e.target.files?.[0] ?? null;
      if (file) {
        if (file.size > MAX_ATTACHMENT_SIZE) {
          setResponse({ type: "error", message: "Attachment is too large. Maximum size is 10MB." });
          e.target.value = "";
          setFormData((prev) => ({ ...prev, attachment: null }));
          return;
        }
        if (ALLOWED_ATTACHMENT_TYPES.length && !ALLOWED_ATTACHMENT_TYPES.includes(file.type) && file.type !== "") {
          setResponse({
            type: "error",
            message: "Unsupported file type. Please upload a PDF, image, or Word document.",
          });
          e.target.value = "";
          setFormData((prev) => ({ ...prev, attachment: null }));
          return;
        }
      }
      setResponse({ type: "", message: "" });
      setFormData((prev) => ({ ...prev, attachment: file }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResponse({ type: "", message: "" });

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setResponse({ type: "error", message: "Please fill in your name, email, and message." });
      return;
    }

    setLoading(true);

    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("message", message);
    if (formData.attachment) {
      data.append("attachment", formData.attachment);
    }

    try {
      const res = await axios.post(`${url}/api/submit-quote/`, data);
      setResponse({
        type: "success",
        message: res.data?.message || "Quote request sent successfully. We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", message: "", attachment: null });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      let messageText = "Failed to send message. Please try again.";
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          messageText = "Network error. Please check your connection and try again.";
        } else if (err.response.status === 400) {
          messageText = "Please check your details and try again.";
        } else if (err.response.status >= 500) {
          messageText = "Server error. Please try again later.";
        }
      }
      console.error("Quote submission failed:", err);
      setResponse({ type: "error", message: messageText });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#02044A] w-[90vw] my-3 rounded-md md:rounded-3xl mx-auto px-3 md:px-8 flex flex-col gap-y-4 md:flex-row md:gap-x-20 justify-between py-6 md:py-12">
      <div className="flex flex-col gap-y-3 md:gap-y-7">
        <div className="flex flex-col gap-y-2">
          <h1 className="text-white font-bold text-2xl md:text-4xl">Get A Quote</h1>
          <p className="text-white">
            Fill the form and our team will get back to <br /> you within 24 hours.
          </p>
        </div>
        <div className="flex flex-col text-white gap-y-3 py-7">
          <a href="tel:+250783115599" className="flex flex-row items-center gap-x-2 hover:border border-[#2C68CF] rounded-lg py-3 px-2 transition-colors duration-200">
            <BiPhoneCall color="#2C68CF" size={20} aria-hidden="true" />
            <p>+250 783 115 599</p>
          </a>
          <a href="mailto:totalbuilderslimited@gmail.com" className="flex flex-row items-center gap-x-2 hover:border border-[#2C68CF] rounded-lg py-3 px-2 transition-colors duration-200">
            <MdEmail color="#2C68CF" size={20} aria-hidden="true" />
            <p className="break-all">totalbuilderslimited@gmail.com</p>
          </a>
          <div className="flex flex-row items-center gap-x-2 hover:border border-[#2C68CF] rounded-lg py-3 px-2 transition-colors duration-200">
            <FaLocationPin color="#2C68CF" size={20} aria-hidden="true" />
            <p>Nduba, Gasabo, Kigali City, Rwanda</p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg py-4 md:py-6 md:w-[40vw] w-full px-3 gap-y-4 flex flex-col"
        noValidate
      >
        <div className="flex flex-col w-[90%] mx-auto gap-y-1">
          <label htmlFor="quote-name" className="text-gray-600 text-sm font-medium">
            Your Name
          </label>
          <div className="flex flex-row items-center border border-gray-300 gap-x-3 py-2 px-3 rounded-lg focus-within:border-[#2C68CF]">
            <BsPersonBadge size={20} className="text-gray-400 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              name="name"
              id="quote-name"
              autoComplete="name"
              className="outline-none text-gray-700 w-full bg-transparent"
              placeholder="Your full name"
            />
          </div>
        </div>

        <div className="flex flex-col w-[90%] mx-auto gap-y-1">
          <label htmlFor="quote-email" className="text-gray-600 text-sm font-medium">
            Email
          </label>
          <div className="flex flex-row items-center border border-gray-300 gap-x-3 py-2 px-3 rounded-lg focus-within:border-[#2C68CF]">
            <CgMail size={20} className="text-gray-400 shrink-0" aria-hidden="true" />
            <input
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              name="email"
              id="quote-email"
              autoComplete="email"
              className="outline-none text-gray-700 w-full bg-transparent"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="flex flex-col w-[90%] mx-auto gap-y-1">
          <label htmlFor="quote-message" className="text-gray-600 text-sm font-medium">
            Message
          </label>
          <textarea
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            name="message"
            id="quote-message"
            className="outline-none border rounded-lg min-h-[120px] px-3 py-2 border-gray-300 text-gray-700 focus:border-[#2C68CF]"
          />
        </div>

        <div className="flex flex-col gap-y-1 w-[90%] mx-auto">
          <label htmlFor="quote-attachment" className="text-gray-600 text-sm font-medium">
            Attachment <span className="text-gray-400 font-normal">(optional, PDF/image/Word, max 10MB)</span>
          </label>
          <input
            type="file"
            onChange={handleChange}
            name="attachment"
            id="quote-attachment"
            ref={fileInputRef}
            accept=".pdf,.doc,.docx,image/*"
            className="border border-gray-300 bg-gray-50 py-2 rounded-md w-full px-3 text-sm text-gray-700"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`bg-[#2C68CF] py-3 px-7 rounded-lg self-end mr-[5%] text-white font-medium hover:bg-[#2C68CF]/90 transition-colors ${
            loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {response.message && (
          <p
            className={`text-sm text-center px-4 ${
              response.type === "success" ? "text-green-600" : "text-red-600"
            }`}
            role="status"
            aria-live="polite"
          >
            {response.message}
          </p>
        )}
      </form>
    </div>
  );
};

export default Quoting;
