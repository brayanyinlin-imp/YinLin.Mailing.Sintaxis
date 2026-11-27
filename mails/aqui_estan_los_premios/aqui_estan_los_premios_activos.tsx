// Migración de templates/aqui_estan_los_premios/aqui_estan_los_premios_activos.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "16SEP_A_ACTIVOS_PREMIOS_DE_LA_SEMANA_16_SEP" });
const premios = u.link("/premios");

const aumentar = Image({
  src: "NHSSV2_AUMENTAR_CHANCES_BUTTON.png",
  alt: "Botón Aumentar chances",
  width: 295,
  href: premios,
  padding: [10, 20],
});

const bold = (text: string) => (
  <span class="fw-700">
    <b>
      <strong>{text}</strong>
    </b>
  </span>
);

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "Aquí están los premios de la semana",
  preheader: "Hay 9 razones para aumentar tus chances y no quedarte mirando",
  body: [
    Image({
      src: "NHSSV2_AQUI_ESTAN_LOS_PREMIOS_DE_LA_SEMANA_BANNER.png",
      alt: "Aquí están los premios de la semana",
      href: premios,
    }),
    Image({
      src: "NHSSV2_9_PREMIOS_ESPERANDOTE_TITULO.png",
      alt: "9 premios esperándote",
      width: "60%",
      href: premios,
      padding: [20, 10],
    }),
    aumentar,
    Text({
      html: (
        <>
          Solo tienes {bold("1 DÍA")} para {bold("AUMENTAR TUS CHANCES 🚨")} en
          estos {bold("premiazos")} ⬇️⬇️⬇️
        </>
      ),
      padding: [10, 30],
    }),
    Image({
      src: "NHSSV2_9_PRIZES_WEEKLY_15_SEPTEMBER.png",
      alt: "Premiazos: sorteo con 9 premios — iPhone 18 Pro (premio principal), iPad Air M4 11 pulgadas 128GB, Nintendo Switch 2, Lenovo IdeaPad Slim 3 512GB, MacBook Neo 13 chip A18 Pro 256GB, viaje todo incluido para 2 a Punta Cana 5D/4N, refrigeradora Samsung Side by Side 602LT, Smart TV LG 65 pulgadas QNED 4K UHD y premio especial Jorgiyapa del 17 de septiembre (tablet Lenovo Idea Tab Pro con teclado y lápiz).",
      width: "80%",
      href: premios,
      padding: [0, 20],
    }),
    aumentar,
    Image({
      src: "NHSSV2_RECUERDA_TUS_BENEFICIOS_HERMANITO_16_SEPTEMBER.png",
      alt: "Recuerda tus beneficios, hermanito: descuentos exclusivos para la comunidad — Movil Bus 20% dscto en pasajes, Cukeez 25% dscto en compras, Tu Cambista tipo de cambio exclusivo, The Grill Shop 30% dscto en productos web, SED Wine Club & Merchant 15% dscto, y Dulce Sorpresa 15% dscto en productos web. Cada beneficio tiene sus propios términos y condiciones.",
      width: 440,
      href: u.link("/beneficios"),
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_TRANSMITIMOS_TODOS_JUEVES_BANNER.png",
      alt: "Transmitimos todos los jueves a partir de las 4:30PM desde nuestro Instagram. Live en @nohaysinsuerteoficial",
      width: "80%",
      href: premios,
      padding: [0, 20],
    }),
    aumentar,
    Footer(),
    Disclaimer(),
  ],
});
