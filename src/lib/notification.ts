export interface SendWhatsAppParams {
  target: string;
  message: string;
}

export interface SendWhatsAppResult {
  success: boolean;
  status: string;
  detail?: string;
}

function normalizePhoneNumber(phone: string): string {
  const cleaned = phone.replace(/[^0-9]/g, "");
  if (cleaned.startsWith("0")) {
    return `62${cleaned.slice(1)}`;
  }
  return cleaned;
}

export async function sendWhatsAppNotification({
  target,
  message,
}: SendWhatsAppParams): Promise<SendWhatsAppResult> {
  const token = process.env.FONNTE_TOKEN;
  const normalizedTarget = normalizePhoneNumber(target);

  if (!token || token === "your-fonnte-api-token") {
    console.warn("[Notification] FONNTE_TOKEN belum dikonfigurasi. Simulasi kirim ke:", normalizedTarget);
    return {
      success: false,
      status: "SIMULATED_NO_TOKEN",
      detail: "Token Fonnte belum dikonfigurasi",
    };
  }

  try {
    const formData = new FormData();
    formData.append("target", normalizedTarget);
    formData.append("message", message);
    formData.append("countryCode", "62");

    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: formData,
    });

    const result = (await response.json()) as { status?: boolean; reason?: string };

    if (!response.ok || !result.status) {
      return {
        success: false,
        status: "FAILED",
        detail: result.reason ?? "Gagal mengirim pesan WhatsApp",
      };
    }

    return {
      success: true,
      status: "SENT",
    };
  } catch (error) {
    console.error("[Notification] Error saat mengirim WhatsApp:", error);
    return {
      success: false,
      status: "ERROR",
      detail: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
