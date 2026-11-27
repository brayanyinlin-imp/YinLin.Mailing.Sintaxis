// Migración de templates/aqui_estan_los_premios/aqui_estan_los_premios.html (inactivos)
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "25nov_b_inactivos_premios_de_la_semana_23_abr" });
const suscripciones = u.link("/suscripciones");

const suscribete = Image({
  src: "NHSSV2_SUSCRIBETE_BUTTON.png",
  alt: "Botón Suscríbete",
  width: 205,
  href: suscripciones,
  padding: [10, 20],
});

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "🏡 2 depa  en miraflores + 8 carrazos… ¿y tú qué esperas?",
  preheader:
    "Mañana se van 4 carrazos y en diciembre 2 depas",
  body: [
    Image({
      src: "NHSSV2_AQUI_ESTAN_LOS_PREMIOS_DE_LA_SEMANA_BANNER.png",
      alt: "Aquí están los premios de la semana",
      href: suscripciones,
    }),
    Image({
      src: "NHSSV2_9_PREMIOS_ESPERANDOTE_TITULO.png",
      alt: "9 premios esperándote",
      width: "60%",
      href: suscripciones,
      padding: [20, 10],
    }),
    suscribete,
    Text({
      html: (
        <>
          Solo tienes <strong>1 DÍA</strong> para{" "}
          <strong>SUSCRIBIRTE 🚨</strong> y para participar en estos{" "}
          <strong>premiazos</strong> ⬇️⬇️⬇️
        </>
      ),
      padding: [10, 30],
    }),
    Image({
      src: "NHSSV2_WEELY_PRIZES_26_NOV.png?v=1",
      alt: "Premios del 26 de noviembre: BMW X3 20 Confort sDrive 2027 gris metalizado, 3 Ford Territory Trend 1.5 2027 (2 grises y 1 blanco), iPhone Duo 512GB, PlayStation 5 Slim con juego, refrigeradora Samsung side by side, Smart TV LG 65 QNED 4K y iPad Air Jorgiyapa.",
      width: "80%",
      href: suscripciones,
      padding: [0, 20],
    }),
    suscribete,
    Image({
      src: "NHSSV2_LOS_BENEFICIOS_DE_NUESTRA_COMUNIDAD_26_NOV.png?v=2",
      alt: "Beneficios disponibles: KFC 2 piezas con complemento a S/14.90, 30% dscto en Pizza Hut, 50 pips de descuento en TuCambista, 2 Piqueos Crunch de NutriCo, 15% dscto en Dulce Sorpresa y 20% en ropa formal de hombre en Lukers.",
      width: "100%",
      href: suscripciones,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_TRANSMITIMOS_TODOS_JUEVES_BANNER.png",
      alt: "Transmitimos todos los jueves a partir de las 4:30pm desde nuestro Instagram. Live en @nohaysinsuerteoficial",
      width: "80%",
      href: suscripciones,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_SUSCRIBETE_BUTTON.png",
      alt: "Botón Suscríbete",
      width: 205,
      href: suscripciones,
      padding: [0, 20],
    }),
    Footer(),
    Disclaimer(),
  ],
});
