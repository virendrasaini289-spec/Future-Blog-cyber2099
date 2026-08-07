import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE_NAME = 'nova_admin_session';
const ALG = 'HS256';

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error('SESSION_SECRET is not set. Add a long random string in your env vars.');
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(username) {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: ALG })
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecretKey());
}

export async function verifySessionToken(token) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), { algorithms: [ALG] });
    return payload;
  } catch {
    return null;
  }
}

export function checkAdminCredentials(username, password) {
  const validUser = process.env.ADMIN_USERNAME;
  const validPass = process.env.ADMIN_PASSWORD;
  if (!validUser || !validPass) {
    throw new Error('ADMIN_USERNAME / ADMIN_PASSWORD are not set in env vars.');
  }
  return username === validUser && password === validPass;
}
