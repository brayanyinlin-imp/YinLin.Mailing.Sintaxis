// Migración de templates/superchance/superchance_template.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "25nov_b_activos_superchance" });
const premios = u.link("/premios");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "👀 Hermanito, ¿ya viste lo que trae tu Superchance?",
  preheader: "5 chances por cada premio semanal a un precio que no querrás dejar pasar.",
  body: [
    Image({
      src: "NHSSV2_LA_SUPER_CHANCE_BANNER.png",
      alt: "Hermano, con la superchance tus probabilidades aumentan",
      href: premios,
    }),
    Image({
      src: "NHSSV2_MAS_CHANCES_MAS_POSIBILIDADES_5_CHANCES_EN_CADA_PREMIO_PARA_EL_26_DE_NOVIEMBRE.png",
      alt: "Más chances, más posibilidades: 5 chances en cada premio para el 26 de noviembre.",
      width: "80%",
      href: premios,
      padding: [20, 20],
    }),
    Text({
      html: "Con la Súper Chance compras 5 chances para cada uno de los premios de la semana vigente. Así de simple: mientras más chances tengas, más probabilidades tienes de ganar.",
    }),
    Image({
      src: "NHSSV2_9_PREMIOS_26_DE_NOVIEMBRE.png",
      alt: "9 premios, jueves 26 de noviembre.",
      width: "50%",
      href: premios,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_SUPERCHANCE_PREMIOS_26_NOV.png?v=1",
      alt: "Premios del 26 de noviembre: BMW X3 20 Confort sDrive 2027 gris metalizado, 3 Ford Territory Trend 1.5 2027 (2 grises y 1 blanco), iPhone Duo 512GB, PlayStation 5 Slim con juego, refrigeradora Samsung side by side, Smart TV LG 65 QNED 4K y iPad Air Jorgiyapa.",
      href: premios,
      padding: [0, 20],
    }),
    Text({ html: "Con la Súper Chance llevas" }),
    Text({
      html: "5 CHANCES EN CADA PREMIO DE LA SEMANA.",
      variant: "highlight",
      size: 20,
      padding: [5, 20],
    }),
    Image({
      src: "NHSSV2_QUIERO_LA_SUPERCHANCE_BUTTON.png",
      alt: "Botón Quiero la superchance",
      width: 371,
      href: premios,
      padding: [0, 10],
    }),
    Text({
      html: "Solo disponible hasta el jueves 26 de noviembre a las 11:59 AM",
      variant: "note",
      padding: [5, 20],
    }),
    Footer({
      href: "https://drive.google.com/file/d/1Oplv66hg_lvkyG60cvXTZ_BQzAOXAd82/view",
    }),
    Disclaimer({
      extra: [
        "Solo se puede adquirir una super chance por fecha, es una promoción no acumulable con otras promociones.",
        "Disponible para una sola compra. Recuerda, adquirir más chances no asegura que ganarás. Sólo aumenta tus probabilidades de ganar.",
      ],
    }),
  ],
});
