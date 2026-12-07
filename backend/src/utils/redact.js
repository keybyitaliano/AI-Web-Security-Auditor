function maskSecret(secretStr) {
  if (!secretStr || secretStr.length < 8) {
    return '[REDACTED]';
  }
  const prefix = secretStr.substring(0, 4);
  const suffix = secretStr.substring(secretStr.length - 4);
  return `${prefix}...${suffix}`;
}

module.exports = { maskSecret };
