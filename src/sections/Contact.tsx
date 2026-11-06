import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import Astra from "../assets/Astra.png";
import SplitText from "../components/reactbits/SplitText";
import ShinyText from "../components/reactbits/ShinyText";
import Magnet from "../components/reactbits/Magnet";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID as string;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID as string;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY as string;

type FormData = {
  name: string;
  email: string;
  idea: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;
type StatusType = "" | "sending" | "success" | "error";

const fields: { name: keyof FormData; label: string; type: "text" | "email" | "textarea" }[] = [
  { name: "name", label: "Your Name", type: "text" },
  { name: "email", label: "Your Email", type: "email" },
  { name: "idea", label: "Tell me about your idea", type: "textarea" },
];

export default function Contact() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", idea: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<StatusType>("");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.to(".astra", {
        y: -18,
        rotate: 3,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.fromTo(
        ".astra-wrap",
        { yPercent: 25, rotate: -8 },
        {
          yPercent: -10,
          rotate: 4,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.from(".contact-field", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        scrollTrigger: { trigger: ".contact-form", start: "top 85%", once: true },
      });
    },
    { scope: rootRef },
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    (Object.keys(formData) as (keyof FormData)[]).forEach((field) => {
      if (!formData[field].trim()) newErrors[field] = "Fill this field";
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { ...formData, form_name: formData.name, reply_to: formData.email },
        PUBLIC_KEY,
      );
      setStatus("success");
      setFormData({ name: "", email: "", idea: "" });
      setErrors({});
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  const inputClass = (field: keyof FormData) =>
    `peer w-full resize-none border-0 border-b bg-transparent px-0 pb-3 pt-7 text-lg text-white outline-none transition-colors placeholder-transparent focus:border-brand ${
      errors[field] ? "border-red-500" : "border-white/20"
    }`;

  return (
    <section
      id="contact"
      ref={rootRef}
      className="relative w-full overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-3 via-brand-2 to-brand opacity-25 blur-[180px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-display text-xs font-semibold text-brand">(08)</span>
          <span className="h-px w-10 bg-gradient-to-r from-brand to-brand-2" />
          <ShinyText text="Contact" className="text-xs font-semibold uppercase tracking-[0.3em]" />
        </div>

        <SplitText
          tag="h2"
          text="Let's build something"
          splitType="words, chars"
          mask="lines"
          stagger={0.02}
          className="font-display text-[11vw] font-extrabold leading-[0.95] tracking-tighter text-white md:text-[7.5vw] xl:text-[7rem]"
        />
        <SplitText
          tag="p"
          text="great together."
          splitType="words, chars"
          mask="lines"
          stagger={0.02}
          className="font-display text-[11vw] font-extrabold leading-[0.95] tracking-tighter text-outline md:text-[7.5vw] xl:text-[7rem]"
        />

        <div className="mt-16 grid grid-cols-1 items-center gap-16 lg:mt-24 lg:grid-cols-2">
          <div className="astra-wrap relative order-2 flex justify-center lg:order-1">
            <div className="absolute inset-10 rounded-full bg-brand/20 blur-[90px]" />
            <img
              src={Astra}
              alt="Astronaut"
              className="astra relative w-72 select-none object-contain md:w-[460px]"
            />
          </div>

          <form className="contact-form order-1 flex flex-col gap-8 lg:order-2" onSubmit={handleSubmit} noValidate>
            {fields.map((f) => (
              <div key={f.name} className="contact-field relative">
                {f.type === "textarea" ? (
                  <textarea
                    id={f.name}
                    name={f.name}
                    rows={4}
                    placeholder={f.label}
                    value={formData[f.name]}
                    onChange={handleChange}
                    className={inputClass(f.name)}
                  />
                ) : (
                  <input
                    id={f.name}
                    type={f.type}
                    name={f.name}
                    placeholder={f.label}
                    value={formData[f.name]}
                    onChange={handleChange}
                    className={inputClass(f.name)}
                  />
                )}
                <label
                  htmlFor={f.name}
                  className="pointer-events-none absolute left-0 top-1 text-xs uppercase tracking-[0.2em] text-white/50 transition-all peer-placeholder-shown:top-7 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-brand"
                >
                  {f.label} <span className="text-red-400">*</span>
                </label>
                {errors[f.name] && (
                  <p className="mt-2 text-xs text-red-400">{errors[f.name]}</p>
                )}
              </div>
            ))}

            <div className="contact-field flex flex-wrap items-center gap-6">
              <Magnet padding={40} strength={3}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-cursor="Send"
                  className="group relative inline-flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand to-brand-2 font-display text-base font-bold text-black transition-transform disabled:opacity-60 md:h-40 md:w-40"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center gap-1">
                    {status === "sending" ? "Sending…" : "Send it"}
                    <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </button>
              </Magnet>

              {status && status !== "sending" && (
                <p
                  role="status"
                  className={`flex items-center gap-2 text-sm ${
                    status === "success" ? "text-brand-2" : "text-red-400"
                  }`}
                >
                  {status === "success" ? (
                    <>
                      <FiCheck /> Message sent successfully
                    </>
                  ) : (
                    "Something went wrong — please try again."
                  )}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
