<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# PIM administration

Set up the product catalogs of KickSide PIM: which fields a product has, which values are allowed, what a sales channel needs, and which add-ons a catalog uses.

It adds **System → Catalogs**. People who edit products use **Products** from `kickside/pim-ui` instead.

## Install

1. Open **System → Modules** in KickSide and install the modules you need:

   - `kickside/pim`: the catalogs themselves, the tools for agents and the API
   - `kickside/pim-admin`: **System → Catalogs**, where an administrator sets up a catalog
   - `kickside/pim-ui`: **Products** in the menu, where people browse and edit products
   - `kickside/pim-inventory`: optional, for locations, stock and reservations

2. In **System → Security**, give **PIM catalog administration** to the people who set catalogs up.

## First steps

1. Open **System → Catalogs** and choose **Create catalog**.
2. Under the catalog's settings, add fields. Each field has a type, such as text, money with a currency, a date or a choice from a list.
3. Create a family, such as *Shoe*, and list the fields a product must have before it can be sold.
4. Choose **Review changes**. KickSide shows what changes and what it means for existing products. Then apply.

Nothing changes until you apply. Fields that already hold values cannot be turned into something the values do not fit.

## More

[KickSide PIM](https://github.com/kicksideai/components/tree/main/pim) · [Full behavior](https://github.com/kicksideai/components/blob/main/pim-admin/docs/SPEC.md) · [Developing this module](https://github.com/kicksideai/components/blob/main/pim-admin/README.md)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/pim-admin/LICENSE) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
