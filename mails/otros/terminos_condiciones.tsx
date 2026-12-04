// Migración de templates/specials/iphone.html
import { Disclaimer, Footer, Image, Layout, Raw, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "02dic_a_activos_terminosycondiciones" });
const premios = u.link("/terminos-y-condiciones");

export default Layout({
  subject: "🍀 Información importante sobre tu suscripción",
  preheader:
    "Hemos actualizado nuestros Términos y Condiciones. Revísalos aquí.",
  body: [
    Image({
      src: "NHSSV2_TENEMOS_UNA_ACTUALIZACION_IMPORTANTE_BANNER.png",
      alt: "Tenemos una actualización importante",
      href: premios,
    }),
    Text({
      variant: "primary",
      html: "Hola {{name}}",
      size: 24,
      padding: [20, 10],
    }),
    Text({
      variant: "body",
      html: (
        <span class="fw-700">
          <strong>
            <b>Hemos actualizado nuestros Términos y Condiciones.</b>
          </strong>
        </span>
      ),
      padding: [0, 20],
    }),
    Text({
      variant: "body",
      html: (
        <>
          En No Hay Sin Suerte queremos que estés siempre informado y que
          disfrutes de nuestra comunidad con total transparencia. 🍀
        </>
      ),
      padding: [0, 10],
    }),
    Text({
      variant: "body",
      html: (
        <>
          Por eso, te comunicamos que hemos realizado cambios en nuestros
          Términos y Condiciones generales.
        </>
      ),
      padding: [0, 0],
    }),
    Text({
      variant: "body",
      html: (
        <>
          Te invitamos a revisar el documento actualizado y conocer las
          condiciones aplicables a tu suscripción.
        </>
      ),
      padding: [0, 10],
    }),
    Image({
      src: "NHSSV2_IR_A_LA_WEB_BUTTON.png",
      alt: "Botón Quiero mi 2 por 1",
      width: 211,
      href: premios,
      padding: [20, 10],
    }),
    Text({
      html: "En caso tengas alguna duda, escríbenos a:",
      variant: "highlight",
      size: 18,
      padding: [20, 10],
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
      padding: [0, 30]
    }),
    Footer(),
    Disclaimer(),
  ],
});
