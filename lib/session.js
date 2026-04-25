import { SignJWT, jwtVerify } from 'jose';

export const COOKIE_NAME = 'admin_session';
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'change-this-secret-in-production');

export async function createSessionToken(admin) {
  return new SignJWT({ userId: admin.id, email: admin.email, name: admin.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
}

export async function verifySessionToken(token) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}
