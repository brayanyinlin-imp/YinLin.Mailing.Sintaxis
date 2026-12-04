import type { Brand } from '#core/brand'
import { asset, cssWidth, esc, row, table, type Html, type Padding, type Width } from '#core/html'

export interface ImageProps {
  /** Nombre del archivo en el blob o URL https absoluta. */
  src: string
  /** Obligatorio: el mail debe entenderse con las imágenes bloqueadas. */
  alt: string
  /** '100%' (banner), '80%' (fluida) o px (botón PNG). Por defecto '100%'. */
  width?: Width
  /** Link de la campaña: u.link() o u.url(). */
  href?: string
  padding?: Padding
  /**
   * Agrega `?version=xxxxx` aleatorio en cada `pnpm build` para saltarse la caché
   * cuando se reemplazó la imagen en el blob con el mismo nombre. En `pnpm dev` no se aplica.
   */
  bust?: boolean
}

/** Agrega un `version` aleatorio de 5 caracteres (a-z0-9) a la URL. */
const withVersion = (url: string): string =>
  `${url}${url.includes('?') ? '&' : '?'}version=${Math.random().toString(36).slice(2, 7).padEnd(5, '0')}`

/** Banner, título-imagen, premio o botón PNG. Las imágenes se resuelven contra el blob de la marca. */
export const createImage =
  (brand: Pick<Brand, 'assets'>) =>
  ({ src, alt, width = '100%', href, padding = [0, 0], bust = false }: ImageProps): Html => {
    const url = asset(brand.assets, src)
    const img =
      `<img src="${bust && !process.env.MAILING_DEV ? withVersion(url) : url}" width="${width}" alt="${esc(alt)}" ` +
      `style="display:block;border:0;outline:none;width:${cssWidth(width)};max-width:100%;height:auto;margin:0 auto">`
    const content = href ? `<a href="${href}" target="_blank" style="text-decoration:none">${img}</a>` : img
    return table(row(content, padding, 'font-size:0;line-height:0'))
  }
