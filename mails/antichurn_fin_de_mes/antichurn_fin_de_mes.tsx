import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "27nov_a_ultimosdias" });
const renovar = u.link("/mi-cuenta/renovar-suscripcion");

export default Layout({
  subject: "🚗Tu plan está por vencer renueva ahora y te regalamos 20 chances",
  preheader: "20 chances para el 2er Departamento amoblado 🔥 ",
  body: [
    Image({
      src: "NHSSV2_CAMPAIGN_ESTE_31_DE_DICIEMBRE_BANNER.png",
      alt: "Este 31 de diciembre 2 depas amoblados, un mercedes benz y 3 ford territory trend",
      href: renovar,
    }),
    Text({
      variant: "highlight",
      size: 24,
      html: "<b><strong>🚨 ¡TE LO AVISAMOS, {{name}}!</strong></b>",
      padding: [10, 10],
    }),
    Text({
      variant: "body",
      html: (
        <>
          <strong>Renueva anticipadamente tu Plan Opulencia</strong> y recibe{" "}
          <strong>20 chances de regalo</strong> para el 2do departamento
          amoblado en Miraflores + cochera del{" "}
          <strong>31 de diciembre del 2026. 🏠</strong>
        </>
      ),
    }),
    Image({
      src: "NHSSV2_MAS_20_CHANCES_2DO_DEPA_ASSET.png",
      alt: "¡Apura! Solo tienes hasta el jueves 30 de Noviembre a las 11:59pm para aprovechar esta promoción",
      width: "80%",
      href: renovar,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_QUIERO_MIS_20_CHANCES_BUTTON.png",
      alt: "Boton quiero mis 20 chances",
      width: 360,
      href: renovar,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_DISPONIBLE_HASTA_EL_30_DE_NOVIEMBRE.png",
      alt: "Disponible hasta el 30 de noviembre de 2026 o hasta que se acabe tu suscripción",
      width: "70%",
      href: renovar,
      padding: [0, 20],
    }),
    Footer({
      href: "https://drive.google.com/file/d/1Br8k8HOpn7g8MmWcQiKxyrEP7IyiCW2A/view",
    }),
    Disclaimer({
      extra: [
        "Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar.",
      ],
    }),
  ],
});
