
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 5000;

const API_KEY = 'a49735867b700ecc15c97b63';
const BASE_URL = 'https://v6.exchangerate-api.com/v6';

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
