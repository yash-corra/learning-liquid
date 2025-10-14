# Product Metafields Documentation

## Overview
This implementation adds expandable product metafield sections to your product page (PDP). Metafields display additional product information in collapsible sections below the product description.

## Supported Metafields

### ✅ **Core Metafields**
- **Material** (`custom.material`) - Product material information
- **Care Guide** (`custom.care_guide`) - Care and maintenance instructions
- **Delivery Time** (`custom.delivery_time`) - Shipping and delivery information

### ✅ **Additional Metafields**
- **Size Guide** (`custom.size_guide`) - Sizing information and charts
- **Warranty** (`custom.warranty`) - Warranty and guarantee details

## Setup Instructions

### 1. **Create Metafields in Shopify Admin**

1. Go to **Settings** → **Metafields**
2. Select **Products** 
3. Click **Add definition**
4. Create each metafield:

#### Material Metafield
```
Namespace and key: custom.material
Name: Material
Description: Product material information
Type: Single line text
```

#### Care Guide Metafield
```
Namespace and key: custom.care_guide
Name: Care Guide
Description: Care and maintenance instructions
Type: Multi-line text
```

#### Delivery Time Metafield
```
Namespace and key: custom.delivery_time
Name: Delivery Time
Description: Shipping and delivery information
Type: Multi-line text
```

#### Size Guide Metafield (Optional)
```
Namespace and key: custom.size_guide
Name: Size Guide
Description: Sizing information
Type: Multi-line text
```

#### Warranty Metafield (Optional)
```
Namespace and key: custom.warranty
Name: Warranty
Description: Warranty information
Type: Multi-line text
```

### 2. **Add Content to Products**

1. Go to **Products** in your Shopify admin
2. Select a product to edit
3. Scroll down to **Metafields** section
4. Fill in the metafield values you want to display
5. Save the product

### 3. **Configure Theme Editor**

1. Go to **Online Store** → **Themes** → **Customize**
2. Navigate to a **Product page**
3. In the **Product information** section:
   - Click **Add block**
   - Select **Product Metafields**
   - Position it where you want (typically after description)
4. **Save** your changes

## Features

### ✅ **Smart Display Logic**
- **Auto-hide**: Sections only appear if metafield has content
- **Clean interface**: Empty metafields don't create empty sections
- **Responsive**: Works on all screen sizes

### ✅ **Expandable Sections**
- **Click to expand**: Sections start collapsed to save space
- **Smooth animations**: CSS transitions for professional feel
- **Visual indicators**: Arrow icons show expand/collapse state

### ✅ **Accessibility Features**
- **ARIA attributes**: Screen reader support
- **Keyboard navigation**: Enter/Space to toggle sections
- **Focus indicators**: Clear focus states for keyboard users

### ✅ **Professional Styling**
- **Card-based design**: Clean, modern appearance
- **Hover effects**: Interactive feedback
- **Consistent typography**: Matches your theme
- **Mobile optimized**: Touch-friendly on mobile devices

## Customization

### CSS Classes
```css
.product-metafields          /* Container for all metafields */
.metafield-section          /* Individual metafield section */
.metafield-toggle           /* Clickable header button */
.metafield-title            /* Section title text */
.metafield-arrow            /* Expand/collapse icon */
.metafield-content          /* Collapsible content area */
.metafield-text             /* Text content styling */
```

### Example Customizations

#### Change Colors
```css
.metafield-toggle {
  background: #f0f0f0;  /* Header background */
}

.metafield-title {
  color: #333;          /* Title text color */
}
```

#### Adjust Spacing
```css
.metafield-section {
  margin-bottom: 16px;  /* Space between sections */
}

.metafield-text {
  padding: 24px;        /* Content padding */
}
```

#### Remove Borders
```css
.metafield-section {
  border: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

## Adding New Metafields

To add additional metafields:

1. **Create the metafield** in Shopify admin
2. **Add Liquid code** to `main-product.liquid`:

```liquid
{% if product.metafields.custom.your_metafield != blank %}
  <div class="metafield-section">
    <button class="metafield-toggle" aria-expanded="false" aria-controls="your-metafield-content">
      <span class="metafield-title">Your Title</span>
      <svg class="metafield-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div class="metafield-content" id="your-metafield-content">
      <div class="metafield-text">
        {{ product.metafields.custom.your_metafield.value }}
      </div>
    </div>
  </div>
{% endif %}
```

## Content Formatting

### Multi-line Text
For care guides and delivery information, use line breaks:
```
Wash in cold water
Do not bleach
Tumble dry low
Iron on low heat
```

### Rich Text
You can use basic HTML in metafields:
```
<strong>Free shipping</strong> on orders over $50
<br>
Standard delivery: 3-5 business days
<br>
Express delivery: 1-2 business days
```

## Troubleshooting

### Metafields Not Showing
1. **Check metafield values**: Ensure products have metafield content
2. **Verify metafield keys**: Must match exactly (e.g., `custom.material`)
3. **Check Theme Editor**: Ensure "Product Metafields" block is added
4. **Clear cache**: Refresh the page or clear browser cache

### Styling Issues
1. **CSS conflicts**: Check for theme CSS that might override styles
2. **Responsive problems**: Test on different screen sizes
3. **Animation issues**: Ensure JavaScript is loading properly

### JavaScript Not Working
1. **Check console**: Look for JavaScript errors in browser console
2. **Verify theme.js**: Ensure ProductMetafields class is included
3. **DOM ready**: Make sure initialization happens after page load

## Best Practices

### Content Guidelines
- **Keep it concise**: Users prefer scannable information
- **Use clear headings**: Make section purposes obvious
- **Format consistently**: Use similar structure across products
- **Test readability**: Ensure text is easy to read on mobile

### SEO Considerations
- **Structured data**: Consider adding schema markup for product details
- **Content value**: Metafields add unique content that helps SEO
- **User experience**: Better UX leads to better search rankings

### Performance
- **Conditional loading**: Sections only render if content exists
- **CSS animations**: Use CSS instead of JavaScript for better performance
- **Image optimization**: If adding images to metafields, optimize them

This metafields implementation provides a professional, accessible way to display additional product information while maintaining a clean, user-friendly interface.