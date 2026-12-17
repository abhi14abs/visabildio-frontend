import { Resend } from 'resend';

interface SendMailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  bcc?: string | string[];
  replyTo?: string;
}

const DEFAULT_FROM_EMAIL = 'Visabildio <noreply@visabildio.de>';

function cleanEnvValue(value?: string): string {
  return (value || '').trim().replace(/^["']|["']$/g, '');
}

// Validate required environment variables at runtime (server-side only)
function getResendConfig() {
  const apiKey = cleanEnvValue(process.env.RESEND_API_KEY);
  const rawFromEmail =
    cleanEnvValue(process.env.RESEND_FROM_EMAIL) ||
    cleanEnvValue(process.env.EMAIL_FROM) ||
    cleanEnvValue(process.env.MAIL_FROM);
  const replyTo = cleanEnvValue(process.env.RESEND_REPLY_TO) || 'support@visabildio.de';

  if (!apiKey) {
    throw new Error('[Mail] Missing required environment variable: RESEND_API_KEY');
  }

  // Avoid Resend sandbox sender in production when a verified domain is configured.
  const isSandboxOrLegacySender =
    !rawFromEmail ||
    rawFromEmail.toLowerCase().includes('onboarding@resend.dev') ||
    rawFromEmail.toLowerCase().includes('abhivisa.com') ||
    rawFromEmail.toLowerCase().includes('pixpassvisa.com');

  const fromEmail = isSandboxOrLegacySender ? DEFAULT_FROM_EMAIL : rawFromEmail;

  return { apiKey, fromEmail, rawFromEmail, replyTo };
}

export const sendEmail = async (options: SendMailOptions) => {
  try {
    const { apiKey, fromEmail, rawFromEmail, replyTo } = getResendConfig();
    const resend = new Resend(apiKey);
    const effectiveReplyTo = cleanEnvValue(options.replyTo) || replyTo;

    const buildPayload = (sender: string): Record<string, unknown> => {
      const payload: Record<string, unknown> = {
        from: sender,
        to: options.to.trim(),
        subject: options.subject,
        ...(effectiveReplyTo && effectiveReplyTo.includes('@') ? { replyTo: effectiveReplyTo } : {}),
      };

      if (options.bcc) {
        payload.bcc = options.bcc;
      }

      if (options.html) {
        payload.html = options.html;
      } else if (options.text) {
        payload.text = options.text;
      }

      return payload;
    };

    let { data, error } = await resend.emails.send(
      buildPayload(fromEmail) as unknown as Parameters<typeof resend.emails.send>[0]
    );

    // If a custom RESEND_FROM_EMAIL fails domain/sender validation, retry once with the default verified domain sender.
    if (error && fromEmail !== DEFAULT_FROM_EMAIL && rawFromEmail) {
      console.warn('[Mail] Retrying with default domain sender after Resend error:', error.message);
      const retry = await resend.emails.send(
        buildPayload(DEFAULT_FROM_EMAIL) as unknown as Parameters<typeof resend.emails.send>[0]
      );
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      console.error('[Mail] Resend API error:', error.name, error.message);
      return { success: false, error };
    }

    console.log('[Mail] Email sent successfully:', data?.id);
    return { success: true, messageId: data?.id };
  } catch (error) {
    console.error('[Mail] Failed to send email:', error);
    return { success: false, error };
  }
};

/** Use when a caller's catch block records delivery failure. */
export async function sendEmailOrThrow(options: SendMailOptions) {
  const result = await sendEmail(options);
  if (!result.success) throw new Error("Email provider did not accept delivery");
  return result;
}
