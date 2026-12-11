// Migración de templates/specials/iphone.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "07dic_c_activos_beneficios" });
const beneficios = u.link("/beneficios");

export default Layout({
  subject: "🤫 Tenemos nuevos beneficios para ti",
  preheader: "Descubre los nuevos descuentos que tienes por ser parte de NHSS.",
  body: [
    Image({
      src: "NHSSV2_HAY_NUEVOS_BENEFICIOS_BANNER.png",
      alt: "Hay nuevos beneficios",
      href: beneficios,
      bust: true,
    }),
    Image({
      src: "NHSSV2_NUEVAS_MARCAS_MAS_BENEFICIOS_TITLE.png",
      alt: "Nuevas marcas, mas beneficios",
      width: "50%",
      href: beneficios,
      padding: [10, 10],
      bust: true,
    }),
    Text({
      variant: "body",
      html: "Hermanito, seguimos sumando marcas para que disfrutes, ahorres y aproveches al máximo tu suscripción.",
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_DALE_LA_BIENVENIDA_7_DEC_ASSET.png",
      alt: "Dale la bienvenida a Zaaz, Zegel, Ripley y  Burger King",
      href: beneficios,
      bust: true,
    }),
    Text({
      variant: "body",
      html: "Y sigue disfrutando de todos tus beneficios en nuestras otras marcas:",
      padding: [20, 10],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_BENEFITS_SLIDER_7_DEC_ASSET.png",
      alt: "Pizza hut, wallon, reebok, luker, tucambista, kfc, happyland, nutrico, cukeez, applebees ihop, dpi y muchos mas",
      href: beneficios,
      bust: true,
    }),
    Image({
      src: "NHSSV2_QUIERO_MIS_BENEFICIOS_BUTTON.png",
      alt: "Botón: vuelvo con todo, patrón",
      width: 360,
      href: beneficios,
      padding: [20, 20],
      bust: true,
    }),
    Image({
      src: "NHSSV2_COMO_FUNCIONA_BENEFICIOS_ASSET.png",
      alt: "¿Como funciona? Ingresa a jorgitoluna.com e inicia sesión, ve a beneficios, elige tu marca favorita, revisa las indicaciones y genera tu codigo",
      width: "78%",
      href: beneficios,
      bust: true,
    }),
    Text({
      variant: "body",
      html: (
        <>
          <span class="fw-700 text-secondary">
            <b>
              <strong>Importante: </strong>
            </b>
          </span>
          Debes generar tu código antes de reclamar tu beneficio en la tienda o
          en la web de cada marca.
        </>
      ),
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_RECUERDA_QUE_CADA_BENEFICIO_TITLE.png",
      alt: "",
      width: "78%",
      href: beneficios,
      padding: [10, 20],
      bust: true,
    }),
    Footer(),
    Disclaimer(),
  ],
});
