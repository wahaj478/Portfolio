import React, { useState } from "react";
import { motion } from "framer-motion";
import ParticalBackground from "../Components/ParticalBackground";
import { send } from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    idea: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validateForm = () => {
    const required = ["name", "email", "service", "idea"];
    const newErrors = {};
    required.forEach(
      (field) =>
        !formData[field].trim() && (newErrors[field] = "This field is required")
    );
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("sending");

    try {
      await send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          ...formData,
          title: "Website Contact",
          form_name: formData.name,
          reply_to: formData.email,
        },
        PUBLIC_KEY
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        service: "",
        idea: "",
      });
    } catch (err) {
      console.error("Email Error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden px-4 sm:px-6 py-16 text-white"
    >
      <ParticalBackground />

      <motion.div
        className="relative z-10 w-full max-w-4xl bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="flex flex-col">
            <label className="mb-2 sm:text-lg lg:text-sm">Your Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`p-3 rounded-lg bg-white/10 border ${errors.name ? "border-red-500" : "border-white/20"
                } focus:outline-none focus:border-blue-500`}
              placeholder="Name"
            />
            {errors.name && (
              <span className="text-red-500 text-xs mt-1">
                {errors.name}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <label className="mb-2 sm:text-lg lg:text-sm">Your Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`p-3 rounded-lg bg-white/10 border ${errors.email ? "border-red-500" : "border-white/20"
                } focus:outline-none focus:border-blue-500`}
              placeholder="example@email.com"
            />
            {errors.email && (
              <span className="text-red-500 text-xs mt-1">
                {errors.email}
              </span>
            )}
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 sm:text-lg lg:text-sm">Service Needed *</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={`p-3 rounded-lg bg-white/10 border ${errors.service ? "border-red-500" : "border-white/20"
                } focus:outline-none focus:border-blue-500`}
            >
              <option value="" className="text-black">
                Select Service
              </option>
              <option value="Web Development" className="text-black">
                Web Development
              </option>
              <option value="Front-End Development" className="text-black">
                Front-End Development
              </option>
              <option value="Back-End Development" className="text-black">
                Back-End Development
              </option>
              <option value="Other" className="text-black">
                Other
              </option>
            </select>
            {errors.service && (
              <span className="text-red-500 text-xs mt-1">
                {errors.service}
              </span>
            )}
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 sm:text-lg lg:text-sm">Explain Your Idea *</label>
            <textarea
              name="idea"
              rows={5}
              value={formData.idea}
              onChange={handleChange}
              className={`p-3 rounded-lg bg-white/10 border ${errors.idea ? "border-red-500" : "border-white/20"
                } focus:outline-none focus:border-blue-500`}
              placeholder="Describe your Idea..."
            />
            {errors.idea && (
              <span className="text-red-500 text-xs mt-1">
                {errors.idea}
              </span>
            )}
          </div>

          <div className="md:col-span-2 flex flex-col items-center gap-4 mt-4">
            {status && (
              <p
                className={`text-sm ${status === "success"
                    ? "text-green-500"
                    : status === "error"
                      ? "text-red-500"
                      : "text-yellow-400"
                  }`}
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "success"
                    ? "Message sent successfully ✅"
                    : "Something went wrong ❌"}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={status === "sending"}
              className="w-full sm:w-auto px-10 py-3 rounded-full bg-blue-600 hover:bg-blue-700 font-semibold transition disabled:opacity-60"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}

export default Contact;