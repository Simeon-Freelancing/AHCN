// The three forms. Add, remove or reword a field here: the page, the checks and the email all follow.
export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "textarea" | "select";
  wide?: boolean;
  optional?: boolean;
  autoComplete?: string;
  options?: string[];
};
export type FormDef = {
  subject: string;
  /** Name of the environment variable holding the inbox that receives this form */
  inbox: "EMAIL_TO_REGISTRATIONS" | "EMAIL_TO_PARTNERSHIPS" | "EMAIL_TO_CONTACT";
  button: string;
  doneTitle: string;
  doneText: string;
  fields: Field[];
};

const person: Field = { name: "person", label: "Your name", type: "text", autoComplete: "name" };
const role: Field = { name: "role", label: "Your role", type: "text", autoComplete: "organization-title" };
const email: Field = { name: "email", label: "Email", type: "email", autoComplete: "email" };

export const FORMS = {
  company: {
    subject: "Company registration",
    inbox: "EMAIL_TO_REGISTRATIONS",
    button: "Register your company",
    doneTitle: "Thank you for registering",
    doneText: "We will review your registration and email you to say whether it is approved or not. If it is approved, you may begin the procedure for full membership.",
    fields: [
      person,
      { name: "business", label: "Company", type: "text", autoComplete: "organization" },
      role,
      email,
      { name: "about", label: "What does the business do?", type: "textarea", wide: true },
      { name: "help", label: "What help do you need most?", type: "select", wide: true, options: ["Funding", "Suppliers", "Distribution and buyers", "Software and technology", "Marketing and visibility", "Foreign partners", "Working with other members", "Something else"] },
      { name: "more", label: "Tell us more about that need", type: "textarea", wide: true, optional: true },
    ],
  },
  partner: {
    subject: "Partner registration",
    inbox: "EMAIL_TO_PARTNERSHIPS",
    button: "Register as a partner",
    doneTitle: "Thank you for registering",
    doneText: "We will review your registration and email you to say whether it is approved or not. If it is approved, you may start the procedure to become a full partner.",
    fields: [
      person,
      { name: "organization", label: "Organization", type: "text", autoComplete: "organization" },
      role,
      email,
      { name: "type", label: "What kind of partner are you?", type: "select", wide: true, options: ["Bank or lender", "Investor", "Grant body or foundation", "Supplier or distributor", "Software or technology company", "Marketing or media company", "Development organization", "Trade body", "Sponsor or donor", "Something else"] },
      { name: "about", label: "What does your organization do?", type: "textarea", wide: true },
      { name: "offer", label: "How would you like to work with our members?", type: "textarea", wide: true },
    ],
  },
  contact: {
    subject: "Website message",
    inbox: "EMAIL_TO_CONTACT",
    button: "Send message",
    doneTitle: "Thank you for your message",
    doneText: "A member of our team will reply by email.",
    fields: [
      { name: "name", label: "Your name", type: "text", autoComplete: "name" },
      email,
      { name: "topic", label: "What is it about?", type: "select", wide: true, options: ["General question", "Membership", "Partnership", "News and events", "My personal data"] },
      { name: "message", label: "Message", type: "textarea", wide: true },
    ],
  },
} satisfies Record<string, FormDef>;

export type FormId = keyof typeof FORMS;
export const CONSENT = "consent";
export const HONEYPOT = "website"; // hidden box that only spam robots fill in

export function problem(field: Field, value: string) {
  const v = value.trim();
  if (!v) return field.optional ? "" : "Please fill this in.";
  if (v.length > (field.type === "textarea" ? 5000 : 200)) return "Please make this shorter.";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please enter a full email address, such as name@company.com.";
  if (field.options && !field.options.includes(v)) return "Please choose one from the list.";
  return "";
}

export function validate(id: FormId, data: FormData) {
  const errors: Record<string, string> = {};
  for (const field of FORMS[id].fields as Field[]) {
    const message = problem(field, String(data.get(field.name) ?? ""));
    if (message) errors[field.name] = message;
  }
  if (data.get(CONSENT) !== "on") errors[CONSENT] = "Please tick this box to continue.";
  return errors;
}
