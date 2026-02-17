## Packages
framer-motion | Essential for swipe animations and fluid page transitions
lucide-react | Icon system (already in base, but emphasizing usage)
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility for merging Tailwind classes safely

## Notes
World ID integration requires window.MiniKit or similar global object if not available via npm.
Swiping logic will use Framer Motion's drag gestures.
The app is mobile-first, so the layout will be optimized for touch and vertical screens.
