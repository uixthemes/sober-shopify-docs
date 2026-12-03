---
title: 'Slideshow section'
description: 'The slideshow section is a dynamic and visually appealing way to showcase multiple images or promotional content on your storefront.'
---

The slideshow section is a dynamic and visually appealing way to showcase multiple images or promotional content on your storefront. It allows you to display a series of slides in a carousel format, each potentially featuring different images, text, and calls to action. Use this section on your homepage or any page where you want to grab attention and communicate key messages effectively.

![Slideshow section example](../../../assets/images/sections--slideshow.png)
_Slideshow section example_

## Usage

To use the slideshow section:

1. Go to **Online Store > Themes > Customize**.
2. In the theme editor, select the section where you want to add the slideshow section.
3. Click **Add section** and choose **Slideshow**.
4. Configure the general settings to customize the overall appearance and behavior of the slideshow.
5. Add slide blocks to create individual slides within the slideshow.
6. Configure the settings within each slide block to add images, text, buttons, and customize the content of each slide.
7. Drag and drop the slideshow section and slide blocks to arrange them as desired on the page.

## Settings

![Slideshow section's settings](../../../assets/images/sections--slideshow-settings.png)
_Slideshow section's settings_

### Layout

- **Slide width**: Adjust the width of the slideshow section on the page. Options include:
  - **Container**: The slideshow width is limited to the main content container of the page, providing a balanced layout.
  - **Wide**: The slideshow extends wider than the container but maintains some side margins.
  - **Fluid**: The slideshow stretches to the full width of the screen, minus any theme-defined side paddings.
  - **Full**: The slideshow occupies the entire width of the screen, edge-to-edge.

- **Slide height**: Determine the height of the slideshow. Options include:
  - **Adapt**: The slideshow height adjusts dynamically to fit the height of the content within each slide, ensuring no content is cropped.
  - **Small**: Sets a fixed, smaller height for the slideshow, ideal for compact layouts.
  - **Medium**: Sets a moderate fixed height for the slideshow, balancing visual impact and content space.
  - **Large**: Sets a larger fixed height for the slideshow, creating a more prominent visual element.
  - **Full**: The slideshow expands to occupy the full height of the viewport, creating an immersive experience.

- **Animation**: Choose the transition animation between slides:
  - **Fade**: Slides smoothly fade in and out, providing a subtle transition.
  - **Slide**: Slides horizontally slide in and out, creating a dynamic movement effect.

- **Autoplay**: Set the slideshow to automatically transition between slides after a specified interval. Use the slider to select the autoplay speed in seconds (from 3s to 9s).

- **Slide content width**: Control the width of the content area within each slide (text, buttons, etc.). Options include:
  - **Contained width**: The content width is restricted to the main content container, aligning with page text elements.
  - **Full slide width (small gap)**: The content expands to full width of the slide but with a small gap on sides.
  - **Full slide width (medium gap)**: The content expands to full width of the slide but with a medium gap on sides.

### Pagination

- **Pagination style**: Select the style of pagination indicators displayed below the slideshow, allowing users to navigate between slides. Options include:
  - **None**: No pagination is displayed.
  - **Dots**: Displays simple dot indicators for each slide.
  - **Dashes**: Uses dashes as pagination indicators.
  - **Numbers**: Shows slide numbers as pagination.
  - **Fraction**: Displays the current slide number and the total number of slides (e.g., 1/3).
  - **Tabs**: Uses tab-like indicators for each slide, often displaying a preview or title.

- **Pagination position**: Determine the position of the pagination indicators relative to the slideshow. Options include:
  - **Bottom**: Pagination appears below the slideshow, centered.
  - **Bottom-left**: Pagination is positioned at the bottom-left corner of the slideshow.
  - **Bottom-right**: Pagination is positioned at the bottom-right corner of the slideshow.
  - **Left**: Pagination is placed to the left of the slideshow, vertically aligned.
  - **Right**: Pagination is placed to the right of the slideshow, vertically aligned.

### Navigation

- **Navigation style**: Choose the style of navigation arrows displayed on the sides of the slideshow, allowing users to manually navigate between slides. Options include:
  - **None**: No navigation arrows are displayed.
  - **Angle**: Uses angle bracket icons for navigation arrows.
  - **Arrow**: Displays standard arrow icons for navigation.
  - **Wide arrow**: Uses wider arrow icons for more prominent navigation.
  - **Outline arrow**: Displays outlined arrow icons for a minimalist look.

- **Navigation position**: Determine the vertical position of the navigation arrows relative to the slideshow. Options include:
  - **Middle**: Navigation arrows are vertically centered alongside the slideshow.
  - **Bottom-left**: Navigation arrows are positioned at the bottom-left corner of the slideshow.
  - **Bottom-right**: Navigation arrows are positioned at the bottom-right corner of the slideshow.

## Blocks

### Slide

The **Slide** block is used to create individual slides within the slideshow section. Each slide block contains settings for an image, text content, and button links, allowing you to build rich and engaging slides.

![Slideshow slide block settings](../../../assets/images/sections--slideshow__slide-settings-content.png)

- **Name**: Set an internal name for the slide. This name is only visible in the theme editor for organizational purposes and does not appear on the storefront.

- **Image**: Upload an image for the slide. This image will be the primary visual element of the slide.

- **Heading**: Add a main heading to the slide. Use rich text formatting to style the heading as needed.

- **Heading size**: Select the size of the heading text. Options range from **Small (3xl)** to **Extra Large (7xl)**, allowing you to adjust the heading's prominence.

- **Subheading**: Add a subheading to the slide. This is displayed above the main heading and can be used for introductory or supporting text. Uses inline rich text formatting.

- **Description**: Include body text for the slide. This text provides additional context or information and is displayed below the heading. Use rich text formatting to style the text.

![Slideshow slide block settings button](../../../assets/images/sections--slideshow__slide-settings-button.png)

- **Button label**: Enter the text for the primary button on the slide. If left blank, no primary button will be displayed.

- **Button link**: Specify the URL that the primary button should link to.

- **Button style**: Choose the visual style of the primary button. Options include:
  - **Solid**: A button with a filled background color.
  - **Outline**: A button with a transparent background and a colored border.
  - **Underline**: A button style that is represented by an underlined text link.
  - **Link**: A button that appears as a simple text link.

- **Secondary button label**: Enter the text for a secondary button on the slide. This button is displayed next to the primary button. If left blank, no secondary button will be displayed.

- **Secondary button link**: Specify the URL that the secondary button should link to.

- **Secondary button style**: Choose the visual style for the secondary button, with the same style options as the primary button (Solid, Outline, Underline, Link).

- **Color scheme**: Select a [color scheme](../../theme-settings/colors/) to define the colors for the text, background, and other elements within this specific slide. This allows you to customize the color palette for each slide individually.

- **Layers animation**: Choose an animation style for the content elements (heading, text, buttons) within the slide. Options include:
  - **Fade in**: Content elements fade in smoothly.
  - **Fade in up**: Content elements fade in while moving upwards.
  - **Fade in down**: Content elements fade in while moving downwards.

#### Content alignment

- **Content position**: Determine the position of the text content within the slide relative to the image. Options include various positions like **top-left**, **top**, **top-right**, **left**, **center**, **right**, **bottom-left**, **bottom**, and **bottom-right**.

- **Text alignment**: Control the horizontal alignment of the text content within its container. Options include: **Left**, **Center**, and **Right**.

- **Layers spacing**: Adjust the vertical spacing between the content layers (subheading, heading, text, buttons) within the slide. Options include:
  - **sm**: Small spacing between layers.
  - **md**: Medium spacing between layers.
  - **lg**: Large spacing between layers.
