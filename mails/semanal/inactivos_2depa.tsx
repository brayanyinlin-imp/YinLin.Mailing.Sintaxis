import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "27nov_a_2depas" });
const renovar = u.link("/premios");

export default Layout({
  subject: "🔑 Hermanito, ¿ya tienes planes para el 2027?",
  preheader:
    "Este 31 de diciembre se van 2 departamentos amoblados en Miraflores.",
  body: [
    Image({
      src: "NHSSV2_CAMPAIGN_ESTE_31_DE_DICIEMBRE_INACTIVOS_BANNER.png",
      alt: "Este 31 de diciembre 2 depas amoblados, un mercedes benz y 3 ford territory trend",
      href: renovar,
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_HERMANITO_TE_IMAGINAS_EMPEZAR_27_NOV.png",
      alt: "Hermanito, ¿te imaginas empezar el 2027 estrenando depa? 🔑",
      width: "70%",
      href: renovar,
      padding: [20, 10],
    }),
    Text({
      variant: "body",
      html: (
        <>
          Este fin de año, el patrón se viene con todo. ¡No es uno, son DOS
          departamentos amoblados en Miraflores!
        </>
      ),
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_PRIZES_27_NOV.png",
      alt: "Premios del 31 de diciembre: 1er y 2do departamento amoblado de 71.08 m² en Miraflores, cada uno con cochera",
      width: "80%",
      href: renovar,
      padding: [20, 20],
    }),
    Text({
      variant: "body",
      html: <>¡Que tu próximo año empiece con una nueva dirección!</>,
    }),
    Image({
      src: "NHSSV2_QUIERO_SUSCRIBIRME_NO_SIGNOS_BUTTON.png",
      alt: "Boton quiero suscribirme",
      width: 360,
      href: renovar,
      padding: [20, 20],
    }),
    Footer(),
    Disclaimer({
      extra: [
        "Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar.",
      ],
    }),
  ],
});
