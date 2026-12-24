// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { view } from './element'
import stylesText from './styles.css?inline'
import LocationPicker from './app/LocationPicker.vue'

const Element = view(import.meta.url, LocationPicker, {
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
    "value": {
      "type": "string",
      "default": "null",
      "description": "JSON reference or reference array."
    },
    "readonly": {
      "type": "boolean",
      "default": false,
      "description": "Disables changes to the selected locations."
    },
    "cardinality": {
      "type": "string",
      "default": "one",
      "description": "Declared one, list or set cardinality."
    },
    "context": {
      "type": "string",
      "default": "{}",
      "description": "JSON value context of the edited attribute."
    },
    "label": {
      "type": "string",
      "default": "",
      "description": "Name of the edited field, for the control's accessible name."
    }
  }
}, stylesText)

export async function webComponent() { return Element }
