// Sendgrid: [NO BORRAR] NHSS - AUTOMATIZADO ANTICHURN OPULENCIA POWERUSER
// Template Id: d-20aaefb77345459888d81647631394c6
// Migración de templates/antichurn_opulencia_poweruser/poweruser_7d.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "01dic_a_antichurnopulencia_poweruser15chances" });
const renovar = u.link("/mi-cuenta/renovar-suscripcion");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject:
    "🚗Renueva ahora y te regalamos 15 chances en el Departamento de Diciembre",
  preheader:
    "Porque renovar también podría venir con llaves 🔑 Te damos 15 chances de regalo en el 1er depa de diciembre y 5 en el mercedes",
  body: [
    Image({
      src: "NHSSV2_FALTAN_7_DÍAS_PARA_QUE_VENZA_TU_PLAN_BANNER.png",
      alt: "Faltan 7 días para que venza tu plan",
      href: renovar,
    }),
    Image({
      src: "NHSSV2_TE_REGALAMOS_15_CHANCES_TITULO.png",
      alt: "Te regalamos 15 chances",
      width: "80%",
      href: renovar,
      padding: [20, 10],
    }),
    Text({
      html: "Hola {{name}}",
      variant: "primary",
      size: 18,
      padding: [10, 0],
    }),
    Text({ html: "No te pierdas de esta promo:", size: 18, padding: [10, 0] }),
    Text({
      html: (
        <>
          Renueva ahora <b>tu Plan Opulencia</b> y{" "}
          <b>te regalamos chances en estos premiazos:</b>
        </>
      ),
      size: 18,
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_ANTICHURN_DICIEMBRE_PRIZE.png?v=1",
      alt: "Gran sorteo del 31 de diciembre: Gana el primer departamento amoblado en Miraflores más un bono de 10 chances de regalo. Haz clic para participar y consultar las bases.",
      width: "80%",
      href: renovar,
      padding: [10, 20],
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
      src: "NHSSV2_CAMPAIGN_ASI_DE_FACIL_POWERUSER_OPULENCIA_ASSET.png",
      alt: "Pasos para participar: Renueva tu plan usando Yape o Tarjeta para recibir 10 chances adicionales para el departamento de diciembre y 5 chances adicionales para el sorteo del BMW. Haz clic aquí para renovar.",
      href: renovar,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_TU_PUEDES_SER_UNO_DE_NUESTROS_SUERTUDOS_ANTICHURN.png",
      alt: "Tú puedes ser uno de estos suertudos",
      href: renovar,
      padding: [20, 20],
    }),
    Text({
      html: <>¡Apura, hermanito!</>,
      padding: [10, 0],
    }),
    Text({
      html: (
        <span class="fw-700">
          <strong>
            <b>¡NO DEJES PASAR ESTA OPORTUNIDAD!</b>
          </strong>
        </span>
      ),
      padding: [0, 30],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_PROMO_DISPONIBLE_HASTA_31_DE_DICIEMBRE_ASSET.png",
      alt: "Apura, solo tienes hasta que termine tu suscripción para aprovechar esta oportunidad",
      width: "80%",
      href: renovar,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_RENOVAR_AHORA_BUTTON.png",
      alt: "Botón Renovar ahora",
      width: 245,
      href: renovar,
      padding: [0, 20],
    }),
    Text({
      html: "🔒 Es rápido, seguro y toma menos de 1 minuto",
      variant: "note",
      padding: [0, 30],
    }),
    Footer({
      href: "http://drive.google.com/file/d/1rl0M42vMXlTeoyyPPVACLvC4oifsFbe0/view",
    }),
    Disclaimer({
      extra: [
        "La vigencia de la promoción estará determinada por la fecha de vencimiento de la suscripción actual de cada usuario o por el 31 de diciembre de 2026 a las 11:59 a. m. (hora peruana), lo que ocurra primero. Vencido dicho plazo, el usuario no podrá acceder a la promoción.",
        "La promo solo incluye renovación en plan opulencia.",
        "Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar. ",
      ],
    }),
  ],
});
