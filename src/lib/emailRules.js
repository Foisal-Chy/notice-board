// ===== Custom email rules: নিয়মগুলো শুধু এই ফাইলে বদলাও =====

// নিয়ম ১: কোন email domain দিয়ে account খোলা/login করা যাবে
export const ALLOWED_DOMAINS = ["gmail.com", "iiuc.ac.bd"];

// নিয়ম ২: কোন email "Admin" (notice দিতে পারবে)। বাকিরা Student (শুধু পড়তে পারবে)
// !!! এখানে নিজের email বসাও (ছোট হাতের অক্ষরে) !!!
export const ADMIN_EMAILS = ["foisal@gmail.com"];

function getDomain(email) {
  return email.trim().toLowerCase().split("@")[1] || "";
}

// email-এর domain অনুমোদিত কিনা (subdomain-ও চলবে, যেমন ugrad.iiuc.ac.bd)
export function isAllowedEmail(email) {
  const domain = getDomain(email);
  return ALLOWED_DOMAINS.some(
    (allowed) => domain === allowed || domain.endsWith("." + allowed),
  );
}

// ADMIN_EMAILS-এ নিজের email বসানো হয়েছে কিনা (না হলে Dashboard-এ সতর্কবার্তা আসে)
export function isAdminConfigured() {
  return !ADMIN_EMAILS.some((email) => email.startsWith("your-email"));
}

export function isAdminEmail(email) {
  return Boolean(email) && ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export function getEmailRuleMessage() {
  return `শুধু এই domain-এর email ব্যবহার করা যাবে: ${ALLOWED_DOMAINS.join(", ")}`;
}
