// Migración de templates/birthday/birthday_template.html
import { Disclaimer, Footer, Image, Layout, Raw, Text, utm } from "#brands/nhss";

// La plantilla usaba "14SEP_B_ACTIVOS_CUMPLEAÑOS_R1": la "Ñ" no es válida en utm_campaign.
const u = utm({ campaign: "14SEP_B_ACTIVOS_CUMPLEANOS_R1" });
const beneficios = u.link("/beneficios");
const premios = u.link("/premios");

export default Layout({
  // TODO: la plantilla no tenía asunto; confirmar.
  subject: "{{name}}, tu cumpleaños será eterno… pero tu beneficio no 😬",
  preheader: "Chillis, +Nutrico, LongHorn y muchas más te tienen una sorpresa",
  body: [
    Image({
      src: "NHSSV2_FELIZ_CUMPLEANIOS_MARRON_BANNER.png",
      alt: "Feliz cumpleaños marron",
      href: premios,
    }),
    Text({
      html: "{{name}}, tu cumpleaños será eterno… pero tu beneficio no 😬",
      variant: "primary",
      size: 20,
      box: 360,
      padding: [10, 0],
    }),
    Text({
      html: "Ese gustito que te dejamos listo… todavía te está esperando. Pero si no lo usas este mes… chau nomás. Nos aliamos con marcas para que no celebres como cualquiera…",
      padding: [10, 20],
    }),
    Image({
      src: "NHSSV2_CUMPLEANIOS_BENEFITS_1_JULY.png",
      alt: "Beneficios de cumpleaños: 1 porción de tequeños en LongHorn, Skillet Chocolate Chip Cookie en Chilis, Tipo de cambio exclusivo en Tucambista, 1 Pancake suertudo Ihop, 1 Piqueos gratis en Nutrico, 2x1 en jumpspot",
      width: "80%",
      href: beneficios,
      padding: [0, 30],
    }),
    Text({
      html: "Imágenes referenciales. Aplica términos y condiciones",
      variant: "note",
      padding: [5, 30],
    }),
    Image({
      src: "NHSSV2_COMO_LO_RECLAMAS_TITULO.png",
      alt: "¿Cómo lo reclamas?",
      width: "40%",
      href: u.link("/beneficios", { params: { utm_term: "felizCumpleMarron" } }),
    }),
    Raw({
      name: "pasos-cumpleanos",
      padding: [20, 20],
      html: (
        <table
          role="presentation"
          border="0"
          cellpadding="0"
          cellspacing="0"
          width="360"
          align="center"
          class="font-main fs-16 text-main"
          style="border-collapse:collapse;width:100%;max-width:360px;margin:0 auto;text-align:left"
        >
          <tr>
            <td valign="top" width="20">1.</td>
            <td style="padding-bottom:5px">
              Ingresa a jorgitoluna.com y <b>genera el código ese mismo día</b>
            </td>
          </tr>
          <tr>
            <td valign="top">2.</td>
            <td style="padding-bottom:5px">Presenta este beneficio en la tienda física</td>
          </tr>
          <tr>
            <td valign="top">3.</td>
            <td style="padding-bottom:5px">Indica tu DNI al equipo de la marca</td>
          </tr>
          <tr>
            <td valign="top">4.</td>
            <td style="padding-bottom:5px">
              El personal validará tu suscripción activa y que estés dentro de
              tu mes de cumpleaños
            </td>
          </tr>
          <tr>
            <td valign="top">5.</td>
            <td style="padding-bottom:5px">
              Una vez validado, el beneficio se marcará como usado y no podrá
              volver a canjearse
            </td>
          </tr>
          <tr>
            <td valign="top">6.</td>
            <td>¡Y listo, disfruta de tu increíble beneficio!</td>
          </tr>
        </table>
      ),
    }),
    Text({
      html: (
        <>
          <span class="fw-700 text-secondary">OJITO HERMANITO:</span> Si
          generas tu código solo podrás{" "}
          <span class="fw-700">
            <strong>
              <b>usarlo el mes de tu cumple.</b>
            </strong>
          </span>
        </>
      ),
      size: 18,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_VER_BENEFICIO_BUTTON.png",
      alt: "Botón Ver beneficio",
      width: 222,
      href: beneficios,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_2X1_EN_TODOS_PREMIOS_DE_SEPTIEMBRE_14_SEPTEMBER.png",
      alt: "Promoción 2x1 en premios de septiembre: iPhone 18 Pro, MacBook Neo 13, viaje a Punta Cana e iPad Air M4 el 17; BMW X3 y 3 Mazda CX-30 Prime el 24.",
      href: premios,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_DE_NUEVO_FELIZ_CUMPLEANIOS_MARRON.png",
      alt: "Porque la suerte también premia a quienes más confían. De nuevo, ¡Feliz cumpleaños marron!",
      width: 382,
      href: premios,
      padding: [0, 20],
    }),
    Image({
      src: "NHSSV2_AUMENTAR_CHANCES_BUTTON.png",
      alt: "Botón Aumentar chances",
      width: 382,
      href: premios,
      padding: [0, 20],
    }),
    Footer({
      href: "https://drive.google.com/file/d/1TwQ8FCt_MPkbmuTrIhUWCXtSIfwaBsB7/view",
    }),
    Disclaimer({
      extra: [
        "Compra máxima de 300 chances y mínima de 20 chances. Promoción válida del 03 de septiembre al 24 de septiembre de 2026.",
        "Recuerda, adquirir más chances no garantiza ganar; solo aumenta tus probabilidades.",
      ],
    }),
  ],
});
