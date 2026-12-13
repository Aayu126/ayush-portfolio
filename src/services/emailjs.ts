import emailjs from '@emailjs/browser';

export interface EmailJSParams {
  user_name: string;
  user_email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail(params: EmailJSParams): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS is not configured.');
  }

  const response = await emailjs.send(
    serviceId,
    templateId,
    {
      user_name: params.user_name,
      user_email: params.user_email,
      subject: params.subject,
      message: params.message,
    },
    { publicKey },
  );

  if (response.status !== 200) {
    throw new Error('EmailJS failed to send the message.');
  }
}
