/**
 * Deploy as a Google Apps Script web app that executes as your Google account.
 * Add Script Properties: DELIVERY_SHARED_SECRET, then ZIP_FILE_<CODE> for each kit.
 * A purchase is emailed only when the signed Razorpay webhook is forwarded by Worker.
 */
const PRODUCT_LABELS = {
  AI_WORK: "Telugu AI Work & Local Business Kit",
  HOME_FOOD: "Telugu Home Food Seller Kit",
  MONEY_MAP: "Money Map: Telugu Budget Workbook",
  ANDROID_SAFE: "Android Smart & Safe Telugu Guide",
  SCREEN_STORY: "Telugu Screen Story Lab"
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const props = PropertiesService.getScriptProperties();
    if (!constantTimeEqual_(String(data.secret || ""), props.getProperty("DELIVERY_SHARED_SECRET") || "")) {
      return json_({ ok: false, error: "unauthorized" });
    }
    const productName = PRODUCT_LABELS[data.productCode];
    const email = String(data.email || "").trim();
    const paymentId = String(data.paymentId || "").trim();
    if (!productName || !email || !paymentId) return json_({ ok: false, error: "missing fields" });

    const sentKey = "SENT_" + paymentId;
    if (props.getProperty(sentKey)) return json_({ ok: true, duplicate: true });
    const fileId = props.getProperty("ZIP_FILE_" + data.productCode);
    if (!fileId) return json_({ ok: false, error: "file not configured" });
    const file = DriveApp.getFileById(fileId);
    const attachment = file.getBlob().setName(file.getName());
    MailApp.sendEmail({
      to: email,
      name: "Raw Digital Works",
      subject: "Your " + productName + " download",
      body: "Hello,\n\nThank you for your purchase. Your " + productName + " ZIP file is attached.\n\nIf you need help, reply to this email or WhatsApp 7995115661.\n\nRaw Digital Works",
      attachments: [attachment]
    });
    props.setProperty(sentKey, new Date().toISOString());
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
function constantTimeEqual_(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
