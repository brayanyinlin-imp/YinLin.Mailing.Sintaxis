// Migración de templates/semanal/inactivos_fantasmas.html
import { Disclaimer, Footer, Image, Layout, Raw, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "25nov_c_inactivos_fastasmas_fomo" });
const suscripciones = u.link("/suscripciones");

export default Layout({
  subject: "🏡 2 depa  en miraflores + 8 carrazos… ¿y tú qué esperas?",
  preheader:
    "8 carrazos, 2 depas y tu Plan Opulencia por solo S/50. ¿Regresas? 🔥",
  body: [
    Image({
      src: "NHSSV2_ESTE_26_DE_NOVIEMBRE_1_BMW_3_FORDS_INACTIVOS_BANNER.png",
      alt: "Este 26 de noviembre sorteamos 1 BMW X3 y 3 Fords. Suscríbete en jorgitoluna.com",
      href: suscripciones,
    }),
    // La plantilla decía "¡{{name}}," (signo sin cerrar); se deja sin "¡".
    Text({
      html: "🚨 ¡TE LO AVISAMOS, {{name}}!",
      variant: "highlight",
      size: 20,
      padding: [10, 0],
    }),
    Text({
      html: "Hace unos días te enviamos un descuento especial, pero todavía no lo has aprovechado. 👀",
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_SOLO_POR_TU_REGRESO_ASSET_V2.png",
      alt: "Solo por tu regreso: vuelve al Plan Opulencia por S/50, antes S/60.",
      width: "65%",
      href: suscripciones,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_QUIERO_MI_DESCUENTO_BUTTON.png",
      alt: "Botón Quiero mi descuento",
      width: 315,
      href: suscripciones,
      padding: [0, 10],
    }),
    Text({
      html: "Antes de suscribirte,<br>te dejamos unos consejos:",
      variant: "primary",
      size: 20,
      padding: [10, 10],
    }),
    Image({
      src: "NHSSV2_PAYMENT_STEPS.png",
      alt: "Recomendaciones para tu pago con tarjeta: Activa la compra por internet de tu tarjeta. Verifica que tu CVV esté ingresado correctamente. Confirma que los datos de tu tarjeta estén correctos.",
      width: "70%",
      href: suscripciones,
      padding: [0, 20],
    }),
    Text({
      html: "¿Tuviste algún problema al pagar?",
      variant: "highlight",
      size: 18,
      padding: [20, 0],
    }),
    Text({
      html: "Si sigues teniendo inconvenientes, escríbenos a",
      size: 14,
      padding: [0, 20],
    }),

    // Botón HTML (no PNG) con el correo de soporte
    Raw({
      name: "boton-soporte",
      html: (
        <a
          href={u.url("mailto:soporte@nohaysinsuerte.com")}
          class="font-main fs-14"
          style="display:inline-block;padding:10px 15px;background-color:#b84fff;color:#ffffff;border-radius:6px;text-decoration:none"
        >
          soporte@nohaysinsuerte.com
        </a>
      ),
    }),
    Text({
      html: "y te ayudamos a revisar qué pasó con tu compra.",
      variant: "note",
      padding: [20, 20],
    }),
    Footer({
      href: "https://drive.google.com/file/d/1xluvjnFyRZbJP-ESKrIWvsbWO18FOAp0/view?usp=sharing",
    }),
    Disclaimer(),
  ],
});
