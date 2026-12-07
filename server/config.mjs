export const SERVER_CONFIG = {
  port: Number(process.env.PORT ?? 8787),
  upiId: process.env.MOONRAYS_UPI_ID ?? "prabhatparihar777@okaxis",
  payeeName: process.env.MOONRAYS_PAYEE_NAME ?? "MoonRays",
  whatsappNumber: process.env.MOONRAYS_WHATSAPP_NUMBER ?? "+919251075596",
  adminToken: process.env.MOONRAYS_ADMIN_TOKEN ?? "",
};
