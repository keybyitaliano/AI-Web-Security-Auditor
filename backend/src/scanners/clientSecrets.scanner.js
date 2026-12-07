const { maskSecret } = require('../utils/redact');

const SECRET_PATTERNS = [
  {
    type: 'OpenAI API Key',
    regex: /sk-[a-zA-Z0-9]{32,48}/g,
    severity: 'Alta',
    impact: 'Un atacante puede utilizar tus cuotas pagadas de API o acceder a modelos privados.',
    remediation: 'Mueve las llamadas a modelos de IA al servidor backend y guarda la clave en variables de entorno.'
  },
  {
    type: 'AWS Access Key ID',
    regex: /AKIA[0-9A-Z]{16}/g,
    severity: 'Alta',
    impact: 'Permite autenticar peticiones en tu infraestructura de AWS si los permisos no están acotados.',
    remediation: 'Usa IAM roles de AWS o guarda las credenciales exclusivamente en el servidor backend.'
  },
  {
    type: 'Generic Secret Token',
    regex: /(api_key|secret_key|auth_token)\s*=\s*["'][A-Za-z0-9_\-]{16,}["']/gi,
    severity: 'Media-Alta',
    impact: 'Podría exponer servicios de terceros o endpoints privados.',
    remediation: 'Nunca incluyas tokens de autorización en código fuente del cliente o bundles públicos.'
  }
];

function scanContentForSecrets(content) {
  const findings = [];
  
  SECRET_PATTERNS.forEach(pattern => {
    let match;
    while ((match = pattern.regex.exec(content)) !== null) {
      findings.push({
        type: pattern.type,
        severity: pattern.severity,
        maskedMatch: maskSecret(match[0]),
        impact: pattern.impact,
        remediation: pattern.remediation
      });
    }
  });

  return findings;
}

module.exports = { scanContentForSecrets };
