// Migración de templates/specials/iphone.html
import { Disclaimer, Footer, Image, Layout, Text, utm } from "#brands/nhss";

const u = utm({ campaign: "27nov_c_happymusiclive" });
const premios = u.url('https://forms.gle/iobGVMTe7ez9fDd98');

export default Layout({
  subject: "Hermanito por ser parte de NHSS te invitamos a Happy Music Live 🎤",
  preheader: "Registrate antes que se acaben los cupos",
  body: [
    Image({
      src: "NHSSV2_JORGITO_OPULENTE_BANNER.png",
      alt: "",
      href: premios,
    }),
    Text({
      variant: "highlight",
      html: "Hola {{name}}",
      size: 24,
      padding: [20, 10],
    }),
    Text({
      variant: "body",
      html: "Ser suscriptor también tiene sus beneficios… y esta vez queremos invitarte a disfrutar uno en persona. 💜 😌",
      padding: [0, 10],
    }),
    Text({
      variant: "body",
      html: (
        <>
          Te invitamos al concierto de Happy Music Live el{" "}
          <span class="fw-700 text-secondary">
            <strong>
              <b>04 de diciembre en el Estadio nacional</b>
            </strong>
          </span>
        </>
      ),
      padding: [0, 10],
    }),
    Text({
      variant: "body",
      html: (
        <>
          🎟️ La entrada incluye un acompañante, porque las mejores experiencias
          siempre se disfrutan en buena compañía.
        </>
      ),
      padding: [0, 10],
    }),
    Text({
      variant: "body",
      html: (
        <span class="fw-700">
          <strong>
            <b>
              ⚠️ Los cupos son limitados, así que si quieres asegurar tu lugar,
              regístrate lo antes posible.
            </b>
          </strong>
        </span>
      ),
      padding: [0, 10],
    }),
    Image({
      src: "NHSSV2_REGISTRARME_BUTTON.png",
      alt: "Botón Quiero mi 2 por 1",
      width: 211,
      href: premios,
      padding: [20, 20],
    }),
    Image({
      src: "NHSSV2_CAMPAIGN_TIENES_HASTA_EL_1_ASSET.png",
      alt: "Tienes hasta el 01 de diciembre (o hasta que se acaben los cupos)",
      width: "70%",
      href: premios,
      padding: [20, 20],
    }),
    Text({
      variant: "body",
      html: <>Nos vemos 🧢</>,
      padding: [0, 10],
    }),
    Text({
      variant: "body",
      html: <>Atentamente,</>,
      padding: [0, 0],
    }),
    Text({
      variant: "body",
      html: (
        <span class="fw-700">
          <strong>
            <b>Equipo No hay sin suerte</b>
          </strong>
        </span>
      ),
      padding: [0, 30],
    }),
    Footer(),
    Disclaimer(),
  ],
});
