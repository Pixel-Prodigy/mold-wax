# PWA Icons Setup

To complete the PWA setup, you need to add icon files to the `public` directory:

## Required Icons

1. **icon-192.png** - 192x192 pixels
2. **icon-512.png** - 512x512 pixels

## How to Create Icons

You can create these icons using any image editor or online tool:

1. **Design your icon** - Create a square icon with your app logo/brand
2. **Export at required sizes**:
   - 192x192 pixels (for icon-192.png)
   - 512x512 pixels (for icon-512.png)
3. **Save to public directory**:
   - `public/icon-192.png`
   - `public/icon-512.png`

## Quick Options

### Option 1: Use an Online Tool
- Visit https://www.pwabuilder.com/imageGenerator
- Upload your logo/icon
- Download the generated icons

### Option 2: Use ImageMagick (if installed)
```bash
# Convert an existing logo to required sizes
convert logo.png -resize 192x192 public/icon-192.png
convert logo.png -resize 512x512 public/icon-512.png
```

### Option 3: Use a Design Tool
- Figma, Photoshop, GIMP, etc.
- Create 192x192 and 512x512 pixel images
- Export as PNG

## Icon Guidelines

- Use a simple, recognizable design
- Ensure good contrast for visibility
- Test on both light and dark backgrounds
- Icons should be maskable (work with different shapes)

## Testing

After adding the icons:
1. Build your app: `npm run build`
2. Test PWA installation on mobile devices
3. Check that icons appear correctly in:
   - Home screen (when installed)
   - App switcher
   - Splash screen

The manifest.json file is already configured to use these icons.
