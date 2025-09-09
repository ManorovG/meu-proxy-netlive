// Ficheiro: server.js

const express = require('express');
const fetch = require('node-fetch'); // Precisará de instalar: npm install node-fetch@2
const cors = require('cors'); // Precisará de instalar: npm install cors

const app = express();
const port = process.env.PORT || 3000;

// Habilita o CORS para permitir que o seu site aceda a este proxy
app.use(cors());

// A rota principal do nosso proxy
app.get('/proxy', async (req, res) => {
  const m3uUrl = req.query.url;

  if (!m3uUrl) {
    return res.status(400).send('Erro: O parâmetro "url" é obrigatório.');
  }

  console.log(`A fazer proxy do pedido para: ${m3uUrl}`);

  try {
    const response = await fetch(m3uUrl, {
      headers: {
        // O disfarce de navegador que já tínhamos usado
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`O servidor de IPTV respondeu com o erro: ${response.status} ${response.statusText}`);
    }

    const m3uContent = await response.text();
    
    // Envia o conteúdo da lista de volta para o seu site
    res.header('Content-Type', 'application/vnd.apple.mpegurl');
    res.send(m3uContent);

  } catch (error) {
    console.error("Erro no proxy:", error);
    res.status(500).send(`Erro no servidor proxy: ${error.message}`);
  }
});

app.listen(port, () => {
  console.log(`Servidor proxy a correr na porta ${port}`);
});