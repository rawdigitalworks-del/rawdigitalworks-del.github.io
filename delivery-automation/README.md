# Automatic product email delivery

This implementation keeps paid ZIPs out of the public GitHub Pages site. Razorpay posts a signed `payment_link.paid` event to a Cloudflare Worker. The Worker validates Razorpay's signature, identifies the link, and forwards only the buyer email, payment ID, and product code to a private Google Apps Script web app. Apps Script sends the matching private Drive ZIP from the Google account that deploys it.

## Current wired payment links

- Telugu AI Work & Local Business Kit — `plink_UE7dk2Uhht45dc`
- Telugu Home Food Seller Kit — `plink_UE7eDYMv6g7EfD`
- Money Map — `plink_UE7elbdhZaZ90y`
- Android Smart & Safe Telugu Guide — `plink_UE7fCYS6En6RBo`
- Telugu Screen Story Lab — `plink_UE7ffWIr111a9D`

## Owner setup required before delivery can run

1. Sign in to Google as `rawdigitalworks@gmail.com`, create a Google Apps Script project, paste `gmail-delivery.gs`, and authorize Drive and Gmail. Deploy it as a Web App executing as you, accessible to anyone. Copy the deployed URL.
2. Upload the five ZIPs from the local `outputs/digital-products` folder to a private Google Drive folder. Add the resulting file IDs in Apps Script project Settings → Script properties as `ZIP_FILE_AI_WORK`, `ZIP_FILE_HOME_FOOD`, `ZIP_FILE_MONEY_MAP`, `ZIP_FILE_ANDROID_SAFE`, and `ZIP_FILE_SCREEN_STORY`.
3. Set `DELIVERY_SHARED_SECRET` in Apps Script Script properties and in Cloudflare Worker secrets. Use a long random secret; never put it in GitHub or the site.
4. Deploy `worker.js` as a Cloudflare Worker. Set Worker secrets `RAZORPAY_WEBHOOK_SECRET`, `GAS_SHARED_SECRET`, and `GMAIL_DELIVERY_WEBAPP_URL` (the Apps Script URL). Keep all three out of the repository.
5. In Razorpay Live dashboard, add a webhook pointing to the Worker URL, select `payment_link.paid`, and use a new webhook secret as `RAZORPAY_WEBHOOK_SECRET`.
6. Confirm a real ₹99+ link is paid or use Razorpay's supported webhook test flow. Verify the buyer gets the attachment and the Worker returns 200. Do not claim delivery is automatic until this succeeds.

## Limits and safety

- The Apps Script code is configured for the five new links above. Existing 21-Day Job Kit and older site products need their exact live Razorpay payment-link IDs added to `PRODUCT_BY_LINK` before they can trigger delivery.
- The payment event must include buyer email in `payment.entity.email` or `payment_link.entity.customer.email`; otherwise the Worker rejects the event rather than emailing an unverified address.
- Apps Script has Gmail sending quotas and attachment limits. The current ZIPs are small, but delivery should be monitored.
- `payment_link.paid` events can be retried safely: the Apps Script records each payment ID and avoids sending duplicates.
- This chat cannot sign into or authorize the owner's Google/Cloudflare/Razorpay accounts. The owner setup steps above are required to activate it.
