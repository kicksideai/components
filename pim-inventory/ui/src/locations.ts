// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { view } from './element'
import stylesText from './styles.css?inline'
import LocationsAction from './app/LocationsAction.vue'

const Element = view(import.meta.url, LocationsAction, {
  "type": "object",
  "properties": {
    "catalog-id": {
      "type": "string",
      "default": "",
      "description": "Catalog whose inventory is read or changed."
    },
    "product-ids": {
      "type": "array",
      "default": [],
      "description": "Product IDs on the visible grid page or action selection."
    },
    "target": {
      "type": "string",
      "default": "catalog",
      "description": "Action target declared by the extension."
    }
  }
}, stylesText)

export async function webComponent() { return Element }
