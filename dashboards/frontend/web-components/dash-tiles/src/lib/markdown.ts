// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The tags and attributes that Markdown text may have in a tile. `<wippy-markdown>` takes both lists as JSON text. With its
 * own default the component also takes the tags that the host adds, so the tiles always give it these fixed lists.
 *
 * The tags are the default list of the component (wippy-swiss/markdown 0.3) without pictures.
 */
const TAGS = [
  'address', 'article', 'aside', 'footer', 'header', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hgroup', 'main', 'nav', 'section',
  'blockquote', 'dd', 'div', 'dl', 'dt', 'figcaption', 'figure', 'hr', 'li', 'ol', 'p', 'pre', 'ul',
  'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd', 'mark', 'q', 'rb', 'rp', 'rt', 'rtc', 'ruby',
  's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var', 'wbr',
  'caption', 'col', 'colgroup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr',
]

const ATTRIBUTES = { a: ['href', 'name', 'target'], span: ['class'], pre: ['class'], code: ['class'] }

/** The tag of the component that renders Markdown. */
export const MARKDOWN_TAG = 'wippy-markdown'

/** The value of its attribute `allowed-tags`. */
export const MARKDOWN_TAGS = JSON.stringify(TAGS)

/** The value of its attribute `allowed-attributes`. */
export const MARKDOWN_ATTRIBUTES = JSON.stringify(ATTRIBUTES)
