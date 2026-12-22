/* Dados da igreja — edite AQUI (um lugar só).
   Troque os placeholders pelos valores reais antes de publicar. */
export const config = {
  // WhatsApp da secretaria — só números, com DDI 55 + DDD
  whatsapp: "5519998387995",
  whatsappDisplay: "(19) 99838-7995",
  // Endereço completo exibido no site
  endereco: "Rua Gastão de Freitas, R. Prof. Gastão F. Almada, 68, Centro, Mogi Mirim/SP",
  // Termo buscado no Google Maps e no Waze (com CEP para precisão)
  mapsQuery: "Igreja Amor e Fé, Rua Gastão de Freitas, R. Prof. Gastão F. Almada, 68, Centro, Mogi Mirim/SP, 13800-067",
  // Chave PIX da igreja para dízimos e ofertas (a do QR Code do banner)
  pix: "34.183.110/0001-58",
  // Instagram oficial
  instagramHandle: "@souigrejaamorefe",
  instagramUrl: "https://www.instagram.com/souigrejaamorefe",
  // Facebook oficial
  facebookUrl: "https://www.facebook.com/p/Igreja-Amor-e-F%C3%A9-61557759844540/",
  // Canal oficial do YouTube (feed RSS público, sem chave de API)
  youtubeChannelId: "UCrBpurW25ExyO0aKoIxD2GQ",
  youtubeChannelUrl: "https://www.youtube.com/@IgrejaAmoreF%C3%A9Oficial",
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapsQuery)}`;
export const wazeUrl = `https://www.waze.com/ul?q=${encodeURIComponent(config.mapsQuery)}`;
export const whatsappVisitUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
  "Olá, Igreja Amor e Fé! Quero planejar minha visita."
)}`;
