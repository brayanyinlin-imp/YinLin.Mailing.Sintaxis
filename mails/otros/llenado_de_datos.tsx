// 07dic_b: activos que aún no completan su ciudad/distrito y cumpleaños
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "07dic_b_activos_llenadodedatos" });
const misDatos = u.link("/mi-cuenta/perfil");

export default Layout({
  subject: "👀 ¡Aún tienes datos pendientes por completar!",
  preheader:
    "Registra tu ubicación y fecha de cumpleaños. ¡Se vienen sorpresas!",
  body: [
    Image({
      src: "NHSSV2_MAS_DE_TI_BANNER.png",
      alt: "Aún nos falta conocer un poco más de ti",
      href: misDatos,
    }),
    Image({
      src: "NHSSV2_TODAVIA_NO_COMPLETAS_TITLE.png",
      width: "60%",
      alt: "Todavia no completa",
      padding: [20, 10],
    }),
    Text({
      variant: "body",
      html: "Ayúdanos a tener tus datos actualizados para seguir llevándote activaciones, visitas a mercados, beneficios y sorpresas para tu ciudad.",
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_CUENTANOS_DATOS_ASSET.png",
      alt: "Cuéntanos ¿dónde estás? Tu ciudad y tu distrito nos ayudarán a planear próximas activaciones. Y también, ¿cuándo es tu cumple? Tenemos sorpresas cada mes por tu cumpleaños.",
      width: "78%",
      href: misDatos,
    }),
    Image({
      src: "NHSSV2_COMPLETAR_DATOS_BUTTON.png",
      alt: "Botón: Completar mis datos",
      width: 270,
      href: misDatos,
      padding: [20, 10],
    }),
    Text({
      variant: "body",
      html: "Te tomará solo unos segundos.",
      size: 14,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_ACTIVACIONES_EXCLUSIVAS.png",
      alt: "Activaciones exclusivas durante todo el año",
      width: "95%",
      href: misDatos,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_RECUERDA_QUE_POR_SER_SUSCRIPTOR_ACTIVO.png",
      alt: "Recuerda que por ser suscriptor activo, participas automáticamente en TODAS las activaciones.",
      width: "60%",
      href: misDatos,
      padding: [0, 20],
    }),
    Footer(),
    Disclaimer(),
  ],
});
