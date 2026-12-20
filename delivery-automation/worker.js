const PRODUCT_BY_LINK = {
  "plink_UE7dk2Uhht45dc": { name: "Telugu AI Work & Local Business Kit", code: "AI_WORK" },
  "plink_UE7eDYMv6g7EfD": { name: "Telugu Home Food Seller Kit", code: "HOME_FOOD" },
  "plink_UE7elbdhZaZ90y": { name: "Money Map: Telugu Budget Workbook", code: "MONEY_MAP" },
  "plink_UE7fCYS6En6RBo": { name: "Android Smart & Safe Telugu Guide", code: "ANDROID_SAFE" },
  "plink_UE7ffWIr111a9D": { name: "Telugu Screen Story Lab", code: "SCREEN_STORY" }
};

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    const raw = await request.text();
    const supplied = request.headers.get("x-razorpay-signature") || "";
    const expected = await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw);
    if (!constantTimeEqual(supplied, expected)) return new Response("Invalid signature", { status: 401 });

    let event;
    try { event = JSON.parse(raw); } catch { return new Response("Invalid JSON", { status: 400 }); }
    if (event.event !== "payment_link.paid") return new Response("Ignored", { status: 200 });

    const payment = event.payload?.payment?.entity;
    const link = event.payload?.payment_link?.entity;
    const product = PRODUCT_BY_LINK[link?.id];
    const email = payment?.email || link?.customer?.email;
    const paymentId = payment?.id;
    if (!product || !email || !paymentId) return new Response("Missing product or buyer email", { status: 422 });

    const response = await fetch(env.GMAIL_DELIVERY_WEBAPP_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        secret: env.GAS_SHARED_SECRET,
        paymentId,
        email,
        productCode: product.code,
        productName: product.name
      })
    });
    if (!response.ok) return new Response("Mail delivery service unavailable", { status: 502 });
    let result;
    try { result = await response.json(); } catch { return new Response("Invalid delivery response", { status: 502 }); }
    if (!result.ok) return new Response("Delivery not accepted", { status: 502 });
    return new Response("Accepted", { status: 200 });
  }
};

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
  return [...signature].map(b => b.toString(16).padStart(2, "0")).join("");
}
function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
