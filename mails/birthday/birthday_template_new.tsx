// Migración de templates/birthday/birthday_template_new.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "04dic_a_cumple_dic" });
const beneficios = u.link("/beneficios");
const premios = u.link("/premios");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "🎉 Feliz cumple, marrón 🍀 Este mes la suerte te guiña el ojo",
  preheader: "Tu cumple viene con regalo… y con chances duplicadas 😏🔥",
  body: [
    Image({
      src: "NHSSV2_FELIZ_CUMPLEANIOS_MARRON_BANNER.png",
      alt: "Feliz cumpleaños marron",
      href: beneficios,
    }),
    Text({
      html: "🎂 ¡{{name}},",
      variant: "highlight",
      size: 24,
      padding: [10, 0],
    }),
    Image({
      src: "NHSSV2_ESTAS_DE_CUMPLE_TITLE.png",
      alt: "Estas de cumple",
      width: "50%",
      href: beneficios,
      padding: [10, 10],
    }),
    Text({
      html: "¿Pensaste que no nos íbamos a acordar?",
      variant: "primary",
      size: 18,
      padding: [10, 0],
    }),
    Text({
      html: "Tampoco somos tan desgraciados, marrón. 😂",
      padding: [0, 0],
    }),
    Text({
      html: "Este mes te toca celebrar y por tu cumple nos juntamos con algunas marcas para dejarte tus gustitos.",
      padding: [0, 20]
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_BIRTHDAY_BENEFITS_4_DEC_ASSET.png",
      alt: "Beneficios de cumpleaños: una porción de 4 tequeños en LongHorn, 50 pips de descuento en TuCambista, 1 pancake gratis en IHOP & Applebee’s y 2x1 en todo el local de Jump Spot.",
      width: "80%",
      href: beneficios,
      padding: [0, 20],
    }),
    Text({
      html: "Imágenes referenciales. Aplica términos y condiciones",
      variant: "note",
      size: 14,
      padding: [5, 15],
    }),
    Image({
      src: "NHSSV2_QUIERO_MIS_BENEFICIOS_BUTTON.png",
      alt: "Botón Quiero mis beneficios",
      width: 325,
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
      src: "NHSSV2_VER_PREMIOS_BUTTON.png",
      alt: "Botón Ver premios",
      width: 204,
      href: premios,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_PENSASTE_QUE_ESO_ERA_TODO_TITLE.png",
      alt: "Pensaste que eso era todo",
      width: "70%",
      href: premios,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_2X1_CHANCES_CUMPLEAÑOS_BANNER.png",
      alt: "Tu 2X1 por la compra de chances sigue activo. Se activa automáticamente durante tu mes de cumpleaños. Quiero mi 2x1.",
      href: u.link("/premios"),
    }),
    Image({
      src: "NHSSV2_VER_PREMIOS_BUTTON.png",
      alt: "Botón Ver premios",
      width: 204,
      href: premios,
      padding: [20, 0],
    }),
    Image({
      src: "NHSSV2_FELIZ_CUMPLEANIOS_DE_PARTE_DE_TODO_EL_EQUIPO.png",
      alt: "",
      width: "80%",
      padding: [10, 20],
      href: u.link("/premios"),
    }),
    Footer({
      href: "https://drive.google.com/file/d/1LtNSuEpVVUus0P3l9O55EVWV3WD4wevr/view",
    }),
    Disclaimer({
      extra: [
        "Compra máxima de 300 chances y mínima de 20 chances.",
        "Promoción 2x1 válida del 1 de diciembre hasta el 26 de diciembre de 2026.",
        "Recuerda, adquirir más chances no garantiza ganar; solo aumenta tus probabilidades.",
      ],
    }),
  ],
});
