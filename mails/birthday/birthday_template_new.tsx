// Migración de templates/birthday/birthday_template_new.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

// La plantilla usaba "18nov_a_activos_cumpleaños_r1": la "ñ" no es válida en utm_campaign.
const u = utm({ campaign: "18nov_a_activos_cumpleanos_r1" });
const beneficios = u.link("/beneficios");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "Tu cumpleaños sigue dando frutos 🎂",
  preheader: "iHOP, iNutrico, LongHorn y muchas más te tienen una sorpresa",
  body: [
    Image({
      src: "NHSSV2_FELIZ_CUMPLEANIOS_MARRON_BANNER.png",
      alt: "Feliz cumpleaños marron",
      href: beneficios,
    }),
    Image({
      src: "NHSSV2_TU_CUMPLEANOS_SIGUE_DANDO_FRUTOS_TITULO.png",
      alt: "Tu cumpleaños sigue dando frutos",
      width: "50%",
      href: beneficios,
      padding: [20, 10],
    }),
    Text({
      html: "Solo queríamos recordarte que aún tienes beneficios especiales esperándote durante todo tu mes de cumpleaños.",
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_VER_BENEFICIOS_BUTTON_2.png",
      alt: "Botón Ver beneficios",
      width: 236,
      href: beneficios,
      padding: [0, 20],
    }),
    Text({
      html: "Todavía estás a tiempo de engreírte",
      variant: "highlight",
      size: 20,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_BENEFITS_BIRTHDAY_18_NOV.png",
      alt: "Beneficios de cumpleaños: una porción de 4 tequeños en LongHorn, 50 pips de descuento en TuCambista, 1 pancake gratis en IHOP & Applebee’s y 2x1 en todo el local de Jump Spot.",
      width: "80%",
      href: beneficios,
      padding: [0, 20],
    }),
    Text({
      html: "Imágenes referenciales.",
      variant: "note",
      size: 14,
      padding: [5, 0],
    }),
    Text({
      html: "Recuerda que cada marca aliada tiene sus propios términos y condiciones",
      variant: "note",
      size: 14,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_VER_MIS_BENEFICIOS_BUTTON.png",
      alt: "Botón Ver mis beneficios",
      width: 283,
      href: beneficios,
      padding: [0, 20],
    }),
    Text({
      html: "¿Cómo lo reclamas?",
      variant: "highlight",
      size: 24,
      padding: [20, 0],
    }),
    Text({
      html: "Es súper fácil:",
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_HOW_TO_CLAIM_BIRTHDAY_BENEFITS.png",
      alt: "Pasos para usar tu beneficio de cumpleaños: 1. Ingresa a jorgitoluna.com y genera tu código. 2. Preséntalo en la tienda física o úsalo en la web del aliado, según corresponda. 3. Se validará que tu suscripción esté activa y que sea tu mes de cumpleaños. 4. Listo, ya puedes disfrutar de tu beneficio.",
      width: "80%",
      href: beneficios,
      padding: [0, 20],
    }),
    Text({
      html: (
        <>
          <span class="fw-700 text-secondary">Ojito, hermanito:</span> Si
          generas tu código, solo podrás usarlo durante el mes de tu cumpleaños
        </>
      ),
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_RECUERDA_HERMANITO_REVISA_LOS_TYC.png",
      alt: "Recuerda hermanito revisar los términos y condiciones de cada marca",
      width: "80%",
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_TU_2X1_POR_LA_COMPRA_DE_CHANCES_SIGUE_ACTIVO_BIRTHDAY.png",
      alt: "Tu 2X1 por la compra de chances sigue activo. Se activa automáticamente durante tu mes de cumpleaños. Quiero mi 2x1.",
      href: u.link("/premios"),
    }),
    Footer({
      href: "https://drive.google.com/file/d/1TwQ8FCt_MPkbmuTrIhUWCXtSIfwaBsB7/view",
    }),
    Disclaimer({
      extra: [
        "Compra máxima de 300 chances y mínima de 20 chances.",
        "Promoción 2x1 válida del 02 de noviembre al 26 de noviembre a las 11:59am.",
        "Recuerda, adquirir más chances no garantiza ganar; solo aumenta tus probabilidades.",
      ],
    }),
  ],
});
