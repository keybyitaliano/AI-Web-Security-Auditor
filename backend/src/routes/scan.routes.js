const express = require('express');
const axios = require('axios');
const router = express.Router();
const { isValidPublicUrl } = require('../utils/urlGuard');
const { scanContentForSecrets } = require('../scanners/clientSecrets.scanner');
const { scanHeaders } = require('../scanners/headers.scanner');

router.post('/url', async (req, res) => {
  const { targetUrl } = req.body;

  const validation = isValidPublicUrl(targetUrl);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.reason });
  }

  try {
    const response = await axios.get(validation.parsedUrl, {
      timeout: 5000,
      maxContentLength: 5 * 1024 * 1024, // Limite 5MB
      headers: { 'User-Agent': 'AI-Web-Security-Auditor/1.0' }
    });

    const headerFindings = scanHeaders(response.headers);
    const contentFindings = scanContentForSecrets(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));

    const totalFindings = [...headerFindings, ...contentFindings];

    return res.json({
      targetUrl: validation.parsedUrl,
      timestamp: new Date().toISOString(),
      score: totalFindings.length === 0 ? 'Seguro' : totalFindings.length < 3 ? 'Riesgo Moderado' : 'Riesgo Alto',
      findingsCount: totalFindings.length,
      findings: totalFindings
    });
  } catch (err) {
    return res.status(500).json({ error: 'No se pudo completar el análisis de la URL', details: err.message });
  }
});

router.post('/code', (req, res) => {
  const { codeSnippet } = req.body;
  if (!codeSnippet) {
    return res.status(400).json({ error: 'Proporciona un fragmento de código para analizar.' });
  }

  const findings = scanContentForSecrets(codeSnippet);
  return res.json({
    timestamp: new Date().toISOString(),
    findingsCount: findings.length,
    findings: findings
  });
});

module.exports = router;
