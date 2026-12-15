import { BsBuildingsFill } from "react-icons/bs";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { url } from "../../url";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialForm: ContactFormData = { name: "", email: "", phone: "", message: "" };

const FindUs = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState<{ type: "success" | "error" | ""; message: string }>({
    type: "",
    message: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResponse({ type: "", message: "" });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.message) {
      setResponse({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${url}/api/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success !== false) {
        setResponse({
          type: "success",
          message: data?.message || "Message sent successfully. We'll get back to you soon.",
        });
        setFormData(initialForm);
      } else {
        setResponse({
          type: "error",
          message: data?.message || "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setResponse({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-screen py-6 md:py-20 ">
      <div className="w-[90vw] md:w-[80vw] mx-auto flex flex-col items-center">
        <div className="flex flex-row items-center gap-x-2">
          <BsBuildingsFill aria-hidden="true" />
          <p>Map</p>
        </div>
        <h4 className="text-2xl md:text-5xl py-3">Find Us On Google</h4>
        <p className="text-center text-[#454F5E]">Locate and visit us, or send us a message about your next project.</p>
        <div className="w-[100%] flex flex-col gap-y-6 md:flex-row md:gap-x-12 py-12 md:py-20">
          <div className="flex-1 w-full md:w-[40vw] h-[50vh] md:h-[80vh] rounded-2xl overflow-hidden min-h-[320px]">
            <iframe
              title="Total Builders Ltd location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15949.984244716037!2d30.071500401275202!3d-1.9549582184369891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca689327873a5%3A0x261a284b41a40b31!2sKimihurura%2C%20Kigali!5e0!3m2!1sen!2srw!4v1745265609633!5m2!1sen!2srw"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="flex-1 flex flex-col py-6 md:py-10 bg-[#FEF9E1] rounded-2xl px-4 md:px-8">
            <h2 className="text-xl md:text-3xl py-4">Submit a Request</h2>
            <form onSubmit={handleSubmit} className="gap-y-4 flex flex-col" noValidate>
              <div className="flex flex-col gap-y-1">
                <label htmlFor="contact-name">Name <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  onChange={handleChange}
                  value={formData.name}
                  required
                  className="border border-[#0f172a]/30 rounded p-3 bg-white outline-none focus:border-[#FD9800]"
                  placeholder="Enter full name"
                />
              </div>
              <div className="flex flex-col gap-y-1">
                <label htmlFor="contact-email">Email <span className="text-red-600">*</span></label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  onChange={handleChange}
                  value={formData.email}
                  required
                  className="border border-[#0f172a]/30 rounded p-3 bg-white outline-none focus:border-[#FD9800]"
                  placeholder="Enter email address"
                />
              </div>
              <div className="flex flex-col gap-y-1">
                <label htmlFor="contact-phone">Phone Number <span className="text-red-600">*</span></label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  autoComplete="tel"
                  onChange={handleChange}
                  value={formData.phone}
                  required
                  className="border border-[#0f172a]/30 rounded p-3 bg-white outline-none focus:border-[#FD9800]"
                  placeholder="Enter phone number"
                />
              </div>
              <div className="flex flex-col gap-y-1">
                <label htmlFor="contact-message">Message <span className="text-red-600">*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  onChange={handleChange}
                  value={formData.message}
                  required
                  rows={4}
                  className="border border-[#0f172a]/30 rounded p-3 bg-white outline-none focus:border-[#FD9800]"
                  placeholder="Write your message here"
                />
              </div>
              <button
                type="submit"
                className="py-3 px-8 rounded-full bg-[#FD9800] text-[#0f172a] w-fit font-bold hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </button>
              {response.message && (
                <p
                  className={`text-sm mt-2 ${response.type === "success" ? "text-green-700" : "text-red-600"}`}
                  role="status"
                  aria-live="polite"
                >
                  {response.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
