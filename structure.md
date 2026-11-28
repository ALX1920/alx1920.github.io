```
domain/
│
├── CNAME
├── CHANGELOG.md
├── README.md
├── structure.md
├── .nojekyll           (sirve los archivos sin Jekyll)
├── index.html
├── 404.html            (página de error con el mismo estilo)
├── robots.txt
├── sitemap.xml
├── favicon.ico
│
├── .well-known/
│   └── security.txt    (contacto de seguridad, RFC 9116)
│
├── favicon/
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   └── site.webmanifest
│
├── scripts/
│   └── script.js
│
└── styles/
    ├── main.css          (estilos globales; todo se carga con <link> desde index.html)
    └── components/
        ├── base.css
        ├── circle.css
        ├── buttons.css
        └── animations.css
```
