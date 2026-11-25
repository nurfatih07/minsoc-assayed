import type { Config } from 'tailwindcss'

const config: Config = {
        content: [
                "./index.html",
                "./src/**/*.{js,ts,jsx,tsx}",
        ],
        darkMode: "class",
        theme: {
                extend: {
                        "colors": {
                                "outline": "#8e9379",
                                "on-primary-container": "#556d00",
                                "tertiary": "#ffffff",
                                "on-secondary": "#313030",
                                "primary-fixed-dim": "#abd600",
                                "error": "#ffb4ab",
                                "secondary": "#c9c6c5",
                                "tertiary-fixed": "#d5e3fd",
                                "surface-container-low": "#191c1e",
                                "tertiary-container": "#d5e3fd",
                                "on-tertiary-fixed": "#0d1c2f",
                                "on-surface-variant": "#c4c9ac",
                                "outline-variant": "#444933",
                                "secondary-container": "#4a4949",
                                "on-background": "#e0e3e5",
                                "on-tertiary-container": "#57657b",
                                "on-error-container": "#ffdad6",
                                "inverse-surface": "#e0e3e5",
                                "on-secondary-container": "#bab8b7",
                                "on-surface": "#e0e3e5",
                                "tertiary-fixed-dim": "#b9c7e0",
                                "surface": "#101415",
                                "on-secondary-fixed": "#1c1b1b",
                                "secondary-fixed-dim": "#c9c6c5",
                                "surface-bright": "#363a3b",
                                "on-secondary-fixed-variant": "#474646",
                                "error-container": "#93000a",
                                "on-error": "#690005",
                                "on-tertiary-fixed-variant": "#3a485c",
                                "surface-dim": "#101415",
                                "surface-variant": "#323537",
                                "inverse-on-surface": "#2d3133",
                                "surface-container-high": "#272a2c",
                                "surface-container-lowest": "#0b0f10",
                                "primary": "#ffffff",
                                "secondary-fixed": "#e5e2e1",
                                "on-primary-fixed": "#161e00",
                                "on-primary": "#283500",
                                "primary-fixed": "#c3f400",
                                "inverse-primary": "#506600",
                                "surface-tint": "#abd600",
                                "on-tertiary": "#233144",
                                "primary-container": "#c3f400",
                                "surface-container": "#1d2022",
                                "background": "#101415",
                                "surface-container-highest": "#323537",
                                "on-primary-fixed-variant": "#3c4d00"
                        },
                        "borderRadius": {
                                "DEFAULT": "0.25rem",
                                "lg": "0.5rem",
                                "xl": "0.75rem",
                                "full": "9999px"
                        },
                        "spacing": {
                                "sm": "8px",
                                "xl": "48px",
                                "gutter": "20px",
                                "lg": "24px",
                                "container-max": "1280px",
                                "md": "16px",
                                "base": "4px",
                                "xs": "4px"
                        },
                        "fontFamily": {
                                "headline-lg": [
                                        "Anton", "sans-serif"
                                ],
                                "label-bold": [
                                        "Space Grotesk", "sans-serif"
                                ],
                                "body-md": [
                                        "Archivo Narrow", "sans-serif"
                                ],
                                "display-lg-mobile": [
                                        "Anton", "sans-serif"
                                ],
                                "display-lg": [
                                        "Anton", "sans-serif"
                                ],
                                "body-lg": [
                                        "Archivo Narrow", "sans-serif"
                                ],
                                "headline-md": [
                                        "Anton", "sans-serif"
                                ],
                                "label-sm": [
                                        "Space Grotesk", "sans-serif"
                                ],
                                "label-md": [
                                        "Space Grotesk", "sans-serif"
                                ],
                                "title-lg": [
                                        "Space Grotesk", "sans-serif"
                                ],
                                "headline-lg-mobile": [
                                        "Anton", "sans-serif"
                                ]
                        },
                        "fontSize": {
                                "headline-lg": [
                                        "32px",
                                        {
                                                "lineHeight": "1.2",
                                                "fontWeight": "400"
                                        }
                                ],
                                "label-bold": [
                                        "14px",
                                        {
                                                "lineHeight": "1.2",
                                                "letterSpacing": "0.05em",
                                                "fontWeight": "700"
                                        }
                                ],
                                "body-md": [
                                        "16px",
                                        {
                                                "lineHeight": "1.6",
                                                "fontWeight": "400"
                                        }
                                ],
                                "display-lg-mobile": [
                                        "48px",
                                        {
                                                "lineHeight": "1.1",
                                                "fontWeight": "400"
                                        }
                                ],
                                "display-lg": [
                                        "72px",
                                        {
                                                "lineHeight": "1.1",
                                                "letterSpacing": "0.02em",
                                                "fontWeight": "400"
                                        }
                                ],
                                "body-lg": [
                                        "18px",
                                        {
                                                "lineHeight": "1.6",
                                                "fontWeight": "400"
                                        }
                                ],
                                "headline-md": [
                                        "24px",
                                        {
                                                "lineHeight": "1.2",
                                                "fontWeight": "400"
                                        }
                                ],
                                "label-sm": [
                                        "12px",
                                        {
                                                "lineHeight": "1.2",
                                                "fontWeight": "500"
                                        }
                                ]
                        }
                },
        },
        plugins: [
                require('@tailwindcss/forms'),
                require('@tailwindcss/container-queries')
        ],
}
export default config
