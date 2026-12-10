# Wasl (وصل) — Automated InstaPay & Egyptian Mobile Wallet Payment Reconciliation

**Website:** https://wasl.earthsoftwares.online/  
**Documentation:** https://wasl.earthsoftwares.online/docs  
**WooCommerce Guide:** https://wasl.earthsoftwares.online/docs/integrations/woocommerce  
**Blog & Guides:** https://wasl.earthsoftwares.online/blog  
**LLMs & AI Agents Index:** https://wasl.earthsoftwares.online/llms.txt  
**OpenAPI 3.1 Spec:** https://wasl.earthsoftwares.online/openapi.json  

> **Wasl (وصل / WaslPay)** is a **non-custodial** payment verification and order-reconciliation platform for Egyptian e-commerce merchants. It automates order confirmation for **InstaPay**, **Vodafone Cash**, **Orange Money**, **Etisalat Money (e& Money)**, and **WE Pay** transfers with **0% transaction fees** and no fund custody.

---

## Why Merchants & Developers Use Wasl

- **0% Transaction Fees:** Keep 100% of your revenue. Funds transfer directly from your customer's bank or mobile wallet into your own registered Egyptian bank account or mobile wallet.
- **No Commercial Register or Gateway Paperwork Required:** Start your **14-day free trial** in minutes.
- **Supported Egyptian Channels:**
  - **InstaPay (IPN)**
  - **Vodafone Cash**
  - **Orange Money**
  - **Etisalat Money (e& Money)**
  - **WE Pay**
- **Eliminates Manual Screenshot Checking:** No more WhatsApp receipt verification or fake-screenshot fraud.
- **Integration Options:**
  - **[WaslPay for WooCommerce](https://wasl.earthsoftwares.online/docs/integrations/woocommerce):** Configuration-first WordPress/WooCommerce plugin with HPOS support.
  - **[Hosted Checkout](https://wasl.earthsoftwares.online/docs/integrations/hosted-checkout):** Create a session via `POST /api/v1/sessions` and redirect shoppers to Wasl-managed checkout.
  - **[Headless Checkout](https://wasl.earthsoftwares.online/docs/integrations/headless-checkout):** Keep your own checkout UI and confirm orders via signed webhooks or server status lookup.

---

## Quick Webhook Verification Example (Node.js)

Always verify orders authoritatively using Wasl's signed webhooks or server-side status lookup — never treat a screenshot upload or redirect alone as proof of payment.

See [`examples/verify-webhook.js`](./examples/verify-webhook.js) and the full [Webhooks Documentation](https://wasl.earthsoftwares.online/docs/reference/webhooks).

---

## نبذة بالعربية — منصة وصل (Wasl)

**منصة وصل** هي نظام برمجي لأتمتة التحقق من مدفوعات **إنستاباي (InstaPay)** والمحافظ الإلكترونية في مصر (**فودافون كاش**، **أورنج كاش**، **اتصالات كاش**، **وي باي**) وتأكيد طلبات المتاجر الإلكترونية تلقائياً **بدون عمولات على المعاملات (0%)** وبدون أوراق رسمية.

- **الموقع الرسمي:** https://wasl.earthsoftwares.online/
- **التوثيق الكامل:** https://wasl.earthsoftwares.online/docs
- **دليل ربط متاجر WooCommerce:** https://wasl.earthsoftwares.online/docs/integrations/woocommerce
- **دليل الأتمتة المالية للمتاجر المصرية:** https://wasl.earthsoftwares.online/blog/dalil-al-taswiya-al-maliyya

---

## Official Links

- **Product & Pricing:** https://wasl.earthsoftwares.online/
- **Developer Docs:** https://wasl.earthsoftwares.online/docs
- **REST API Reference:** https://wasl.earthsoftwares.online/docs/reference/rest-api
- **Payment Channels:** https://wasl.earthsoftwares.online/docs/payment-channels
- **AI Integration & Prompts:** https://wasl.earthsoftwares.online/docs/ai-integration/prompts
- **LinkedIn:** https://www.linkedin.com/company/wasl-eg/home
- **Facebook:** https://www.facebook.com/profile.php?id=61596112815142
