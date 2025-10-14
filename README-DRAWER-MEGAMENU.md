# Drawer/Flyout Mega Menu Documentation

## Overview
This implementation adds a flyout/drawer style mega menu as an alternative to the dropdown mega menu. The drawer slides in from the right side of the screen and provides a clean, modern navigation experience.

## Features

### ✅ **Dual Layout Options**
- **Dropdown Mega Menu**: Traditional full-width dropdown
- **Drawer/Flyout Menu**: Side sliding drawer interface

### ✅ **Layout Behavior**
- **Desktop**: Opens on hover, closes on mouse leave or click outside
- **Mobile**: Opens on tap, closes on tap outside or close button
- **Keyboard**: Full keyboard navigation support
- **Escape Key**: Closes all open menus

### ✅ **Content Structure**
- **Max 4 blocks per menu** (mix of menu/image blocks)
- **Menu blocks**: Expandable/collapsible sub-navigation
- **Image blocks**: Promotional content with hover effects
- **Product blocks**: Featured product showcase
- **Vertical stacking**: All blocks stack vertically inside drawer

### ✅ **Theme Editor Configuration**
- **Layout Style**: Choose between "Dropdown" or "Drawer/Flyout"
- **Background Color**: Customizable drawer background
- **Border Color**: Customizable drawer border
- **Image Settings**: Multiple promotional images with links
- **Product Settings**: Featured product with pricing

## Implementation Details

### File Structure
```
sections/
├── header.liquid (updated with drawer support)
snippets/
├── mega-menu.liquid (existing dropdown)
├── drawer-mega-menu.liquid (new drawer implementation)
assets/
├── theme.js (updated with drawer functionality)
├── theme.css (existing styles)
```

### Schema Configuration

#### Layout Style Setting
```json
{
  "type": "select",
  "id": "layout_style",
  "label": "Layout style",
  "options": [
    {
      "value": "dropdown",
      "label": "Dropdown Mega Menu"
    },
    {
      "value": "drawer",
      "label": "Flyout/Drawer Menu"
    }
  ],
  "default": "dropdown"
}
```

### Key Classes

#### CSS Classes
- `.has-drawer-menu`: Navigation item with drawer menu
- `.drawer-mega-menu`: Main drawer container
- `.drawer-overlay`: Background overlay
- `.drawer-header`: Drawer title and close button area
- `.drawer-content`: Scrollable content area
- `.drawer-blocks`: Container for all blocks
- `.menu-block`: Menu navigation block
- `.promo-block`: Promotional content block
- `.expandable-menu-item`: Parent menu with sub-navigation
- `.submenu-links`: Collapsible sub-menu

#### JavaScript Classes
- `MegaMenu`: Main class handling both dropdown and drawer
- `setupDrawerMenu()`: Drawer-specific functionality
- `setupExpandableMenus()`: Sub-menu expand/collapse
- `openDrawer()` / `closeDrawer()`: Drawer state management

## Usage Instructions

### 1. **Configure in Theme Editor**
1. Go to Theme Editor → Header section
2. Add a "Mega menu" block
3. Set "Menu item" to match your navigation link
4. Choose "Layout style" → "Flyout/Drawer Menu"
5. Configure content blocks (menu, images, products)

### 2. **Content Priority**
1. **Menu blocks** (sub-navigation) take priority
2. **Promotional blocks** fill remaining space up to 4 total

### 3. **Sub-Menu Setup**
- Parent menu items with sub-links become expandable
- Click the arrow to expand/collapse sub-menus
- Sub-menus work on both desktop and mobile

### 4. **Responsive Behavior**
- **Desktop (768px+)**: 500px wide drawer
- **Mobile**: Full-width drawer
- **Touch-friendly**: Large tap targets
- **Smooth animations**: CSS transitions

## Customization Options

### Colors & Styling
```liquid
<!-- Drawer background -->
background: {{ block.settings.mega_menu_background | default: '#ffffff' }};

<!-- Image text colors -->
color: {{ block.settings.image_text_color_1 | default: '#ffffff' }};

<!-- Product card styling -->
background-color: {{ block.settings.product_card_background | default: 'transparent' }};
color: {{ block.settings.product_card_text_color | default: 'inherit' }};
```

### Layout Modifications
- **Drawer width**: Modify `.drawer-mega-menu` width (default: 500px)
- **Animation speed**: Adjust transition duration (default: 0.3s)
- **Block spacing**: Change `.drawer-blocks` gap (default: 40px)

## Accessibility Features

### ✅ **ARIA Support**
- `aria-expanded`: Menu state indication
- `aria-haspopup`: Dropdown indication
- `aria-label`: Screen reader labels

### ✅ **Keyboard Navigation**
- **Tab**: Navigate through menu items
- **Enter/Space**: Open/close menus
- **Escape**: Close all menus
- **Arrow keys**: Navigate sub-menus

### ✅ **Focus Management**
- Focus trapping within open drawers
- Proper focus indicators
- Screen reader compatibility

## Browser Support
- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Mobile browsers**: iOS Safari, Android Chrome
- **CSS Grid**: Full support
- **CSS Transitions**: Smooth animations
- **Touch events**: Mobile optimization

## Performance Considerations
- **Lazy loading**: Images load as needed
- **CSS-only animations**: Smooth, hardware-accelerated
- **Minimal JavaScript**: Efficient event handling
- **Responsive images**: Optimized for different screen sizes

## Troubleshooting

### Common Issues
1. **Drawer not opening**: Check if `.has-drawer-menu` class is applied
2. **Hover conflicts**: Ensure only one layout style per menu item
3. **Mobile scrolling**: Body overflow is managed automatically
4. **Z-index issues**: Drawer uses z-index: 1000, overlay: 999

### Debug Steps
1. Check browser console for JavaScript errors
2. Verify Theme Editor settings are saved
3. Ensure navigation menu structure matches settings
4. Test on different screen sizes

## Migration from Dropdown
1. **Existing mega menus**: Continue working as dropdown
2. **Per-menu configuration**: Each menu can use different layout
3. **Schema compatibility**: All existing settings preserved
4. **No breaking changes**: Backward compatible implementation

This drawer mega menu provides a modern, mobile-first alternative to traditional dropdown menus while maintaining full Theme Editor integration and accessibility standards.