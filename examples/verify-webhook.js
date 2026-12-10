import crypto from 'crypto';

/**
 * Verify a Wasl webhook signature (HMAC-SHA256).
 * Full documentation: https://wasl.earthsoftwares.online/docs/reference/webhooks
 */
export function verifyWaslWebhookSignature(rawBody, signatureHeader, webhookSecret) {
  if (!rawBody || !signatureHeader || !webhookSecret) {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(String(signatureHeader).replace(/^sha256=/, ''), 'utf8');

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
