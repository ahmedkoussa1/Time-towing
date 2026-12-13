export interface SendSMSResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Virtual SMS integration.
 * Replace this implementation with a real provider (Twilio, AWS SNS, etc.).
 * The API routes that call this still write real data to the database.
 */
export async function sendSMS(options: {
  to: string;
  body: string;
}): Promise<SendSMSResult> {
  console.log('[SMS virtual]', new Date().toISOString(), 'to=', options.to, 'body=', options.body);
  return { success: true, messageId: `sms_virtual_${Date.now()}` };
}
