import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:ajay@example.com", label: "Email" },
];

export default function ContactSection() {
  const ref = useRef(null);
  const formRef = useRef(); // ✅ IMPORTANT
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [focused, setFocused] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">
            Get in <span className="neon-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Let's build something incredible together.
          </p>

          <div className="max-w-xl mx-auto glass rounded-2xl p-8 md:p-10">

            {/* STATUS */}
            {status && (
              <div className={`mb-4 text-center font-medium ${
                status === "success" ? "text-green-400" : "text-red-400"
              }`}>
                {status === "success"
                  ? "Message sent successfully 🚀"
                  : "Failed to send ❌"}
              </div>
            )}

            {/* FORM */}
            <form
              ref={formRef}  // ✅ IMPORTANT
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();

                if (!formData.name || !formData.email || !formData.message) {
                  setStatus("error");
                  return;
                }

                setLoading(true);
                setStatus("");

                emailjs
                  .sendForm(
                    "service_7xo5q0r",
                    "template_50ch9zk",
                    formRef.current,
                    "a9zPV2BMyX2oCRCoK"
                  )
                  .then(() => {
                    setStatus("success");
                    setFormData({ name: "", email: "", message: "" });
                  })
                  .catch((error) => {
                    console.error(error);
                    setStatus("error");
                  })
                  .finally(() => {
                    setLoading(false);
                  });
              }}
            >
              {/* INPUTS */}
              {[
                { name: "name", type: "text", placeholder: "Your Name" },
                { name: "email", type: "email", placeholder: "Your Email" },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <input
                    name={field.name}  // ✅ VERY IMPORTANT
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        [field.name]: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300"
                    style={{
                      boxShadow:
                        focused === field.name
                          ? "0 0 20px hsl(270 100% 50% / 0.3)"
                          : "none",
                      borderColor:
                        focused === field.name
                          ? "hsl(270 100% 50% / 0.5)"
                          : undefined,
                    }}
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused("")}
                  />
                </div>
              ))}

              {/* TEXTAREA */}
              <div className="relative">
                <textarea
                  name="message"  // ✅ VERY IMPORTANT
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300 resize-none"
                  style={{
                    boxShadow:
                      focused === "message"
                        ? "0 0 20px hsl(270 100% 50% / 0.3)"
                        : "none",
                    borderColor:
                      focused === "message"
                        ? "hsl(270 100% 50% / 0.5)"
                        : undefined,
                  }}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused("")}
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="glow-button w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>

            {/* SOCIALS */}
            <div className="flex justify-center gap-4 mt-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-neon-violet hover:border-neon-violet/50 transition-all duration-300 hover:shadow-lg"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 0 15px hsl(270 100% 50% / 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}