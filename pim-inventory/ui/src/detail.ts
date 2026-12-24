// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { view } from './element'
import stylesText from './styles.css?inline'
import LocationDetail from './app/LocationDetail.vue'

const Element = view(import.meta.url, LocationDetail, {
  "type": "object",
  "properties": {
    "catalog-id": {
      "type": "string",
      "default": "",
      "description": "Catalog whose inventory is read or changed."
    },
    "kind": {
      "type": "string",
      "default": "inventory.location",
      "description": "Registered link kind."
    },
    "target": {
      "type": "string",
      "default": "",
      "description": "Location ID whose label and status are displayed."
    }
  }
}, stylesText)

export async function webComponent() { return Element }
