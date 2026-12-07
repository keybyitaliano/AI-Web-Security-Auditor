import React, { useState } from 'react';
import {
  Shield,
  Globe,
  Code2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  FileText,
  Lock,
  Check,
} from 'lucide-react';

const SEVERITY_STYLES = {
  Alta: {
    border: '#ef4444',
    badgeBg: '#1a0b0d',
    badgeText: '#f87171',
  },
  'Media-Alta': {
    border: '#f97316',
    badgeBg: '#1c1009',
    badgeText: '#fb923c',
  },
  Media: {
    border: '#eab308',
    badgeBg: '#1a1609',
    badgeText: '#facc15',
  },
  'Baja-Media': {
    border: '#38bdf8',
    badgeBg: '#091720',
    badgeText: '#7dd3fc',
  },
  Baja: {
    border: '#94a3b8',
    badgeBg: '#121820',
    badgeText: '#cbd5e1',
  },
};

function getSeverityStyle(severity) {
  return (
    SEVERITY_STYLES[severity] || {
      border: '#eab308',
      badgeBg: '#1a1609',
      badgeText: '#facc15',
    }
  );
}

export default function App() {
  const [mode, setMode] = useState('url'); // 'url' | 'code'
  const [url, setUrl] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showLegalModal, setShowLegalModal] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleScan = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    const endpoint =
      mode === 'url'
        ? 'http://localhost:5000/api/scan/url'
        : 'http://localhost:5000/api/scan/code';

    const payload = mode === 'url' ? { targetUrl: url } : { codeSnippet };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al escanear');
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const hasFindings = results && results.findingsCount > 0;
  const statusColor = hasFindings ? '#f59e0b' : '#22c55e';

  return (
    <div
      style={{
        backgroundColor: '#050505',
        color: '#f5f5f5',
        height: '100vh',
        maxHeight: '100vh',
        width: '100vw',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {showLegalModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.94)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '920px',
              maxHeight: '86vh',
              overflow: 'hidden',
              backgroundColor: '#0c0c0c',
              border: '1px solid #1b1b1b',
              borderRadius: '12px',
              padding: '28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <Shield size={26} color="#f5f5f5" />
              <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>
                Términos de Uso y Política de Privacidad
              </h2>
            </div>
            <p style={{ color: '#a3a3a3', fontSize: '14px', lineHeight: 1.5, marginTop: 0 }}>
              Revisa los términos de uso defensivo y la política de privacidad antes de usar la herramienta.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '18px',
                marginTop: '18px',
                marginBottom: '22px',
              }}
            >
              <div
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid #1b1b1b',
                  borderRadius: '10px',
                  padding: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <FileText size={18} color="#a3a3a3" />
                  <h3 style={{ margin: 0, fontSize: '16px' }}>Términos y Condiciones</h3>
                </div>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: '0 0 8px 0' }}>
                  <strong>1. Uso defensivo:</strong> Esta herramienta realiza análisis básicos de cabeceras y detección de patrones de secretos. No sustituye una auditoría de seguridad completa.
                </p>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: '0 0 8px 0' }}>
                  <strong>2. Autorización previa:</strong> Solo se permite auditar aplicaciones, dominios o códigos de tu propiedad o con permiso explícito.
                </p>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: 0 }}>
                  <strong>3. Responsabilidad:</strong> El creador no responde por el uso indebido ni por intrusiones derivadas de terceros.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid #1b1b1b',
                  borderRadius: '10px',
                  padding: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <Lock size={18} color="#22c55e" />
                  <h3 style={{ margin: 0, fontSize: '16px' }}>Política de Privacidad</h3>
                </div>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: '0 0 8px 0' }}>
                  <strong>1. Enmascaramiento:</strong> Todos los hallazgos de secretos se muestran reducidos para no exponer claves completas.
                </p>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: '0 0 8px 0' }}>
                  <strong>2. Protección de red:</strong> Se bloquean peticiones contra rangos de red privada e IPs locales para prevenir riesgos SSRF.
                </p>
                <p style={{ color: '#b3b3b3', fontSize: '13px', lineHeight: 1.5, margin: 0 }}>
                  <strong>3. Datos de prueba:</strong> No introduzcas claves ni credenciales reales activas en entornos de prueba.
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '14px',
                borderTop: '1px solid #191919',
                paddingTop: '16px',
              }}
            >
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#e5e5e5',
                }}
              >
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  style={{ accentColor: '#22c55e', width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <span>He leído y acepto los Términos y Condiciones y la Política de Privacidad.</span>
              </label>

              <button
                type="button"
                onClick={() => setShowLegalModal(false)}
                disabled={!acceptedTerms}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 22px',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderRadius: '8px',
                  border: '1px solid #222222',
                  backgroundColor: acceptedTerms ? '#161616' : '#0b0b0b',
                  color: acceptedTerms ? '#f5f5f5' : '#525252',
                  cursor: acceptedTerms ? 'pointer' : 'not-allowed',
                }}
              >
                <Check size={16} color={acceptedTerms ? '#22c55e' : '#525252'} />
                <span>Continuar a la Aplicación</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          maxWidth: '1440px',
          width: '94%',
          margin: '0 auto',
          padding: '28px 24px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <header
          style={{
            borderBottom: '1px solid #161616',
            paddingBottom: '16px',
            marginBottom: '22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            flexShrink: 0,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Shield size={30} color="#f5f5f5" />
              <h1
                style={{
                  fontSize: '30px',
                  fontWeight: '700',
                  margin: 0,
                  letterSpacing: '-0.5px',
                }}
              >
                AI Web Security Auditor
              </h1>
            </div>
            <p style={{ color: '#9ca3af', marginTop: '6px', fontSize: '14px', marginBottom: 0 }}>
              Análisis defensivo de cabeceras HTTP y filtrado de credenciales en tiempo real.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowLegalModal(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: '500',
              borderRadius: '8px',
              border: '1px solid #1e1e1e',
              backgroundColor: '#0d0d0d',
              color: '#b3b3b3',
              cursor: 'pointer',
            }}
          >
            <FileText size={15} color="#9ca3af" />
            <span>Aviso Legal y Privacidad</span>
          </button>
        </header>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '18px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => {
              setMode('url');
              setError('');
              setResults(null);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 22px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              borderRadius: '8px',
              border: mode === 'url' ? '1px solid #2b2b2b' : '1px solid #161616',
              backgroundColor: mode === 'url' ? '#171717' : '#0a0a0a',
              color: mode === 'url' ? '#ffffff' : '#8a8a8a',
            }}
          >
            <Globe size={17} color={mode === 'url' ? '#f5f5f5' : '#737373'} />
            <span>Escanear URL</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('code');
              setError('');
              setResults(null);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 22px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              borderRadius: '8px',
              border: mode === 'code' ? '1px solid #2b2b2b' : '1px solid #161616',
              backgroundColor: mode === 'code' ? '#171717' : '#0a0a0a',
              color: mode === 'code' ? '#ffffff' : '#8a8a8a',
            }}
          >
            <Code2 size={17} color={mode === 'code' ? '#f5f5f5' : '#737373'} />
            <span>Escanear Código</span>
          </button>
        </div>

        <form onSubmit={handleScan} style={{ marginBottom: '18px', flexShrink: 0 }}>
          {mode === 'url' ? (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input
                type="url"
                placeholder="https://ejemplo-de-prueba.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                style={{
                  flex: 1,
                  minWidth: '300px',
                  padding: '15px 18px',
                  fontSize: '15px',
                  borderRadius: '8px',
                  border: '1px solid #1e1e1e',
                  backgroundColor: '#0d0d0d',
                  color: '#f5f5f5',
                }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '15px 28px',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  borderRadius: '8px',
                  border: '1px solid #262626',
                  backgroundColor: '#151515',
                  color: '#f5f5f5',
                }}
              >
                <Search size={17} color="#f5f5f5" />
                <span>{loading ? 'Escaneando...' : 'Escanear URL'}</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <textarea
                rows={5}
                placeholder="Pega aquí un fragmento de código o configuración de prueba para auditar..."
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  borderRadius: '8px',
                  border: '1px solid #1e1e1e',
                  backgroundColor: '#0d0d0d',
                  color: '#f5f5f5',
                  resize: 'none',
                }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'flex-start',
                  padding: '13px 26px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  borderRadius: '8px',
                  border: '1px solid #262626',
                  backgroundColor: '#151515',
                  color: '#f5f5f5',
                }}
              >
                <Search size={17} color="#f5f5f5" />
                <span>{loading ? 'Analizando...' : 'Analizar Código'}</span>
              </button>
            </div>
          )}
        </form>

        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#18080a',
              border: '1px solid #4c1117',
              color: '#f87171',
              padding: '12px 16px',
              borderRadius: '8px',
              marginBottom: '14px',
              flexShrink: 0,
            }}
          >
            <XCircle size={18} color="#ef4444" />
            <span style={{ fontSize: '14px' }}>{error}</span>
          </div>
        )}

        {results && (
          <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
            <section
              style={{
                backgroundColor: '#0c0c0c',
                border: '1px solid #181818',
                padding: '24px',
                borderRadius: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '14px',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {hasFindings ? (
                    <AlertTriangle size={22} color="#f59e0b" />
                  ) : (
                    <CheckCircle2 size={22} color="#22c55e" />
                  )}
                  <h2 style={{ margin: 0, fontSize: '20px' }}>
                    Estado:{' '}
                    <span style={{ color: statusColor }}>
                      {results.score || (hasFindings ? 'Atención requerida' : 'Seguro')}
                    </span>
                  </h2>
                </div>
                <span
                  style={{
                    backgroundColor: hasFindings ? '#1e1506' : '#081b10',
                    color: hasFindings ? '#fbbf24' : '#4ade80',
                    border: `1px solid ${hasFindings ? '#452c08' : '#113c21'}`,
                    padding: '5px 14px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600',
                  }}
                >
                  Hallazgos: {results.findingsCount}
                </span>
              </div>

              <hr
                style={{
                  borderColor: '#171717',
                  borderStyle: 'solid',
                  borderWidth: '1px 0 0 0',
                  marginBottom: '16px',
                }}
              />

              {results.findings.length === 0 ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: '#4ade80',
                    fontSize: '15px',
                  }}
                >
                  <CheckCircle2 size={18} color="#22c55e" />
                  <span>No se detectaron vulnerabilidades de cabeceras ni claves expuestas.</span>
                </div>
              ) : (
                results.findings.map((f, i) => {
                  const sev = getSeverityStyle(f.severity);
                  return (
                    <div
                      key={i}
                      style={{
                        backgroundColor: '#111111',
                        border: '1px solid #1b1b1b',
                        borderLeft: `4px solid ${sev.border}`,
                        padding: '16px',
                        borderRadius: '8px',
                        marginBottom: '12px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <h3 style={{ margin: 0, fontSize: '17px', color: '#f5f5f5' }}>
                          {f.type}
                        </h3>
                        <span
                          style={{
                            fontSize: '11px',
                            backgroundColor: sev.badgeBg,
                            color: sev.badgeText,
                            padding: '4px 10px',
                            borderRadius: '4px',
                            fontWeight: '600',
                          }}
                        >
                          Severidad: {f.severity}
                        </span>
                      </div>

                      {f.maskedMatch && (
                        <p style={{ color: '#d4d4d4', margin: '6px 0', fontSize: '14px' }}>
                          <strong>Coincidencia (enmascarada):</strong>{' '}
                          <code
                            style={{
                              backgroundColor: '#050505',
                              padding: '3px 7px',
                              borderRadius: '4px',
                              color: '#4ade80',
                            }}
                          >
                            {f.maskedMatch}
                          </code>
                        </p>
                      )}

                      <p style={{ color: '#a3a3a3', margin: '6px 0', fontSize: '14px', lineHeight: 1.4 }}>
                        <strong style={{ color: '#e5e5e5' }}>Impacto:</strong> {f.impact}
                      </p>
                      <p style={{ color: '#d4d4d4', margin: '6px 0', fontSize: '14px', lineHeight: 1.4 }}>
                        <strong style={{ color: '#22c55e' }}>Solución recomendada:</strong> {f.remediation}
                      </p>
                    </div>
                  );
                })
              )}
            </section>
          </div>
        )}
      </div>

      <footer
        style={{
          borderTop: '1px solid #141414',
          padding: '16px 24px',
          textAlign: 'center',
          backgroundColor: '#040404',
          color: '#737373',
          fontSize: '13px',
          flexShrink: 0,
        }}
      >
        © {new Date().getFullYear()} AI Web Security Auditor — Todos los derechos reservados |{' '}
        <strong style={{ color: '#e5e5e5' }}>keybyitaliano</strong>
      </footer>
    </div>
  );
}