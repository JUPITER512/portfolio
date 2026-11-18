import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { notify, loading, error } from "@utils/ToastFunction";
import { ArrowUpRight, Reveal } from "@components/ui";
import { typeWriterJsonObject } from "@data/Data.json";

const { contactMe } = typeWriterJsonObject;

const emailPattern = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

const fields = [
  { id: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Jane Doe" },
  { id: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "jane@company.com" },
  { id: "message", label: "Message", type: "textarea", placeholder: "Tell me a little about the project or role" },
];

const schema = yup
  .object({
    email: yup.string().email("Invalid email format").required("Email is required"),
    name: yup
      .string()
      .required("Name is required")
      .matches(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),
    message: yup.string().required("Message is required"),
  })
  .required();

const inputBase =
  "mt-2 w-full rounded-xl border bg-canvas px-4 py-3 text-[16px] text-ink outline-none transition placeholder:text-ink-muted/70 focus:bg-white focus:ring-4";

export default function Contact() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isDirty, isValid },
    reset,
  } = useForm({ resolver: yupResolver(schema), mode: "onChange" });

  const [debouncedEmailError, setDebouncedEmailError] = useState("");
  const [copied, setCopied] = useState(false);
  const enteredEmail = watch("email");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedEmailError(enteredEmail && !emailPattern.test(enteredEmail) ? "Invalid email format" : "");
    }, 1000);
    return () => clearTimeout(timer);
  }, [enteredEmail]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactMe.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the address");
    }
  };

  const sendEmail = async (data) => {
    loading("Sending your message...");
    try {
      await emailjs.send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          to_name: import.meta.env.VITE_TO_NAME,
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        { publicKey: import.meta.env.VITE_PUBLIC_KEY }
      );
      notify("Thanks, your message is on its way.");
      reset();
    } catch (err) {
      console.error("Failed to send email:", err);
      error("Something went wrong. Please email me directly.");
    }
  };

  const disabled = isSubmitting || !isValid || !isDirty;

  return (
    <section id="contact" className="bg-cobalt py-24 text-white selection:bg-white selection:text-cobalt md:py-32">
      <Toaster />
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-x-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow !text-white/70">Contact</p>
          <h2 className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] !text-white">
            Have a project or role in mind? <span className="em">Let&apos;s talk.</span>
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-white/80">
            Email is the quickest way to reach me. I&apos;m happy to talk through a role, a project or anything
            I&apos;ve built.
          </p>

          <div className="mt-10 rounded-2xl bg-white/10 p-5 ring-1 ring-inset ring-white/20">
            <p className="text-[13px] text-white/70">Email</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <a href={`mailto:${contactMe.email}`} className="link break-all text-lg font-medium">
                {contactMe.email}
              </a>
              <button
                onClick={copyEmail}
                aria-live="polite"
                className="btn !min-h-[36px] bg-white !px-4 text-[14px] text-cobalt hover:bg-white/90"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href={contactMe.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              LinkedIn <ArrowUpRight />
            </a>
            <a href={contactMe.github} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              GitHub <ArrowUpRight />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit(sendEmail)}
            noValidate
            className="grid gap-5 rounded-3xl bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(10,20,80,0.6)] sm:grid-cols-2 sm:p-8"
          >
            <p className="text-lg font-medium sm:col-span-2">Send a message</p>
            {fields.map(({ id, label, type, autoComplete, placeholder }) => {
              const message = errors[id]?.message || (id === "email" && debouncedEmailError);
              const state = message
                ? "border-red-600 focus:ring-red-600/15"
                : "border-line focus:border-cobalt focus:ring-cobalt/15";
              return (
                <div key={id} className={type === "textarea" ? "sm:col-span-2" : ""}>
                  <label htmlFor={id} className="text-[14px] font-medium text-ink">
                    {label}
                  </label>
                  {type === "textarea" ? (
                    <textarea
                      {...register(id)}
                      id={id}
                      rows={5}
                      placeholder={placeholder}
                      aria-invalid={!!message}
                      aria-describedby={message ? `${id}-error` : undefined}
                      className={`${inputBase} ${state} resize-none`}
                    />
                  ) : (
                    <input
                      {...register(id)}
                      id={id}
                      type={type}
                      autoComplete={autoComplete}
                      placeholder={placeholder}
                      aria-invalid={!!message}
                      aria-describedby={message ? `${id}-error` : undefined}
                      className={`${inputBase} ${state}`}
                    />
                  )}
                  {message && (
                    <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-700">
                      {message}
                    </p>
                  )}
                </div>
              );
            })}
            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
              <p className="text-[13px] text-ink-muted">All fields are required.</p>
              <button
                type="submit"
                disabled={disabled}
                className="btn-primary disabled:cursor-not-allowed disabled:bg-ink/15 disabled:text-ink-muted disabled:shadow-none"
              >
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
