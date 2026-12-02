// Tailwind CSS v3 config for tagucampus.com.
// Rebuild assets/css/site.css after adding or changing Tailwind classes (see CLAUDE.md):
//   npx tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/tailwind.input.css -o assets/css/site.css --minify
// Fonts come from CSS variables in assets/css/styles.css; do not hard-code font names here.
module.exports = {
  "content": [
    "./*.html",
    "./assets/js/*.js"
  ],
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "inverse-on-surface": "#eff1f4",
        "on-background": "#191c1e",
        "on-tertiary-fixed-variant": "#5a00c6",
        "secondary-fixed": "#dbe1ff",
        "on-error": "#ffffff",
        "tertiary-container": "#25005a",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e6e8eb",
        "secondary-container": "#316bf3",
        "on-secondary": "#ffffff",
        "outline": "#76777d",
        "surface": "#f7f9fc",
        "surface-container-highest": "#e0e3e6",
        "on-tertiary": "#ffffff",
        "on-surface": "#191c1e",
        "on-tertiary-fixed": "#25005a",
        "surface-bright": "#f7f9fc",
        "error": "#ba1a1a",
        "secondary-fixed-dim": "#b4c5ff",
        "on-secondary-fixed": "#00174b",
        "primary-container": "#141b2b",
        "tertiary-fixed-dim": "#d2bbff",
        "on-primary": "#ffffff",
        "primary-fixed-dim": "#c0c6db",
        "surface-dim": "#d8dadd",
        "on-surface-variant": "#45464c",
        "primary-fixed": "#dce2f7",
        "on-primary-fixed-variant": "#404758",
        "on-primary-fixed": "#141b2b",
        "surface-container-low": "#f2f4f7",
        "on-primary-container": "#7d8497",
        "secondary": "#0051d5",
        "on-tertiary-container": "#9863ff",
        "tertiary-fixed": "#eaddff",
        "on-error-container": "#93000a",
        "inverse-surface": "#2d3133",
        "on-secondary-container": "#fefcff",
        "inverse-primary": "#c0c6db",
        "error-container": "#ffdad6",
        "tertiary": "#000000",
        "outline-variant": "#c6c6cd",
        "background": "#f7f9fc",
        "surface-variant": "#e0e3e6",
        "on-secondary-fixed-variant": "#003ea8",
        "surface-tint": "#575e70",
        "primary": "#000000",
        "surface-container": "#eceef1",
        "page": "var(--bg-page)",
        "card": "var(--bg-card)",
        "ink": "var(--text-primary)"
      },
      "borderRadius": {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      "spacing": {
        "margin": "3rem",
        "space-xs": "0.25rem",
        "gutter": "1.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-sm": "0.5rem",
        "space-xl": "2.5rem"
      },
      "fontFamily": {
        "body-md": [
          "var(--font-sans)"
        ],
        "headline-sm": [
          "var(--font-sans)"
        ],
        "display-lg": [
          "var(--font-sans)"
        ],
        "headline-lg-mobile": [
          "var(--font-sans)"
        ],
        "mono-lg": [
          "var(--font-mono)"
        ],
        "body-sm": [
          "var(--font-sans)"
        ],
        "body-lg": [
          "var(--font-sans)"
        ],
        "mono-md": [
          "var(--font-mono)"
        ],
        "display-lg-mobile": [
          "var(--font-sans)"
        ],
        "label-md": [
          "var(--font-sans)"
        ],
        "mono-sm": [
          "var(--font-mono)"
        ],
        "headline-lg": [
          "var(--font-sans)"
        ],
        "headline-md": [
          "var(--font-sans)"
        ],
        "sans": [
          "var(--font-sans)"
        ],
        "mono": [
          "var(--font-mono)"
        ]
      },
      "fontSize": {
        "body-md": [
          "15px",
          {
            "lineHeight": "24px",
            "letterSpacing": "0em",
            "fontWeight": "400"
          }
        ],
        "headline-sm": [
          "20px",
          {
            "lineHeight": "28px",
            "letterSpacing": "-0.02em",
            "fontWeight": "600"
          }
        ],
        "display-lg": [
          "56px",
          {
            "lineHeight": "62px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "headline-lg-mobile": [
          "28px",
          {
            "lineHeight": "34px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "mono-lg": [
          "28px",
          {
            "lineHeight": "34px",
            "letterSpacing": "-0.02em",
            "fontWeight": "600"
          }
        ],
        "body-sm": [
          "13px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0em",
            "fontWeight": "400"
          }
        ],
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "letterSpacing": "-0.01em",
            "fontWeight": "400"
          }
        ],
        "mono-md": [
          "15px",
          {
            "lineHeight": "22px",
            "letterSpacing": "0em",
            "fontWeight": "500"
          }
        ],
        "display-lg-mobile": [
          "36px",
          {
            "lineHeight": "42px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "label-md": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0em",
            "fontWeight": "600"
          }
        ],
        "mono-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.02em",
            "fontWeight": "500"
          }
        ],
        "headline-lg": [
          "40px",
          {
            "lineHeight": "46px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "headline-md": [
          "28px",
          {
            "lineHeight": "34px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ]
      }
    }
  }
};
