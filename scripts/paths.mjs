const privateFile = /^(?:\.env(?:\..*)?|id_(?:rsa|ed25519|ecdsa|dsa)|credentials\.json|service[-_]account.*\.json|.*-firebase-adminsdk-.*\.json|.*\.(?:pem|p12|pfx|key|keystore|jks|(?:db|sqlite\d*)(?:-(?:wal|shm|journal))?))$/i;
const localDir = /^(?:\.aws|\.ssh|\.vercel|node_modules|\.venv)$/i;
const examples = new Set(['.env.example', '.env.sample']);

export function needsReview(path) {
  const parts = path.split('/');
  const file = parts.pop();
  if (parts.some(dir => localDir.test(dir))) return true;
  return !examples.has(file) && privateFile.test(file);
}
