const { URL } = require('url');

function isValidPublicUrl(inputUrl) {
  try {
    const parsed = new URL(inputUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, reason: 'Solo se permiten protocolos HTTP y HTTPS' };
    }

    const hostname = parsed.hostname.toLowerCase();
    
    // Bloquear IPs privadas y localhost (SSRF protection)
    const privateIpPatterns = [
      /^localhost$/i,
      /^127\./,
      /^10\./,
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
      /^192\.168\./,
      /^169\.254\./,
      /^0\./
    ];

    for (const pattern of privateIpPatterns) {
      if (pattern.test(hostname)) {
        return { valid: false, reason: 'No se permite escanear direcciones de red privada o locales' };
      }
    }

    return { valid: true, parsedUrl: parsed.toString() };
  } catch (err) {
    return { valid: false, reason: 'Formato de URL inválido' };
  }
}

module.exports = { isValidPublicUrl };
