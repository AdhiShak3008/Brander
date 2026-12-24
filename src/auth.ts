import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export interface BranderUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: 'founder' | 'evaluator';
  createdAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: 'founder' | 'evaluator';
}

interface ResetRecord {
  email: string;
  code: string;
  expiresAt: number;
}

interface UserStore {
  users: BranderUser[];
  resets: ResetRecord[];
}

const STORE_PATH = path.resolve(process.cwd(), '.brander-users.json');
const SECRET_PATH = path.resolve(process.cwd(), '.brander-auth-secret');
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const DEMO_EVALUATOR_EMAIL = 'evaluator@brander.ai';
export const DEMO_EVALUATOR_PASSWORD = 'BranderDemo2026!';
export const DEMO_EVALUATOR_NAME = 'Evaluator Guest';

function getAuthSecret(): string {
  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 16) {
    return process.env.AUTH_SECRET;
  }
  try {
    if (fs.existsSync(SECRET_PATH)) {
      const existing = fs.readFileSync(SECRET_PATH, 'utf8').trim();
      if (existing.length >= 16) return existing;
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SECRET_PATH, generated, 'utf8');
    return generated;
  } catch {
    return 'brander-ephemeral-fallback-secret-2026';
  }
}

function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { hash: derived, salt: actualSalt };
}

function verifyPasswordHash(password: string, expectedHash: string, salt: string): boolean {
  const { hash } = hashPassword(password, salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(expectedHash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function toPublicUser(u: BranderUser): PublicUser {
  return { id: u.id, name: u.name, email: u.email, role: u.role };
}

function loadStore(): UserStore {
  let store: UserStore = { users: [], resets: [] };
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
      if (Array.isArray(parsed?.users)) store.users = parsed.users;
      if (Array.isArray(parsed?.resets)) store.resets = parsed.resets;
    }
  } catch {
    store = { users: [], resets: [] };
  }

  // Ensure evaluator demo account always exists
  const hasEvaluator = store.users.some(
    u => u.email.toLowerCase() === DEMO_EVALUATOR_EMAIL
  );
  if (!hasEvaluator) {
    const { hash, salt } = hashPassword(DEMO_EVALUATOR_PASSWORD);
    store.users.push({
      id: 'usr_evaluator_demo',
      name: DEMO_EVALUATOR_NAME,
      email: DEMO_EVALUATOR_EMAIL,
      passwordHash: hash,
      salt,
      role: 'evaluator',
      createdAt: new Date().toISOString(),
    });
    saveStore(store);
  }
  return store;
}

function saveStore(store: UserStore): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function signToken(user: PublicUser): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      exp: Date.now() + TOKEN_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAuthToken(token: string | undefined | null): PublicUser | null {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed?.exp || Date.now() > parsed.exp) return null;
    return {
      id: String(parsed.sub),
      name: String(parsed.name || ''),
      email: String(parsed.email || ''),
      role: parsed.role === 'evaluator' ? 'evaluator' : 'founder',
    };
  } catch {
    return null;
  }
}

export function signupUser(name: string, email: string, password: string): { token: string; user: PublicUser } {
  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanName) throw new Error('Full name is required.');
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const store = loadStore();
  if (store.users.some(u => u.email.toLowerCase() === cleanEmail)) {
    throw new Error('An account with this email already exists. Please sign in.');
  }

  const { hash, salt } = hashPassword(password);
  const newUser: BranderUser = {
    id: `usr_${crypto.randomUUID().slice(0, 12)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: hash,
    salt,
    role: 'founder',
    createdAt: new Date().toISOString(),
  };
  store.users.push(newUser);
  saveStore(store);

  const pub = toPublicUser(newUser);
  return { token: signToken(pub), user: pub };
}

export function loginUser(email: string, password: string): { token: string; user: PublicUser } {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail || !password) {
    throw new Error('Email and password are required.');
  }
  const store = loadStore();
  const user = store.users.find(u => u.email.toLowerCase() === cleanEmail);
  if (!user || !verifyPasswordHash(password, user.passwordHash, user.salt)) {
    throw new Error('Invalid email or password.');
  }
  const pub = toPublicUser(user);
  return { token: signToken(pub), user: pub };
}

export function loginDemoEvaluator(): { token: string; user: PublicUser } {
  const store = loadStore();
  const evaluator = store.users.find(u => u.email.toLowerCase() === DEMO_EVALUATOR_EMAIL)!;
  const pub = toPublicUser(evaluator);
  return { token: signToken(pub), user: pub };
}

export function requestPasswordReset(email: string): { message: string; resetCode?: string } {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail) throw new Error('Please enter your account email.');
  const store = loadStore();
  const user = store.users.find(u => u.email.toLowerCase() === cleanEmail);
  if (!user) {
    return { message: 'If an account exists for that email, a reset code has been generated.' };
  }
  const code = String(crypto.randomInt(100000, 999999));
  store.resets = store.resets.filter(r => r.email !== cleanEmail && r.expiresAt > Date.now());
  store.resets.push({
    email: cleanEmail,
    code,
    expiresAt: Date.now() + 15 * 60 * 1000,
  });
  saveStore(store);
  return {
    message: 'Reset code generated (valid for 15 minutes).',
    resetCode: code,
  };
}

export function resetPassword(
  email: string,
  code: string,
  newPassword: string
): { token: string; user: PublicUser } {
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanCode = (code || '').trim();
  if (!cleanEmail || !cleanCode) throw new Error('Email and reset code are required.');
  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters.');
  }
  const store = loadStore();
  const match = store.resets.find(
    r => r.email === cleanEmail && r.code === cleanCode && r.expiresAt > Date.now()
  );
  if (!match) {
    throw new Error('Invalid or expired reset code.');
  }
  const user = store.users.find(u => u.email.toLowerCase() === cleanEmail);
  if (!user) throw new Error('Account not found.');

  const { hash, salt } = hashPassword(newPassword);
  user.passwordHash = hash;
  user.salt = salt;
  store.resets = store.resets.filter(r => r.email !== cleanEmail);
  saveStore(store);

  const pub = toPublicUser(user);
  return { token: signToken(pub), user: pub };
}
