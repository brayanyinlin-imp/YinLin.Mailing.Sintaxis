// Migración de templates/antichurn_achorado_dormidos/24h.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "01dic_a_antichurnachorado_dormidos15chances" });
const renovar = u.link("/mi-cuenta/renovar-suscripcion");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "⏰ ¡Últimas 24 horas! Renueva y recibe 15 chances para el depa",
  preheader:
    "Mañana puede ser tarde… renueva hoy y podrías subirte a tu próximo carrazo 🚗",
  body: [
    Image({
      src: "NHSS_RENUEVA_TU_SUSCRIPCION_BANNER.png",
      alt: "Faltan 7 días para que venza tu plan",
      href: renovar,
    }),
    Image({
      src: "NHSSV2_RENUEVA_HOY_EN_PLAN_ACHORADO_DECEMBER.png",
      alt: "Renueva hoy en Plan Achorado y recibe 10 chances de regalo para ganar el primer departamento amoblado de 71.08 metros cuadrados en Miraflores más cochera, en el sorteo del 31 de diciembre. Haz clic para renovar y participar.",
      width: "60%",
      href: renovar,
      padding: [10, 10],
      bust: true,
    }),
    Image({
      src: "NHSSV2_PRIZE_ANTICHURN_DORMIDOS_OPULENCIA_DECEMBER_ASSET.png",
      alt: "Gran sorteo del 31 de diciembre: Gana el primer departamento amoblado en Miraflores más un bono de 10 chances de regalo. Haz clic para participar y consultar las bases.",
      width: "80%",
      href: renovar,
      padding: [0, 20],
      bust: true,
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_31_DICIEMBRE_5_CHANCES_ASSET.png",
      alt: "Sorteo del 31 de diciembre: Acumula 5 chances adicionales para ganar un Mercedez Benz GLC 200 Advanced 2027. Haz clic para participar.",
      width: "60%",
      href: renovar,
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_QUIERO_RENOVAR_BUTTON.png",
      alt: "Quiero renovar",
      width: 251,
      href: renovar,
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_ASI_DE_FACIL_DORMIDOS_OPULENCIA_ASSET.png",
      alt: "Pasos para participar: Renueva tu plan usando Yape o Tarjeta para recibir 10 chances adicionales y participar automáticamente con 5 chances en el sorteo del BMW. Haz clic aquí para renovar.",
      href: renovar,
      padding: [20, 10],
      bust: true,
    }),
    Text({
      html: (
        <>
          ¡Apura! Solo tienes{" "}
          <span class="fw-700 text-secondary">
            <strong>
              <b>HASTA MAÑANA</b>
            </strong>
          </span>{" "}
          <span class="fw 700">
            <strong>
              <b>PARA aprovechar esta oportunidad</b>
            </strong>
          </span>
        </>
      ),
      padding: [10, 20],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_PROMO_DISPONIBLE_HASTA_31_DE_DICIEMBRE_ASSET.png",
      alt: "Apura, solo tienes hasta que termine tu suscripción para aprovechar esta oportunidad",
      width: "80%",
      href: renovar,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_RENOVAR_PLAN_BUTTON.png",
      alt: "Botón Renovar plan",
      width: 225,
      href: renovar,
      padding: [0, 10],
    }),
    Text({
      html: "🔒 Es rápido, seguro y toma menos de 1 minuto",
      variant: "note",
      padding: [0, 30],
    }),
    Footer({
      href: "https://drive.google.com/file/d/1VM8nxQYea8Rkxkd0hkEJIpM9tzV2VoQt/view",
    }),
    Disclaimer({
      extra: [
        "La vigencia de la promoción estará determinada por la fecha de vencimiento de la suscripción actual de cada usuario o por el 31 de diciembre de 2026 a las 11:59 a. m. (hora peruana), lo que ocurra primero. Vencido dicho plazo, el usuario no podrá acceder a la promoción.",
        "La promo solo incluye renovación en plan achorado.",
        "Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar.",
      ],
    }),
  ],
});
