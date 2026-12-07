function scanHeaders(headers) {
  const findings = [];

  // Revisa CORS
  const corsOrigin = headers['access-control-allow-origin'];
  if (corsOrigin === '*') {
    findings.push({
      type: 'CORS Permisivo (*)',
      severity: 'Media',
      impact: 'Cualquier sitio web externo puede realizar peticiones de lectura a este dominio.',
      remediation: 'Define dominios específicos autorizados en Access-Control-Allow-Origin en lugar del comodín (*).'
    });
  }

  // Revisa Content-Security-Policy
  if (!headers['content-security-policy']) {
    findings.push({
      type: 'Falta Content-Security-Policy (CSP)',
      severity: 'Media',
      impact: 'Aumenta el riesgo de inyección de scripts maliciosos (XSS) ejecutados en el navegador.',
      remediation: 'Configura la cabecera Content-Security-Policy restringiendo el origen de scripts y recursos.'
    });
  }

  // Revisa HSTS
  if (!headers['strict-transport-security']) {
    findings.push({
      type: 'Falta HSTS (Strict-Transport-Security)',
      severity: 'Baja-Media',
      impact: 'La conexión puede ser vulnerable a ataques de downgrade de HTTPS a HTTP en redes inseguras.',
      remediation: 'Añade la cabecera Strict-Transport-Security con un max-age adecuado.'
    });
  }

  return findings;
}

module.exports = { scanHeaders };
