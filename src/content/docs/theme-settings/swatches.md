---
title: 'Swatches'
description: 'These settings allow you to customize the swatches in your online store.'
---

These settings allow you to customize the swatches in your online store. In the **Swatches** section, you can control the attribute names to convert to color and image swatches.

![Product swatches](../../../assets/images/theme-settings--product-swatches.png)

1. From your Shopify admin, go to **Online Store** > **Themes** and click **Customize** button next to the Sober theme.
2. Click **Theme Settings** icon (⚙️), and then open the **Swatches** section.
3. Configure the swatch settings.
4. Click **Save**.

![Swatches settings](../../../assets/images/theme-settings--settings-swatches.png)

## Swatches option name

- **Swatches option name**: Specify the attribute names to be displayed as swatches. Separate multiple attribute names with commas (e.g., `Color,Size`).

## Swatches value

- **Swatches value**: Define the values for each swatch. List swatch pairs in the following format, with each entry on a new line:
  `ColorName: #hexcode or ColorName: swatch.png`
  For example:

  ```
  Beige:#F5F5DC
  Black:#000000
  Blue:#0000FF
  Bronze:#CD7F32
  Brown:#A52A2A
  Gray:#808080
  Grey:#808080
  Green:#008000
  Navy:#000080
  Navy Blue:#003254
  Orange:#FFA500
  Pink:#FFC0CB
  Red:#FF0000
  White:#F9F9F9
  Rose gold:#B76E79
  Small:S
  ```

  For image swatches, the format is `Attribute name: filename.(jpg|png)`. For example, if you want to use `red-flower.png` for the "Red" color, you should set it up as `Red: red-flower.png`.

  Make sure to upload your image files to **Content > Files** in your Shopify admin so they can be displayed correctly in your store.

## Shopify default color swatches

This theme also supports the default swatches system of Shopify, which was introduced in 2024. If attribute swatches are set up for a product using Shopify's category metafields, the theme will prioritize these swatches over the custom swatches defined in the theme settings.

For more details on how to set up attribute swatches using Shopify's category metafields, please refer to [Shopify's documentation on adding color swatches](https://help.shopify.com/en/manual/custom-data/metafields/category-metafields/using-category-metafields).
