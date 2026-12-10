/**
 * Web3Forms access key. Public by design — Web3Forms expects it in client code.
 * Change it here if the key is rotated.
 *
 * Submit from the browser. Server-side calls require a paid plan.
 * https://docs.web3forms.com/getting-started/api-reference
 */
export const WEB3FORMS_ACCESS_KEY = "4a83447d-8bee-4ffb-a3f7-76f382931c60";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export const WEB3FORMS_FROM_NAME = "Penny Street Construction Website";

export function estimateSubject(name: string) {
  return `New estimate request from ${name}`;
}

export type EstimateFields = {
  name: string;
  email: string;
  phone: string;
  message: string;
  /** Honeypot. Real visitors leave this false. */
  botcheck: boolean;
};

export type Web3FormsResult = {
  success: boolean;
  message: string;
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
  body?: { message?: string };
};

export async function submitEstimateRequest(fields: EstimateFields): Promise<Web3FormsResult> {
  const name = fields.name.trim();
  const email = fields.email.trim();
  const phone = fields.phone.trim();
  const message = fields.message.trim();

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: estimateSubject(name),
      from_name: WEB3FORMS_FROM_NAME,
      replyto: email,
      name,
      email,
      phone,
      message,
      botcheck: fields.botcheck,
    }),
  });

  const data = (await response.json().catch(() => null)) as Web3FormsResponse | null;
  const resultMessage =
    data?.message || data?.body?.message || "Could not send your request.";

  if (!response.ok || data?.success !== true) {
    return { success: false, message: resultMessage };
  }

  return { success: true, message: resultMessage };
}
