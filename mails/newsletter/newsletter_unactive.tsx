// Migración de templates/newsletter/newsletter_unactive.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "02dic_a_inactivos_newsletter" });
const suscripciones = u.link("/suscripciones");

export default Layout({
  // La plantilla no tenía <title>
  subject: "🔑 ¿Dónde pasarías tu próxima Navidad?",
  preheader:
    "2 depas en Miraflores y muchas sorpresas más. ¡Mira lo que se viene!",
  body: [
    Image({
      src: "NHSSV2_CAMPAIGN_ESTE_31_DE_DICIEMBRE_BANNER.png",
      alt: "Este 26 de noviembre 1 BMW x3 y 3 fords. Aumenta tus chances en jorgitoluna.com",
      href: suscripciones,
      bust: true,
    }),
    // Image({
    //   src: "NHSSV2_MIRA_TUS_BENEFICIOS_HEMANITO_TITULO.png",
    //   alt: "MIRA TUS BENEFICIOS, HERMANITO",
    //   width: "80%",
    //   href: premios,
    //   padding: [20, 10],
    // }),
    Text({
      html: "Hermanit@,",
      variant: "primary",
      padding: [10, 0],
    }),
    Text({
      html: "este diciembre podría cambiarlo todo. Se van 2 depas y 4 carros para cerrar el año con todo.",
      padding: [10, 20],
    }),
    Image({
      src: "NHSSV2_IR_A_LA_WEB_BUTTON.png",
      alt: "Botón Ir a la web",
      width: 183,
      href: suscripciones,
      padding: [10, 30],
      bust: true,
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_ADEMAS_ESTA_SEMANA_2_DEC_PRIZES.png",
      alt: "Premios de la semana: iPhone 18 Pro 512GB con 2x1 en chances, moto Honda Dio 2027, laptop ASUS Vivobook 15 512GB SSD y PlayStation 5 con mando Dualsense y juego GTA VI, entre 9 premiazos",
      width: "100%",
      href: suscripciones,
      padding: [0, 20],
      bust: true,
    }),
    Image({
      src: "NHSSV2_VER_TODOS_LOS_PREMIOS_BUTTON.png",
      alt: "Botón Ver todos los premios",
      width: 330,
      href: suscripciones,
      padding: [10, 10],
      bust: true,
    }),
    Image({
      src: "NHSSV2_NUESTROS_SUERTUDOS_YA_ESTAN_CELEBRANDO_NOVEMBER.png",
      alt: "Nuestros suertudos ya están celebrando",
      href: u.link("/ganadores"),
      padding: [20, 10],
      bust: true,
    }),
    Image({
      src: "NHSSV2_VER_GANADORES_BUTTON.png",
      alt: "Botón Ver ganadores",
      width: 230,
      href: suscripciones,
      padding: [0, 20],
      bust: true,
    }),
    Image({
      src: "NHSSV2_BENEFICIOS_EXCLUSIVOS_PARA_LA_2_DEC_ASSET.png",
      alt: "Beneficios exclusivos: 40% en Pack No Hay Sin Suerte de Zaaz, 70% en cursos y masterclass de Zegel virtual, 25% en productos Everlast, 25% en IHOP & Applebee's, 30% en zonas seleccionadas de Happy Music Live y 30% en compras web de Reebok.",
      width: "85%",
      href: u.link("/beneficios"),
      padding: [10, 0],
      bust: true,
    }),
    Image({
      src: "NHSSV2_VER_BENEFICIOS_BUTTON_2.png",
      alt: "Botón Ver beneficios",
      width: 236,
      href: suscripciones,
      padding: [20, 20],
      bust: true,
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_FECHA_NAVIDENIA_DECEMBER.png",
      alt: "Fecha navideña este 15 de diciembre",
      width: "100%",
      href: u.link("/beneficios"),
      padding: [10, 0],
      bust: true,
    }),
    Footer(),
    Disclaimer(),
  ],
});
