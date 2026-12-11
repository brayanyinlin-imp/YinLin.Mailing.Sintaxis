import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "07DIC_A_ACTIVOS_REFERIDOS" });
const chances = u.link("/mi-cuenta/recomienda");

export default Layout({
  subject: "👀 ¡Tus amigos ahora te dan 10 chances!",
  preheader: "Comparte tu código con tus hermanitos y consigue hasta 100 chances.",
  body: [
    Image({
      src: "NHSSV2_TUS_AMIGOS_TAMBIEN_TE_TRAEN_SUERTE_BANNER.png",
      alt: "Tu amigo se suscribió y te regalamos 10 chances",
      href: chances,
    }),
    Image({
      src: "NHSSV2_RECIBE_10_CHANCES_POR_CADA_TITLE.png",
      alt: "Recibe 10 chances por cada amigo referido",
      width: "70%",
      padding: [10, 20],
      href: chances,
      bust: true,
    }),
    Text({
      html: "{{name}}, ahora compartir tu suerte tiene recompensa. 👀",
    }),
    Text({
      html: "Invita a tus amigos a formar parte de No Hay Sin Suerte y consigue más chances.",
    }),
    Image({
      src: "NHSSV2_COMO_FUNCIONA_ASSET.png",
      alt: "",
      width: "80%",
      padding: [20, 20],
      href: chances,
      bust: true,
    }),
    Image({
      src: "NHSSV2_IR_POR_MI_CODIGO_BUTTON.png",
      alt: "Botón Ir por mi codigo",
      width: 259,
      href: chances,
      padding: [10, 20],
    }),
    Text({ html: "¿Ya sabes a qué hermanito se lo vas a mandar?" }),
    Text({ html: "¡Que la suerte se multiplique! 🍀", padding: [0, 20] }),
    Text({
      html: "Aplican términos y condiciones. Máximo 10 referidos por usuario.",
      variant: "note",
      padding: [20, 5],
    }),
    Footer(),
    Disclaimer({
      extra: [
        "Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar.",
      ],
    }),
  ],
});
