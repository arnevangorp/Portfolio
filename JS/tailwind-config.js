/* Tailwind CDN settings, shared by every page (load right after the CDN script). */
tailwind.config = {
  future: { hoverOnlyWhenSupported: true },   // hover styles only on devices that can hover
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Pixelify Sans"', 'monospace'],
      },
    },
  },
};
