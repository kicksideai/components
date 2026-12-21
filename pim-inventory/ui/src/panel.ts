// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { view } from './element'
import stylesText from './styles.css?inline'
import StockPanel from './app/StockPanel.vue'

const Element = view(import.meta.url, StockPanel, {
  "type": "object",
  "properties": {
    "catalog-id": {
      "type": "string",
      "default": "",
      "description": "Catalog whose inventory is read or changed."
    },
    "product-id": {
      "type": "string",
      "default": "",
      "description": "Product displayed by this view."
    },
    "family": {
      "type": "string",
      "default": "",
      "description": "Product family supplied by the PIM editor."
    },
    "readonly": {
      "type": "boolean",
      "default": false,
      "description": "Shows stock without the commands that change it."
    }
  }
}, stylesText)

export async function webComponent() { return Element }
