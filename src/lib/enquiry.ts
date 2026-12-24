export interface Enquiry { name: string; email: string; topic: string; message: string }
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Used by the form in the browser and again by the server. */
export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Please enter your name.";
  else if (e.name.length > 120) errors.name = "Please use 120 characters or fewer.";
  if (!e.email.trim()) errors.email = "Please enter your email address.";
  else if (e.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim())) errors.email = "Please enter a full email address, such as name@example.com.";
  if (!e.topic.trim() || e.topic.length > 200) errors.topic = "Please choose a subject.";
  if (e.message.trim().length < 10) errors.message = "Please write a little more, at least 10 characters.";
  else if (e.message.length > 4000) errors.message = "Please use 4,000 characters or fewer.";
  return errors;
}
