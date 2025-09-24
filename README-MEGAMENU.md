# Shopify Mega Menu Implementation

## Overview

This implementation provides a flexible, configurable mega menu system for Shopify themes. The mega menu supports up to 4 columns and can display a mix of navigation menus, promotional images, and featured products.

## Features

- ✅ **Flexible Column Layout**: 1-4 columns configurable via Theme Editor
- ✅ **Mixed Content Types**: Menu links, promotional images, and featured products
- ✅ **Responsive Design**: Mobile-friendly with touch support
- ✅ **Theme Editor Integration**: Full customization through Shopify's Theme Editor
- ✅ **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- ✅ **Multiple Layout Options**: Horizontal, Horizontal Centered, and Vertical layouts
- ✅ **Promotional Content**: Up to 3 images + 1 featured product per mega menu
- ✅ **Smooth Animations**: CSS transitions and hover effects

## Setup Instructions

### 1. File Structure

The mega menu consists of these files:
- `sections/header.liquid` - Main header section with mega menu logic
- `snippets/mega-menu.liquid` - Mega menu rendering snippet  
- `assets/theme.css` - Styling for the mega menu
- `assets/theme.js` - Interactive functionality

### 2. Theme Editor Configuration

1. **Go to your Shopify Admin** → Themes → Customize
2. **Navigate to Header section**
3. **Add a new "Mega menu" block**
4. **Configure the block settings**:

#### Basic Settings:
- **Menu item**: Enter the exact name of your navigation menu item (case-sensitive)
- **Layout**: Choose from Horizontal, Horizontal (centered), or Vertical
- **Maximum columns**: Set 1-4 columns
- **Submenu style**: Bold text only or Bold headings only

#### Promotional Images (up to 3):
- **Image**: Upload promotional image (1200x1200px recommended)
- **Heading**: Optional text overlay
- **Link**: Optional URL for the image
- **Heading color**: Text color for the overlay

#### Featured Product:
- **Product**: Select a product to feature
- **Card background**: Background color for product card
- **Card text**: Text color for product info

#### Appearance:
- **Promotional content layout**: Grid, Collage, or Carousel
- **Stretch to fill**: Option to stretch promotional content
- **Background colors**: Customize mega menu appearance

### 3. Navigation Menu Setup

1. **Go to Navigation** in your Shopify Admin
2. **Edit your main menu**
3. **Add sub-menu items** under the parent items where you want mega menus
4. **Ensure menu item names match exactly** with the "Menu item" setting in Theme Editor

### 4. Example Menu Structure

```
Main Navigation:
├── Home
├── Shop ← (Configure mega menu for this)
│   ├── New Arrivals
│   ├── Best Sellers  
│   ├── Sale Items
│   └── All Products
├── Collections ← (Configure mega menu for this)
│   ├── Men's
│   ├── Women's
│   └── Accessories
└── About
```

## Customization Options

### Theme Settings (Header Section)

- **Container width**: Maximum width of header content
- **Header height**: Height of the header bar
- **Logo height**: Maximum height for your logo
- **Navigation spacing**: Space between navigation items
- **Font settings**: Size and weight of navigation text
- **Color scheme**: Header background, border, text, and hover colors

### Per-Mega Menu Settings

Each mega menu block can have unique:
- Column count (1-4)
- Layout style
- Promotional images with custom overlays
- Featured product with custom styling
- Color schemes

### CSS Customization

Key CSS classes for further customization:

```css
.store-header { }                    /* Main header */
.header-nav { }                      /* Navigation container */
.has-mega-menu { }                   /* Menu items with mega menus */
.mega-menu { }                       /* Mega menu container */
.mega-menu-content { }               /* Content grid */
.mega-menu-links { }                 /* Navigation links section */
.mega-menu-promo { }                 /* Promotional content section */
.promo-item { }                      /* Individual promo items */
```

## Mobile Experience

- **Touch-friendly**: Tap to open/close mega menus
- **Responsive layout**: Stacks content vertically on mobile
- **Mobile menu**: Hamburger menu for smaller screens
- **Overlay**: Full-screen overlay on mobile for better UX

## Accessibility Features

- **ARIA attributes**: Proper labeling for screen readers
- **Keyboard navigation**: Tab, Enter, Space, and Escape key support
- **Focus management**: Logical tab order and focus indicators
- **High contrast support**: Respects user's system preferences

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari 12+, Chrome Mobile 70+)

## Troubleshooting

### Mega Menu Not Appearing
1. Check that the "Menu item" setting exactly matches your navigation item name
2. Ensure the navigation menu has sub-items
3. Verify the mega menu block is added to the header section

### Styling Issues
1. Check that `theme.css` and `theme.js` are properly linked in `theme.liquid`
2. Clear browser cache
3. Check for CSS conflicts with existing theme styles

### Mobile Menu Not Working
1. Ensure JavaScript is loading properly
2. Check browser console for errors
3. Verify mobile menu HTML structure is generated

## Performance Notes

- Images are lazy-loaded for better performance
- CSS animations use hardware acceleration
- JavaScript uses event delegation for efficiency
- Minimal DOM manipulation for smooth interactions

## Customization Examples

### Adding Custom Colors

```css
.mega-menu[data-layout="horizontal"] {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.mega-menu-heading {
  color: #2c3e50;
  border-bottom-color: #3498db;
}
```

### Custom Animation

```css
.mega-menu {
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.has-mega-menu:hover .mega-menu {
  transform: translateX(-50%) translateY(0) scale(1.02);
}
```

## Support

For questions or issues with this mega menu implementation:

1. Check this documentation first
2. Review browser console for JavaScript errors
3. Validate HTML structure in browser dev tools
4. Test with different menu structures

## License

This mega menu implementation is designed for Shopify themes and follows Shopify's theme development standards.