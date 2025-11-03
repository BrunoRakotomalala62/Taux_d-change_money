
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 5000;

const API_KEY = 'a49735867b700ecc15c97b63';
const BASE_URL = 'https://v6.exchangerate-api.com/v6';

app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Exchange Rate</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 800px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        h1 {
          color: #2c3e50;
          margin-bottom: 10px;
          text-align: center;
          font-size: 2.5em;
        }
        .subtitle {
          text-align: center;
          color: #7f8c8d;
          margin-bottom: 40px;
          font-size: 1.1em;
        }
        .endpoint {
          background: #f8f9fa;
          border-left: 4px solid #4A90E2;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 8px;
        }
        .endpoint-title {
          color: #2c3e50;
          font-weight: bold;
          margin-bottom: 10px;
          font-size: 1.2em;
        }
        .endpoint-url {
          background: #2c3e50;
          color: #00ff00;
          padding: 15px;
          border-radius: 5px;
          font-family: 'Courier New', monospace;
          margin: 10px 0;
          word-break: break-all;
        }
        .link {
          display: inline-block;
          background: #4A90E2;
          color: white;
          padding: 12px 25px;
          text-decoration: none;
          border-radius: 25px;
          margin-top: 10px;
          transition: all 0.3s ease;
          font-weight: bold;
        }
        .link:hover {
          background: #357ABD;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(74, 144, 226, 0.4);
        }
        .info {
          background: #e8f4f8;
          padding: 15px;
          border-radius: 8px;
          margin-top: 30px;
          border: 1px solid #4A90E2;
        }
        .info h3 {
          color: #2c3e50;
          margin-bottom: 10px;
        }
        .info ul {
          margin-left: 20px;
          color: #555;
        }
        .info li {
          margin: 5px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>💱 API Exchange Rate</h1>
        <p class="subtitle">Obtenez les taux de change en temps réel</p>
        
        <div class="endpoint">
          <div class="endpoint-title">📍 Endpoint Principal</div>
          <div class="endpoint-url">GET /echange?taux=EUR</div>
          <a href="/echange?taux=EUR" class="link" target="_blank">🔗 Voir la réponse JSON (EUR)</a>
        </div>

        <div class="info">
          <h3>📚 Utilisation de l'API</h3>
          <ul>
            <li><strong>Paramètre :</strong> <code>taux</code> - Code de la devise (EUR, USD, GBP, etc.)</li>
            <li><strong>Exemple :</strong> <code>/echange?taux=USD</code></li>
            <li><strong>Exemple :</strong> <code>/echange?taux=GBP</code></li>
            <li><strong>Par défaut :</strong> EUR si aucun paramètre n'est fourni</li>
          </ul>
        </div>

        <div class="info" style="margin-top: 20px;">
          <h3>🌍 Devises disponibles</h3>
          <ul>
            <li><a href="/echange?taux=EUR" class="link" style="margin: 5px;">EUR - Euro</a></li>
            <li><a href="/echange?taux=USD" class="link" style="margin: 5px;">USD - Dollar américain</a></li>
            <li><a href="/echange?taux=GBP" class="link" style="margin: 5px;">GBP - Livre sterling</a></li>
            <li><a href="/echange?taux=JPY" class="link" style="margin: 5px;">JPY - Yen japonais</a></li>
            <li><a href="/echange?taux=CAD" class="link" style="margin: 5px;">CAD - Dollar canadien</a></li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `;
  res.send(html);
});

app.get('/echange', async (req, res) => {
  try {
    const taux = req.query.taux || 'EUR';
    
    const response = await axios.get(`${BASE_URL}/${API_KEY}/latest/${taux}`);
    
    const formattedData = {
      result: response.data.result,
      time_last_update_unix: response.data.time_last_update_unix,
      time_last_update_utc: response.data.time_last_update_utc,
      time_next_update_unix: response.data.time_next_update_unix,
      time_next_update_utc: response.data.time_next_update_utc,
      base_code: response.data.base_code,
      conversion_rates: response.data.conversion_rates
    };
    
    res.json(formattedData);
  } catch (error) {
    res.status(500).json({ 
      error: 'Erreur lors de la récupération des taux de change',
      message: error.message 
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Exchange Rate démarrée sur le port ${PORT}`);
  console.log(`Exemple: http://localhost:${PORT}/echange?taux=EUR`);
});
