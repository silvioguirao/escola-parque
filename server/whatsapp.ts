import axios from "axios";

const WHATSAPP_API_URL = process.env.WHATSAPP_API_URL || "";
const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN || "";
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || "";

export interface WhatsAppMessage {
  phoneNumber: string;
  message: string;
  type?: "text" | "template";
  templateName?: string;
  templateParams?: Record<string, string>;
}

/**
 * Verifica se as credenciais do WhatsApp estão configuradas
 */
export function isWhatsAppConfigured(): boolean {
  return !!(WHATSAPP_API_URL && WHATSAPP_API_TOKEN && WHATSAPP_PHONE_NUMBER_ID);
}

/**
 * Envia mensagem via WhatsApp
 */
export async function sendWhatsAppMessage(
  message: WhatsAppMessage
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    if (!isWhatsAppConfigured()) {
      console.warn("[WhatsApp] Credenciais não configuradas. Mensagem não será enviada.");
      return {
        success: false,
        error: "WhatsApp não configurado",
      };
    }

    // Formatar número de telefone (remover caracteres especiais)
    const phoneNumber = message.phoneNumber.replace(/\D/g, "");

    if (message.type === "template" && message.templateName) {
      // Enviar mensagem de template
      const response = await axios.post(
        `${WHATSAPP_API_URL}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: phoneNumber,
          type: "template",
          template: {
            name: message.templateName,
            language: {
              code: "pt_BR",
            },
            components: message.templateParams
              ? [
                  {
                    type: "body",
                    parameters: Object.values(message.templateParams).map((value) => ({
                      type: "text",
                      text: value,
                    })),
                  },
                ]
              : undefined,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${WHATSAPP_API_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      return {
        success: true,
        messageId: response.data.messages?.[0]?.id,
      };
    } else {
      // Enviar mensagem de texto
      const response = await axios.post(
        `${WHATSAPP_API_URL}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: phoneNumber,
          type: "text",
          text: {
            preview_url: false,
            body: message.message,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${WHATSAPP_API_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      return {
        success: true,
        messageId: response.data.messages?.[0]?.id,
      };
    }
  } catch (error) {
    console.error("[WhatsApp] Erro ao enviar mensagem:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
}

/**
 * Envia confirmação de matrícula via WhatsApp
 */
export async function sendEnrollmentConfirmation(
  phoneNumber: string,
  studentName: string,
  courseName: string
): Promise<{ success: boolean; error?: string }> {
  const message = `Olá! 👋\n\nConfirmamos o recebimento da matrícula de ${studentName} para o curso ${courseName}.\n\nEm breve entraremos em contato para confirmar os próximos passos.\n\nAtenciosamente,\nEscola do Parque`;

  return sendWhatsAppMessage({
    phoneNumber,
    message,
    type: "text",
  });
}

/**
 * Envia resposta a contato via WhatsApp
 */
export async function sendContactResponse(
  phoneNumber: string,
  contactName: string,
  response: string
): Promise<{ success: boolean; error?: string }> {
  const message = `Olá ${contactName}! 👋\n\n${response}\n\nAtenciosamente,\nEscola do Parque`;

  return sendWhatsAppMessage({
    phoneNumber,
    message,
    type: "text",
  });
}
