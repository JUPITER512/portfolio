import toast from "react-hot-toast";

const base = {
  duration: 3500,
  position: "bottom-left",
  style: {
    background: "#111318",
    color: "#ffffff",
    borderRadius: "12px",
    fontSize: "15px",
    padding: "12px 16px",
  },
  ariaProps: { role: "status", "aria-live": "polite" },
};

// One id so loading -> success/error replaces the same toast
const ID = "contact-form";

export const notify = (msg) => toast.success(msg, { ...base, id: ID, icon: null });
export const loading = (msg) => toast.loading(msg, { ...base, id: ID, duration: Infinity });
export const error = (msg) => toast.error(msg, { ...base, id: ID, icon: null });
