// Migración de templates/antichurn_achorado/24h.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "01dic_a_antichurnachorado_normal" });
const renovar = u.link("/mi-cuenta/renovar-suscripcion");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "Hermanit@, renueva tu Plan Achorado y te regalamos chances",
  preheader:
    "Renueva hoy y sigue participando por todos los premiazos de noviembre y diciembre",
  body: [
    Image({
      src: "NHSS_RENUEVA_TU_SUSCRIPCION_BANNER.png",
      alt: "Renueva tu suscripción",
      href: renovar,
    }),
    Image({
      src: "NHSSV2_RENUEVA_Y_TE_REGALAMOS_CHANCES.png",
      alt: "Renueva y te regalamos chances",
      width: "50%",
      href: renovar,
      padding: [20, 10],
      bust: true
    }),
    Text({
      html: "¡HOLA HERMANIT@!",
      variant: "primary",
      size: 20,
      padding: [10, 0],
    }),
    Text({
      html: (
        <>
          <span class="fw-700">
            <strong>
              <b>RENUEVA</b>
            </strong>
          </span>{" "}
          tu Plan Achorado y te damos{" "}
          <span class="fw-700">
            <strong>
              <b>
                15 chances en el 1er depa de diciembre y 5 chances en el
                Mercedes Benz:
              </b>
            </strong>
          </span>
        </>
      ),
      padding: [10, 30],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_ANTICHURN_DICIEMBRE_PRIZE.png",
      alt: "Gran sorteo del 31 de diciembre: Gana el primer departamento amoblado en Miraflores más un bono de 15 chances de regalo. Haz clic para participar y consultar las bases.",
      width: "70%",
      href: renovar,
      padding: [0, 20],
      bust: true
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_31_DICIEMBRE_5_CHANCES_ASSET.png",
      alt: "Sorteo del 31 de diciembre: Acumula 5 chances adicionales para ganar un Mercedez Benz GLC 200 Advanced 2027. Haz clic para participar.",
      width: "60%",
      href: renovar,
      padding: [10, 10],
      bust: true
    }),
    Image({
      src: "NHSSV2_QUIERO_RENOVAR_BUTTON.png",
      alt: "Quiero renovar",
      width: 251,
      href: renovar,
      padding: [10, 10],
      bust: true
    }),
    Image({
      src: "NHSSV2_NUESTROS_SUERTUDOS_YA_ESTAN_CELEBRANDO_NOVEMBER.png",
      alt: "Nuestros suertudos ya están celebrando",
      width: "100%",
      href: renovar,
      padding: [0, 20],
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
      src: "NHSSV2_QUIERO_CHAPAR_ESTA_PROMO_BUTTON.png",
      alt: "Botón Quiero chapar esta promo",
      width: 341,
      href: renovar,
      padding: [0, 20],
    }),
    Footer({
      href: "https://drive.google.com/file/d/15M7PtIEobKbryPOGFqgvZlFdEC-IEOJC/view",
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
