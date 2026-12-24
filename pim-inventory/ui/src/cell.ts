// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { view } from './element'
import stylesText from './styles.css?inline'
import AvailableCell from './app/AvailableCell.vue'

const Element = view(import.meta.url, AvailableCell, {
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
    "product-ids": {
      "type": "array",
      "default": [],
      "description": "Product IDs on the visible grid page or action selection."
    },
    "group-ids": {
      "type": "array",
      "default": [],
      "description": "Sellable variants whose available units are summed for a model row."
    },
    "revision": {
      "type": "number",
      "default": 0,
      "description": "Page revision that invalidates the shared stock read."
    }
  }
}, stylesText)

export async function webComponent() { return Element }
