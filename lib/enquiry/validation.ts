/**
 * Contact form validation, shared by the browser (instant feedback) and the server (authoritative).
 * Rules and messages are the ones on BNYPay.Web/Models/ContactFormModel.cs.
 */
import { parseTopic, type EnquiryTopic } from "../content";

export const FIELDS = ["Name", "BusinessName", "Email", "Phone", "Website", "Topic", "Message", "Consent"] as const;
export type Field = (typeof FIELDS)[number];

export interface EnquiryValues {
  Name: string;
  BusinessName: string;
  Email: string;
  Phone: string;
  Website: string;
  Topic: string;
  Message: string;
  Consent: boolean;
}

export type FieldErrors = Partial<Record<Field, string>>;

// [EmailAddress] only checks for an "@"; this also requires a domain ending such as .com or .in.
const EMAIL_REGEX = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
// Indian numbers: 10 digits, optionally prefixed with +91, 91 or 0 (mobile or landline with STD code).
// Other countries: + and country code, 8 to 15 digits in total. Spaces and hyphens are allowed between digits.
const PHONE_REGEX =
  /^(?:(?:(?:\+91|0091|91|0)[\s-]?)?(?=(?:\D*\d){10}$)[1-9][\d\s-]*|\+(?!91)[1-9](?=(?:\D*\d){7,14}$)[\d\s-]*)$/;

const isBlank = (v: string) => v.trim().length === 0;

/** Same test as .NET's [EmailAddress]: exactly one "@", not first or last. */
function looksLikeEmail(v: string) {
  const at = v.indexOf("@");
  return at > 0 && at === v.lastIndexOf("@") && at !== v.length - 1;
}

/** An absolute http(s) or ftp address with a real host name. */
function isUrl(v: string) {
  if (!/^(https?|ftp):\/\//i.test(v)) return false;
  try {
    const u = new URL(v);
    return u.hostname.includes(".") && !u.hostname.startsWith(".") && !u.hostname.endsWith(".");
  } catch {
    return false;
  }
}

/** Returns the first error for one field, or undefined when it is valid. */
export function validateField(field: Field, values: EnquiryValues): string | undefined {
  switch (field) {
    case "Name": {
      const v = values.Name;
      if (isBlank(v)) return "Please enter your full name.";
      if (v.length > 100) return "Name must be 100 characters or fewer.";
      return;
    }
    case "BusinessName":
      if (values.BusinessName.length > 150) return "Business name must be 150 characters or fewer.";
      return;
    case "Email": {
      const v = values.Email;
      if (isBlank(v)) return "Please enter your email address.";
      if (!looksLikeEmail(v)) return "Please enter a valid email address.";
      if (!EMAIL_REGEX.test(v)) return "Please enter a valid email address, e.g. name@company.com.";
      if (v.length > 254) return "The field Work email must be a string with a maximum length of 254.";
      return;
    }
    case "Phone": {
      const v = values.Phone;
      if (v === "") return;
      if (!PHONE_REGEX.test(v)) {
        return "Please enter a valid phone number: a 10-digit Indian number, or + and the country code for other countries.";
      }
      if (v.length > 20) return "Phone number must be 20 characters or fewer.";
      return;
    }
    case "Website": {
      const v = values.Website;
      if (v === "") return;
      if (!isUrl(v)) return "Please enter a full website address, starting with https://";
      if (v.length > 200) return "The field Business website must be a string with a maximum length of 200.";
      return;
    }
    case "Topic":
      if (!parseTopic(values.Topic)) return "Please choose what your enquiry is about.";
      return;
    case "Message": {
      const v = values.Message;
      if (isBlank(v)) return "Please tell us a little about your enquiry.";
      if (v.length < 10 || v.length > 2000) return "Please write between 10 and 2,000 characters.";
      return;
    }
    case "Consent":
      if (!values.Consent) return "Please confirm you agree so we can respond to your enquiry.";
      return;
  }
}

export function validateEnquiry(values: EnquiryValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const f of FIELDS) {
    const e = validateField(f, values);
    if (e) errors[f] = e;
  }
  return errors;
}

/** Reads the form fields from posted form data. Blank optional fields become "". */
export function readEnquiry(form: FormData): EnquiryValues & { Fax: string } {
  const s = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v : "";
  };
  return {
    Name: s("Name"),
    BusinessName: s("BusinessName"),
    Email: s("Email"),
    Phone: s("Phone"),
    Website: s("Website"),
    Topic: s("Topic"),
    Message: s("Message"),
    // The checkbox posts "true" when ticked.
    Consent: form.getAll("Consent").some((v) => v === "true" || v === "on"),
    Fax: s("Fax"),
  };
}

export interface ValidEnquiry {
  name: string;
  businessName: string | null;
  email: string;
  phone: string | null;
  website: string | null;
  topic: EnquiryTopic;
  message: string;
  consent: true;
}
