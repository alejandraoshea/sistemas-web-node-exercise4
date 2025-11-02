const http = require("http");
const scraper = require("./scraper");
const port = 3000;

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  const data = scraper.scraperData.latestData;

  res.end(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Últimas Noticias - El Mundo</title>
        <link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet" />
        <style>
          body {
            font-family: 'Roboto', 'Segoe UI', Roboto, Arial, sans-serif;
            background: linear-gradient(135deg, #0f0a7097, #1d1375ff);
            color: #fff;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            min-height: 100vh;
          }

          h1 {
            text-align: center;
            width: 100%;
            background: rgba(27, 8, 109, 0.4);
            padding: 2rem;
            margin: 0;
            font-size: 2rem;
            color: #fff;
            letter-spacing: 1px;
          }

          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            max-width: 1200px;
            padding: 2rem;
            width: 100%;
          }

          .card {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.3s ease;
          }

          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
            background: rgba(255, 255, 255, 0.15);
          }

          .card h2 {
            margin: 0 0 0.5rem;
            font-size: 1.2rem;
            color: #fff;
          }

          .card p {
            margin: 0 0 0.5rem;
            font-size: 0.95rem;
            color: #ffd9f1ff;
          }

          .card a {
            color: #ffa0c3ff;
            text-decoration: none;
            font-weight: bold;
          }

          .card a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <h1>Últimas Noticias - El Mundo</h1>
        <div class="grid">
          ${
            data.length > 0
              ? data
                  .map((item) => {
                    const normalizedTitle = item.title.normalize("NFC");
                    const normalizedDescription = (item.description || "Sin descripción disponible.").normalize("NFC");

                    return `
                      <div class="card">
                        <h2>${escapeHtml(normalizedTitle)}</h2>
                        <p>${escapeHtml(normalizedDescription)}</p>
                        ${
                          item.link
                            ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer">Leer más</a>`
                            : ""
                        }
                      </div>
                    `;
                  })
                  .join("")
              : "<p style='padding:2rem;'>No hay datos aún. Espera unos segundos...</p>"
          }
        </div>
      </body>
    </html>
  `);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
