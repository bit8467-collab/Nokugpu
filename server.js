const GOOGLE_OAUTH_CLIENT_ID = '193073770762-kas38asibbjc07n22fiee3e89jib6kbi.apps.googleusercontent.com';
const CATALOG = [
  { id: "nkg-start", name: "NKG Start", region: "Singapore, Singapore", vram: "8 GB VRAM", cpu: "8 vCPU", tier: "Entry", priceCents: 2000, group: "entry", dailyRateBps: 30 },
  { id: "rtx-3060", name: "RTX 3060", region: "Ashburn, Stati Uniti", vram: "12 GB VRAM", cpu: "8 vCPU", tier: "Entry", priceCents: 8000, group: "entry", dailyRateBps: 30 },
  { id: "rtx-3070", name: "RTX 3070", region: "Tokyo, Giappone", vram: "8 GB VRAM", cpu: "12 vCPU", tier: "Entry", priceCents: 14000, group: "entry", dailyRateBps: 30 },
  { id: "rtx-3080", name: "RTX 3080", region: "Montréal, Canada", vram: "10 GB VRAM", cpu: "16 vCPU", tier: "Entry", priceCents: 20000, group: "entry", dailyRateBps: 30 },
  { id: "rtx-3090", name: "RTX 3090", region: "Londra, Regno Unito", vram: "24 GB VRAM", cpu: "16 vCPU", tier: "Pro", priceCents: 30000, group: "pro", dailyRateBps: 94 },
  { id: "rtx-4090", name: "Intel Gaudi 3", region: "Seoul, Corea del Sud", vram: "128 GB HBM2e", cpu: "24 vCPU", tier: "Pro", priceCents: 50000, group: "pro", dailyRateBps: 94 },
  { id: "rtx-a6000", name: "RTX A6000", region: "Francoforte, Germania", vram: "48 GB VRAM", cpu: "24 vCPU", tier: "Pro", priceCents: 75000, group: "pro", dailyRateBps: 94 },
  { id: "a100-40", name: "NVIDIA A100 40GB", region: "Francoforte, Germania", vram: "40 GB VRAM", cpu: "32 vCPU", tier: "Pro", priceCents: 100000, group: "pro", dailyRateBps: 94 },
  { id: "a100-80-flex", name: "NVIDIA A100 80GB Flex", region: "Francoforte, Germania", vram: "80 GB VRAM", cpu: "32 vCPU", tier: "Studio", priceCents: 150000, group: "enterprise", dailyRateBps: 120 },
  { id: "a100-80", name: "NVIDIA A100", region: "Francoforte, Germania", vram: "80 GB VRAM", cpu: "32 vCPU", tier: "Studio", priceCents: 250000, group: "enterprise", dailyRateBps: 120 },
  { id: "h100-80-nvlink", name: "NVIDIA H100 NVLink", region: "Amsterdam, Paesi Bassi", vram: "80 GB VRAM", cpu: "48 vCPU", tier: "Enterprise", priceCents: 500000, group: "enterprise", dailyRateBps: 120 },
  { id: "h100-80", name: "NVIDIA H100", region: "Amsterdam, Paesi Bassi", vram: "80 GB VRAM", cpu: "48 vCPU", tier: "Enterprise", priceCents: 1000000, group: "enterprise", dailyRateBps: 120 },
  { id: "amd-mi210", name: "AMD Instinct MI210", region: "Francoforte, Germania", vram: "64 GB HBM2e", cpu: "32 vCPU", tier: "Pro", priceCents: 45000, group: "pro", dailyRateBps: 94 },
  { id: "amd-mi250x", name: "AMD Instinct MI250X", region: "Singapore, Singapore", vram: "128 GB HBM2e", cpu: "48 vCPU", tier: "Pro", priceCents: 90000, group: "pro", dailyRateBps: 94 },
  { id: "amd-mi300x", name: "AMD Instinct MI300X", region: "Amsterdam, Paesi Bassi", vram: "192 GB HBM3", cpu: "64 vCPU", tier: "Enterprise", priceCents: 250000, group: "enterprise", dailyRateBps: 120 },
  { id: "intel-gaudi2", name: "Intel Gaudi 2", region: "Dubai, Emirati Arabi Uniti", vram: "96 GB HBM2", cpu: "48 vCPU", tier: "Enterprise", priceCents: 180000, group: "enterprise", dailyRateBps: 120 },
];
const SESSION_DAYS = 30;
const PBKDF2_ROUNDS = 100000;
export const schema = `CREATE TABLE IF NOT EXISTS nkg_auth_accounts (account_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, email TEXT NOT NULL UNIQUE, display_name TEXT NOT NULL, password_salt TEXT NOT NULL, password_hash TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_public_account_ids (user_id TEXT PRIMARY KEY, account_id TEXT NOT NULL UNIQUE, public_id TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);\nCREATE UNIQUE INDEX IF NOT EXISTS nkg_auth_accounts_owner_unique ON nkg_auth_accounts (user_id);\nCREATE TABLE IF NOT EXISTS nkg_account_settings (account_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, withdrawal_address TEXT NOT NULL DEFAULT '', withdrawal_network TEXT NOT NULL DEFAULT 'BNB', profile_image TEXT NOT NULL DEFAULT '', language TEXT NOT NULL DEFAULT 'en', updated_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_account_settings_user ON nkg_account_settings (user_id);\nCREATE TABLE IF NOT EXISTS nkg_account_locations (account_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, city TEXT NOT NULL DEFAULT '', region TEXT NOT NULL DEFAULT '', country TEXT NOT NULL DEFAULT '', country_code TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_account_locations_user ON nkg_account_locations (user_id);\nCREATE TABLE IF NOT EXISTS nkg_admin_automations (setting_id TEXT PRIMARY KEY, auto_server_activation INTEGER NOT NULL DEFAULT 0, auto_chain_verification INTEGER NOT NULL DEFAULT 0, updated_by TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL);\nINSERT OR IGNORE INTO nkg_admin_automations (setting_id, auto_server_activation, auto_chain_verification, updated_by, updated_at) VALUES ('global', 0, 0, '', CURRENT_TIMESTAMP);\nCREATE TABLE IF NOT EXISTS nkg_chain_verification_checks (transaction_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, last_checked_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_chain_verification_user ON nkg_chain_verification_checks (user_id, last_checked_at);\nCREATE TABLE IF NOT EXISTS nkg_auth_sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, created_at TEXT NOT NULL, expires_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_auth_sessions_account ON nkg_auth_sessions (account_id, expires_at);\nCREATE TABLE IF NOT EXISTS nkg_webauthn_credentials (credential_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, public_key TEXT NOT NULL, sign_count INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_webauthn_credentials_account ON nkg_webauthn_credentials (account_id);\nCREATE TABLE IF NOT EXISTS nkg_webauthn_challenges (challenge TEXT PRIMARY KEY, account_id TEXT, purpose TEXT NOT NULL, expires_at TEXT NOT NULL, consumed INTEGER NOT NULL DEFAULT 0);\nCREATE INDEX IF NOT EXISTS nkg_webauthn_challenges_expiry ON nkg_webauthn_challenges (expires_at);\nCREATE TABLE IF NOT EXISTS nkg_support_messages (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, sender_role TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL, read_by_user INTEGER NOT NULL DEFAULT 0, read_by_admin INTEGER NOT NULL DEFAULT 0);\nCREATE INDEX IF NOT EXISTS nkg_support_messages_thread ON nkg_support_messages (account_id, created_at, id);\nCREATE INDEX IF NOT EXISTS nkg_support_messages_unread ON nkg_support_messages (account_id, sender_role, read_by_admin, created_at);\nCREATE INDEX IF NOT EXISTS nkg_support_messages_admin_unread ON nkg_support_messages (sender_role, read_by_admin, created_at);\nCREATE TABLE IF NOT EXISTS nkg_admin_users (user_id TEXT PRIMARY KEY, account_id TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_invite_codes (user_id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_referrals (invitee_user_id TEXT PRIMARY KEY, inviter_user_id TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_referrals_inviter ON nkg_referrals (inviter_user_id, created_at);\nCREATE TABLE IF NOT EXISTS nkg_account_servers (user_id TEXT NOT NULL, account_id TEXT NOT NULL, server_id TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (user_id, account_id, server_id));\nCREATE INDEX IF NOT EXISTS nkg_account_servers_account ON nkg_account_servers (account_id, server_id);\nCREATE TABLE IF NOT EXISTS nkg_wallets (user_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, balance_cents INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_wallet_transactions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, kind TEXT NOT NULL, amount_cents INTEGER NOT NULL, network TEXT, reference TEXT, destination TEXT, status TEXT NOT NULL, sandbox INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_wallet_tx_owner ON nkg_wallet_transactions (user_id, created_at);\nCREATE UNIQUE INDEX IF NOT EXISTS nkg_wallet_chain_ref ON nkg_wallet_transactions (network, reference) WHERE reference IS NOT NULL;\nCREATE UNIQUE INDEX IF NOT EXISTS nkg_wallet_testcredit_once ON nkg_wallet_transactions (user_id, account_id, kind) WHERE kind = 'test_credit';\nCREATE TABLE IF NOT EXISTS nkg_managed_orders (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, server_id TEXT NOT NULL, price_cents INTEGER NOT NULL, status TEXT NOT NULL, sandbox INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS nkg_managed_orders_owner ON nkg_managed_orders (user_id, created_at);\nDROP INDEX IF EXISTS nkg_managed_orders_one_open;\nCREATE INDEX IF NOT EXISTS nkg_managed_orders_owner_server ON nkg_managed_orders (user_id, account_id, server_id, created_at);\nCREATE INDEX IF NOT EXISTS nkg_managed_orders_status ON nkg_managed_orders (status);\nCREATE TABLE IF NOT EXISTS nkg_test_yield_state (user_id TEXT NOT NULL, account_id TEXT NOT NULL, server_id TEXT NOT NULL, principal_cents INTEGER NOT NULL, daily_rate_bps INTEGER NOT NULL, last_accrual_at TEXT NOT NULL, PRIMARY KEY (user_id, account_id, server_id));\nCREATE INDEX IF NOT EXISTS nkg_yield_account ON nkg_test_yield_state (user_id, account_id);
CREATE INDEX IF NOT EXISTS nkg_wallet_tx_admin_queue ON nkg_wallet_transactions (kind, created_at);
CREATE INDEX IF NOT EXISTS nkg_wallet_tx_status ON nkg_wallet_transactions (status, kind);
CREATE TABLE IF NOT EXISTS nkg_admin_reviews (transaction_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, action TEXT NOT NULL, created_at TEXT NOT NULL, applied INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS nkg_admin_reviews_actor ON nkg_admin_reviews (user_id, created_at);
CREATE TABLE IF NOT EXISTS nkg_platform_wallets (user_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, energy_cents INTEGER NOT NULL DEFAULT 0, earnings_cents INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_server_wallets (order_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, balance_cents INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_rental_terms (order_id TEXT PRIMARY KEY, mode TEXT NOT NULL, monthly_cents INTEGER NOT NULL DEFAULT 0, next_due_at TEXT);\nCREATE TABLE IF NOT EXISTS nkg_server_wallet_transactions (id TEXT PRIMARY KEY, order_id TEXT NOT NULL, user_id TEXT NOT NULL, kind TEXT NOT NULL, amount_cents INTEGER NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_server_accruals (order_id TEXT PRIMARY KEY, principal_cents INTEGER NOT NULL, daily_rate_bps INTEGER NOT NULL, cost_remainder INTEGER NOT NULL DEFAULT 0, yield_remainder INTEGER NOT NULL DEFAULT 0);\nCREATE TABLE IF NOT EXISTS nkg_daily_yield_rates (tier TEXT PRIMARY KEY, daily_rate_bps INTEGER NOT NULL, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_yield_split_config (config_id TEXT PRIMARY KEY, earnings_bps INTEGER NOT NULL DEFAULT 7000, energy_bps INTEGER NOT NULL DEFAULT 3000, updated_at TEXT NOT NULL);
INSERT OR IGNORE INTO nkg_daily_yield_rates (tier, daily_rate_bps, updated_at) VALUES ('entry', 30, CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO nkg_daily_yield_rates (tier, daily_rate_bps, updated_at) VALUES ('pro', 94, CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO nkg_daily_yield_rates (tier, daily_rate_bps, updated_at) VALUES ('enterprise', 120, CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS nkg_server_wallet_tx_order ON nkg_server_wallet_transactions (order_id, created_at);\nCREATE TABLE IF NOT EXISTS nkg_server_runtime (order_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, server_id TEXT NOT NULL, state TEXT NOT NULL, last_billed_at TEXT NOT NULL, total_seconds INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS nkg_server_runtime_owner ON nkg_server_runtime (user_id, account_id, state);
CREATE TABLE IF NOT EXISTS nkg_server_monthly_rates (server_id TEXT PRIMARY KEY, monthly_cents INTEGER NOT NULL, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS nkg_server_rental_rates (server_id TEXT PRIMARY KEY, monthly_cents INTEGER NOT NULL, updated_at TEXT NOT NULL);\nINSERT OR IGNORE INTO nkg_server_rental_rates (server_id, monthly_cents, updated_at) SELECT server_id, monthly_cents, updated_at FROM nkg_server_monthly_rates;\nCREATE TABLE IF NOT EXISTS nkg_operating_rates (server_id TEXT PRIMARY KEY, hourly_cents INTEGER NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_operating_rate_precision (server_id TEXT PRIMARY KEY, hourly_units TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_server_order_rates (order_id TEXT PRIMARY KEY, hourly_cents INTEGER NOT NULL, hourly_units TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_server_cost_precision (order_id TEXT PRIMARY KEY, cost_remainder_units INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS nkg_mode_daily_yield_rates (mode TEXT NOT NULL, tier TEXT NOT NULL, daily_rate_bps INTEGER NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (mode, tier));
CREATE TABLE IF NOT EXISTS nkg_mode_yield_split_config (mode TEXT NOT NULL, tier TEXT NOT NULL, earnings_bps INTEGER NOT NULL, energy_bps INTEGER NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (mode, tier));
CREATE TABLE IF NOT EXISTS nkg_mode_operating_rates (mode TEXT NOT NULL, server_id TEXT NOT NULL, hourly_cents INTEGER NOT NULL DEFAULT 0, hourly_units TEXT, monthly_cents INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL, PRIMARY KEY (mode, server_id));
CREATE TABLE IF NOT EXISTS nkg_mode_catalog_prices (mode TEXT NOT NULL, server_id TEXT NOT NULL, price_cents INTEGER NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (mode, server_id));
CREATE TABLE IF NOT EXISTS nkg_rental_settlements (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, order_id TEXT NOT NULL, gross_cents INTEGER NOT NULL, platform_fee_cents INTEGER NOT NULL, owner_earnings_cents INTEGER NOT NULL, hours REAL NOT NULL, provider_reference TEXT, created_at TEXT NOT NULL, admin_id TEXT NOT NULL, applied INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS nkg_rentals_owner ON nkg_rental_settlements (user_id, account_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS nkg_rentals_provider_ref ON nkg_rental_settlements (order_id, provider_reference) WHERE provider_reference IS NOT NULL;
CREATE TABLE IF NOT EXISTS nkg_withdrawal_reservations (transaction_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, amount_cents INTEGER NOT NULL, refunded INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS nkg_withdrawal_reservation_user ON nkg_withdrawal_reservations (user_id);
CREATE TABLE IF NOT EXISTS nkg_wallet_deposit_addresses (network TEXT PRIMARY KEY, address TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_token_wallets (user_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, balance_tokens INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS nkg_token_transactions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, kind TEXT NOT NULL, amount_tokens INTEGER NOT NULL, reference TEXT, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS nkg_token_transactions_owner ON nkg_token_transactions (user_id, created_at);
CREATE TABLE IF NOT EXISTS nkg_daily_checkins (user_id TEXT NOT NULL, account_id TEXT NOT NULL, checkin_date TEXT NOT NULL, tokens INTEGER NOT NULL DEFAULT 1, rewarded INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, PRIMARY KEY (user_id, checkin_date));
CREATE TABLE IF NOT EXISTS nkg_referral_rewards (deposit_id TEXT NOT NULL, user_id TEXT NOT NULL, account_id TEXT NOT NULL, invitee_user_id TEXT NOT NULL, tier INTEGER NOT NULL, token_amount INTEGER NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (deposit_id, user_id));
CREATE INDEX IF NOT EXISTS nkg_referral_rewards_owner ON nkg_referral_rewards (user_id, tier);
CREATE TABLE IF NOT EXISTS nkg_kyc_requests (account_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL, reviewed_at TEXT, reviewed_by TEXT);
CREATE INDEX IF NOT EXISTS nkg_kyc_requests_status_created ON nkg_kyc_requests (status, created_at);
CREATE INDEX IF NOT EXISTS nkg_kyc_requests_user ON nkg_kyc_requests (user_id, account_id);
CREATE TABLE IF NOT EXISTS nkg_kyc_details (account_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, first_name TEXT NOT NULL, last_name TEXT NOT NULL, birth_date TEXT NOT NULL, nationality TEXT NOT NULL, document_type TEXT NOT NULL, document_number TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS nkg_kyc_details_user ON nkg_kyc_details (user_id, account_id);
CREATE TABLE IF NOT EXISTS nkg_kyc_documents (account_id TEXT NOT NULL, user_id TEXT NOT NULL, document_kind TEXT NOT NULL, chunk_index INTEGER NOT NULL, content BLOB NOT NULL, PRIMARY KEY (account_id, document_kind, chunk_index));
CREATE INDEX IF NOT EXISTS nkg_kyc_documents_user ON nkg_kyc_documents (user_id, account_id);
CREATE TABLE IF NOT EXISTS nkg_password_reset_requests (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, account_id TEXT NOT NULL, email TEXT NOT NULL, display_name TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL, otp_salt TEXT, otp_hash TEXT, otp_expires_at TEXT, otp_attempts INTEGER NOT NULL DEFAULT 0, completed_at TEXT, completion_key TEXT);
CREATE INDEX IF NOT EXISTS nkg_password_reset_requests_user ON nkg_password_reset_requests (user_id, created_at);
CREATE INDEX IF NOT EXISTS nkg_password_reset_requests_status ON nkg_password_reset_requests (status, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS nkg_password_reset_one_active ON nkg_password_reset_requests (user_id) WHERE status IN ('pending','otp_generated');`;

function hex(bytes) { return Array.from(bytes).map(value => value.toString(16).padStart(2, "0")).join(""); }
function unhex(value) { return new Uint8Array((value.match(/.{2}/g) || []).map(pair => parseInt(pair, 16))); }
function randomHex(size) { return hex(crypto.getRandomValues(new Uint8Array(size))); }
function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
async function digest(text) { return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))); }
async function passwordDigest(password, saltHex) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: unhex(saltHex), iterations: PBKDF2_ROUNDS, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(bits));
}
function sameHash(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let result = 0;
  for (let i = 0; i < left.length; i++) result |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return result === 0;
}
function adminEnvironment(env) {
  const nodeEnv = typeof process !== "undefined" && process.env ? process.env : {};
  const username = String(env?.ADMIN_USERNAME || nodeEnv.ADMIN_USERNAME || env?.ADMIN_EMAIL || nodeEnv.ADMIN_EMAIL || "").trim();
  const password = String(env?.ADMIN_PASSWORD || nodeEnv.ADMIN_PASSWORD || "");
  const secret = String(env?.ADMIN_SESSION_SECRET || nodeEnv.ADMIN_SESSION_SECRET || password);
  return { username, password, secret };
}
function base64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function decodeBase64Url(value) {
  const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4));
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}
function webAuthnCborLength(bytes, additional, offset) {
  if (additional < 24) return { value: additional, offset };
  const size = additional === 24 ? 1 : additional === 25 ? 2 : additional === 26 ? 4 : additional === 27 ? 8 : 0;
  if (!size || offset + size > bytes.length) throw new Error("CBOR non valido.");
  let value = 0;
  for (let i = 0; i < size; i++) value = value * 256 + bytes[offset + i];
  if (!Number.isSafeInteger(value)) throw new Error("CBOR troppo grande.");
  return { value, offset: offset + size };
}
function webAuthnDecodeCbor(bytes, offset = 0, depth = 0) {
  if (depth > 12 || offset >= bytes.length) throw new Error("CBOR non valido.");
  const initial = bytes[offset++], major = initial >> 5, additional = initial & 31;
  const decodedLength = webAuthnCborLength(bytes, additional, offset), length = decodedLength.value;
  offset = decodedLength.offset;
  if (major === 0) return { value: length, offset };
  if (major === 1) return { value: -1 - length, offset };
  if (major === 2 || major === 3) {
    const end = offset + length;
    if (end > bytes.length) throw new Error("CBOR troncato.");
    const value = major === 2 ? bytes.slice(offset, end) : new TextDecoder("utf-8", { fatal: true }).decode(bytes.slice(offset, end));
    return { value, offset: end };
  }
  if (major === 4) {
    if (length > 4096) throw new Error("CBOR troppo grande.");
    const value = [];
    for (let i = 0; i < length; i++) { const item = webAuthnDecodeCbor(bytes, offset, depth + 1); value.push(item.value); offset = item.offset; }
    return { value, offset };
  }
  if (major === 5) {
    if (length > 4096) throw new Error("CBOR troppo grande.");
    const value = new Map();
    for (let i = 0; i < length; i++) { const key = webAuthnDecodeCbor(bytes, offset, depth + 1); const item = webAuthnDecodeCbor(bytes, key.offset, depth + 1); value.set(key.value, item.value); offset = item.offset; }
    return { value, offset };
  }
  if (major === 7 && additional === 20) return { value: false, offset };
  if (major === 7 && additional === 21) return { value: true, offset };
  if (major === 7 && additional === 22) return { value: null, offset };
  throw new Error("Formato WebAuthn non supportato.");
}
function webAuthnEqualBytes(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  let different = 0;
  for (let i = 0; i < left.length; i++) different |= left[i] ^ right[i];
  return different === 0;
}
function webAuthnJoinBytes(left, right) {
  const joined = new Uint8Array(left.length + right.length);
  joined.set(left); joined.set(right, left.length);
  return joined;
}
function webAuthnSite(request) {
  const url = new URL(request.url);
  if (url.protocol !== "https:" && url.hostname !== "localhost") throw new Error("L'accesso biometrico richiede HTTPS.");
  return { origin: url.origin, rpId: url.hostname };
}
async function webAuthnStartChallenge(env, accountId, purpose) {
  const now = new Date().toISOString();
  await env.DB.prepare("DELETE FROM nkg_webauthn_challenges WHERE expires_at <= ?").bind(now).run();
  const challenge = base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const expires = new Date(Date.now() + 5 * 60 * 1000).toISOString();
  await env.DB.prepare("INSERT INTO nkg_webauthn_challenges (challenge, account_id, purpose, expires_at) VALUES (?, ?, ?, ?)").bind(challenge, accountId, purpose, expires).run();
  return challenge;
}
async function webAuthnConsumeChallenge(env, challenge, purpose, accountId) {
  const result = await env.DB.prepare("UPDATE nkg_webauthn_challenges SET consumed = 1 WHERE challenge = ? AND purpose = ? AND account_id IS ? AND expires_at > ? AND consumed = 0")
    .bind(challenge, purpose, accountId, new Date().toISOString()).run();
  return Number(result?.meta?.changes || 0) === 1;
}
async function webAuthnClientData(encoded, expectedType, expectedOrigin) {
  if (typeof encoded !== "string" || encoded.length > 12000) throw new Error("Dati WebAuthn non validi.");
  const bytes = decodeBase64Url(encoded);
  const data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  if (data.type !== expectedType || data.origin !== expectedOrigin || data.crossOrigin === true || typeof data.challenge !== "string" || decodeBase64Url(data.challenge).length !== 32) throw new Error("Origine o challenge WebAuthn non validi.");
  return { challenge: data.challenge, hash: new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)) };
}
async function webAuthnAuthenticatorData(encoded, rpId) {
  const data = typeof encoded === "string" ? decodeBase64Url(encoded) : encoded;
  if (!(data instanceof Uint8Array) || data.length < 37) throw new Error("Dati autenticatore incompleti.");
  const expected = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(rpId)));
  if (!webAuthnEqualBytes(data.slice(0, 32), expected)) throw new Error("Dominio WebAuthn non valido.");
  const flags = data[32];
  if (!(flags & 1) || !(flags & 4)) throw new Error("Verifica utente non completata.");
  return { data, flags, signCount: new DataView(data.buffer, data.byteOffset + 33, 4).getUint32(0) };
}
function webAuthnDerToRaw(signature) {
  if (signature.length === 64) return signature;
  let offset = 0;
  const readLength = () => {
    if (offset >= signature.length) throw new Error("Firma WebAuthn non valida.");
    let length = signature[offset++];
    if (length & 128) { const count = length & 127; if (!count || count > 2 || offset + count > signature.length) throw new Error("Firma WebAuthn non valida."); length = 0; for (let i = 0; i < count; i++) length = length * 256 + signature[offset++]; }
    return length;
  };
  if (signature[offset++] !== 0x30) throw new Error("Firma WebAuthn non valida.");
  const sequenceLength = readLength();
  if (offset + sequenceLength !== signature.length) throw new Error("Firma WebAuthn non valida.");
  const readInteger = () => {
    if (signature[offset++] !== 0x02) throw new Error("Firma WebAuthn non valida.");
    const length = readLength();
    if (!length || offset + length > signature.length) throw new Error("Firma WebAuthn non valida.");
    let value = signature.slice(offset, offset + length); offset += length;
    while (value.length > 32 && value[0] === 0) value = value.slice(1);
    if (value.length > 32) throw new Error("Firma WebAuthn non valida.");
    const padded = new Uint8Array(32); padded.set(value, 32 - value.length); return padded;
  };
  const r = readInteger(), s = readInteger();
  if (offset !== signature.length) throw new Error("Firma WebAuthn non valida.");
  return webAuthnJoinBytes(r, s);
}
function webAuthnCoseJwk(authenticatorData, rawCredentialId) {
  const data = authenticatorData;
  if (!(data[32] & 0x40) || data.length < 55) throw new Error("Registrazione WebAuthn incompleta.");
  const idLength = (data[53] << 8) | data[54], idStart = 55, keyStart = idStart + idLength;
  if (!idLength || idLength > 1024 || keyStart >= data.length || !webAuthnEqualBytes(data.slice(idStart, keyStart), rawCredentialId)) throw new Error("ID credenziale WebAuthn non valido.");
  const decoded = webAuthnDecodeCbor(data, keyStart).value;
  if (!(decoded instanceof Map) || decoded.get(1) !== 2 || decoded.get(3) !== -7 || decoded.get(-1) !== 1) throw new Error("Chiave biometrica non supportata.");
  const x = decoded.get(-2), y = decoded.get(-3);
  if (!(x instanceof Uint8Array) || !(y instanceof Uint8Array) || x.length !== 32 || y.length !== 32) throw new Error("Chiave biometrica non valida.");
  return { kty: "EC", crv: "P-256", x: base64Url(x), y: base64Url(y), ext: true };
}
async function signAdminToken(username, secret) {
  const payload = base64Url(new TextEncoder().encode(JSON.stringify({ sub: username.toLowerCase(), exp: Date.now() + 8 * 60 * 60 * 1000 })));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
  return payload + "." + base64Url(signature);
}
async function verifyAdminToken(request, env) {
  const token = request.headers.get("x-nkg-admin-session");
  const config = adminEnvironment(env);
  if (!token || token.length > 2048 || !config.username || !config.password || !config.secret) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  try {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(config.secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("HMAC", key, decodeBase64Url(parts[1]), new TextEncoder().encode(parts[0]));
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[0])));
    if (payload.sub !== config.username.toLowerCase() || !Number.isFinite(payload.exp) || payload.exp <= Date.now()) return null;
    return { account_id: "render-admin", user_id: "render-admin", email: config.username, display_name: "Render Admin", created_at: "" };
  } catch { return null; }
}
function randomPublicAccountId() { const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', bytes = crypto.getRandomValues(new Uint8Array(8)); return Array.from(bytes, byte => alphabet[byte % alphabet.length]).join(''); }
async function ensurePublicAccountId(env, account) {
  const find = () => env.DB.prepare("SELECT public_id FROM nkg_public_account_ids WHERE user_id = ? AND account_id = ?").bind(account.user_id, account.account_id).first();
  let row = await find();
  if (row?.public_id) return row.public_id;
  const now = new Date().toISOString();
  await env.DB.prepare("INSERT OR IGNORE INTO nkg_public_account_ids (user_id, account_id, public_id, created_at) VALUES (?, ?, ?, ?)").bind(account.user_id, account.account_id, randomPublicAccountId(), now).run();
  row = await find();
  if (!row?.public_id) {
    await env.DB.prepare("INSERT OR IGNORE INTO nkg_public_account_ids (user_id, account_id, public_id, created_at) VALUES (?, ?, ?, ?)").bind(account.user_id, account.account_id, randomPublicAccountId(), now).run();
    row = await find();
  }
  if (!row?.public_id) throw new Error("Impossibile assegnare l’ID account.");
  return row.public_id;
}
async function accountView(env, account) { return { id: account.account_id, publicId: await ensurePublicAccountId(env, account), email: account.email, displayName: account.display_name, createdAt: account.created_at }; }
function makeInviteCode() { return "NKG-" + crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase(); }
const RATE_UNIT_SCALE = 10000000000n;
const RATE_UNITS_PER_CENT = 100000000n;
const RATE_COST_DENOMINATOR = 360000000000n;
function parseHourlyRateUnits(value) {
  const text = String(value ?? "").trim();
  if (!/^\d+(?:\.\d{1,10})?$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(".");
  let units;
  try { units = BigInt(whole) * RATE_UNIT_SCALE + BigInt((fraction + "0000000000").slice(0, 10)); } catch { return null; }
  if (units <= 0n || units > 1000000n * RATE_UNIT_SCALE) return null;
  return units.toString();
}
function legacyRateUnits(hourlyCents) { return (BigInt(Math.max(0, Number(hourlyCents) || 0)) * RATE_UNITS_PER_CENT).toString(); }
function resolveHourlyRateUnits(row) { return row?.hourly_units != null ? String(row.hourly_units) : (Number(row?.hourly_cents || 0) > 0 ? legacyRateUnits(row.hourly_cents) : null); }
function minimumHourlyBalanceCents(units) { return Number((BigInt(String(units)) + RATE_UNITS_PER_CENT - 1n) / RATE_UNITS_PER_CENT); }
function formatHourlyRate(units) {
  const value = BigInt(String(units)), whole = value / RATE_UNIT_SCALE;
  let fraction = (value % RATE_UNIT_SCALE).toString().padStart(10, "0").replace(/0+$/, "");
  while (fraction.length < 2) fraction += "0";
  return whole.toString() + "." + fraction;
}
function rateChargeCents(units, seconds, remainder = 0n) {
  return Number((BigInt(String(units)) * BigInt(Math.max(0, seconds)) + BigInt(remainder)) / RATE_COST_DENOMINATOR);
}
function response(data, status = 200) { return Response.json(data, { status, headers: { "cache-control": "no-store" } }); }
async function issueSession(env, accountId, visitorId) {
  const raw = randomToken();
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_DAYS * 86400000);
  await env.DB.prepare("INSERT INTO nkg_auth_sessions (token_hash, user_id, account_id, created_at, expires_at) VALUES (?, ?, ?, ?, ?)")
    .bind(await digest(raw), visitorId, accountId, now.toISOString(), expires.toISOString()).run();
  return { token: raw, expiresAt: expires.toISOString() };
}
async function authorizedAccount(request, env) {
  const token = request.headers.get("x-nkg-session");
  if (!token || token.length > 128) return null;
  const session = await env.DB.prepare("SELECT user_id, account_id FROM nkg_auth_sessions WHERE token_hash = ? AND expires_at > ?")
    .bind(await digest(token), new Date().toISOString()).first();
  if (!session) return null;
  return await env.DB.prepare("SELECT account_id, user_id, email, display_name, created_at FROM nkg_auth_accounts WHERE account_id = ? AND user_id = ?")
    .bind(session.account_id, session.user_id).first();
}

async function ensurePlatformWallet(env, visitorId, accountId, now = new Date().toISOString()) {
  await env.DB.prepare("INSERT OR IGNORE INTO nkg_platform_wallets (user_id, account_id, energy_cents, earnings_cents, updated_at) VALUES (?, ?, 0, 0, ?)").bind(visitorId, accountId, now).run();
}
async function ensureTokenWallet(env, visitorId, accountId, now = new Date().toISOString()) {
  await env.DB.prepare("INSERT OR IGNORE INTO nkg_token_wallets (user_id, account_id, balance_tokens, updated_at) VALUES (?, ?, 0, ?)").bind(visitorId, accountId, now).run();
}

async function ensureModeSettings(env) {
  const now = new Date().toISOString(), modes = "SELECT 'purchased' AS mode UNION ALL SELECT 'monthly'";
  await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO nkg_mode_daily_yield_rates (mode, tier, daily_rate_bps, updated_at) SELECT m.mode, y.tier, y.daily_rate_bps, y.updated_at FROM nkg_daily_yield_rates y CROSS JOIN (" + modes + ") m"),
    env.DB.prepare("INSERT OR IGNORE INTO nkg_mode_yield_split_config (mode, tier, earnings_bps, energy_bps, updated_at) SELECT m.mode, s.config_id, s.earnings_bps, s.energy_bps, s.updated_at FROM nkg_yield_split_config s CROSS JOIN (" + modes + ") m WHERE s.config_id IN ('entry','pro','enterprise')"),
    env.DB.prepare("INSERT OR IGNORE INTO nkg_mode_operating_rates (mode, server_id, hourly_cents, hourly_units, monthly_cents, updated_at) SELECT m.mode, r.server_id, r.hourly_cents, p.hourly_units, COALESCE(mm.monthly_cents, 0), r.updated_at FROM nkg_operating_rates r LEFT JOIN nkg_operating_rate_precision p ON p.server_id = r.server_id LEFT JOIN nkg_server_monthly_rates mm ON mm.server_id = r.server_id CROSS JOIN (" + modes + ") m"),
  ]);
  const rentalRows = await env.DB.prepare("SELECT server_id, monthly_cents FROM nkg_server_rental_rates").all();
  const rentals = new Map((rentalRows?.results || []).map(row => [row.server_id, Number(row.monthly_cents)]));
  const inserts = [];
  for (const product of CATALOG) {
    inserts.push(env.DB.prepare("INSERT OR IGNORE INTO nkg_mode_catalog_prices (mode, server_id, price_cents, updated_at) VALUES ('purchased', ?, ?, ?)").bind(product.id, product.priceCents, now));
    inserts.push(env.DB.prepare("INSERT OR IGNORE INTO nkg_mode_catalog_prices (mode, server_id, price_cents, updated_at) VALUES ('monthly', ?, ?, ?)").bind(product.id, rentals.get(product.id) ?? Math.round(product.priceCents * 0.05), now));
  }
  if (inserts.length) await env.DB.batch(inserts);
}

async function verifyDepositOnchain(env, tx) {
  try {
    const addressRow = await env.DB.prepare("SELECT address FROM nkg_wallet_deposit_addresses WHERE network = ?").bind(tx.network).first();
    const recipient = String(addressRow?.address || "").trim();
    const cents = BigInt(Number(tx.amount_cents || 0));
    if (!recipient || cents <= 0n) return false;
    if (tx.network === "BNB") {
      if (!/^0x[0-9a-f]{40}$/i.test(recipient)) return false;
      const hash = String(tx.reference || "").replace(/^0x/i, "");
      const rpc = async (method, params) => {
        const response = await fetch("https://bsc-dataseed.binance.org/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error("BNB RPC unavailable");
        const data = await response.json();
        if (data.error) throw new Error("BNB RPC error");
        return data.result;
      };
      const [receipt, latestHex] = await Promise.all([rpc("eth_getTransactionReceipt", ["0x" + hash]), rpc("eth_blockNumber", [])]);
      if (!receipt || String(receipt.status).toLowerCase() !== "0x1" || !receipt.blockNumber) return false;
      const confirmations = BigInt(latestHex) - BigInt(receipt.blockNumber) + 1n;
      if (confirmations < 15n) return false;
      const token = "0x55d398326f99059ff775485246999027b3197955";
      const transferTopic = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
      const expected = cents * 10000000000000000n;
      return (receipt.logs || []).some(log => String(log.address || "").toLowerCase() === token && String(log.topics?.[0] || "").toLowerCase() === transferTopic && String(log.topics?.[2] || "").slice(-40).toLowerCase() === recipient.slice(2).toLowerCase() && BigInt(log.data || "0x0") === expected);
    }
    if (tx.network === "TRC20") {
      if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(recipient)) return false;
      const hash = String(tx.reference || "").replace(/^0x/i, "");
      const response = await fetch("https://api.trongrid.io/v1/transactions/" + encodeURIComponent(hash) + "/events?only_confirmed=true&limit=200", { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error("TRON API unavailable");
      const payload = await response.json();
      const expected = cents * 10000n;
      return (payload.data || []).some(event => String(event.event_name || "") === "Transfer" && String(event.contract_address || "") === "TXLAQ63Xg1NAzckPwKHvzw7CSEmLMEqcdj" && String(event.result?.to || "") === recipient && BigInt(String(event.result?.value || "0")) === expected);
    }
  } catch (error) {
    console.warn("On-chain deposit check unavailable", tx.network, error?.message || error);
  }
  return false;
}
async function processDepositOnchainCheck(env, tx) {
  const now = new Date().toISOString();
  await env.DB.prepare("INSERT INTO nkg_chain_verification_checks (transaction_id, user_id, last_checked_at) VALUES (?, ?, ?) ON CONFLICT(transaction_id) DO UPDATE SET last_checked_at = excluded.last_checked_at").bind(tx.id, tx.user_id, now).run();
  const verified = await verifyDepositOnchain(env, tx);
  if (verified) await env.DB.prepare("UPDATE nkg_wallet_transactions SET status = 'chain_verified' WHERE id = ? AND status = 'pending_verification'").bind(tx.id).run();
  return verified;
}
async function verifyPendingDeposits(env) {
  const settings = await env.DB.prepare("SELECT auto_chain_verification FROM nkg_admin_automations WHERE setting_id = 'global'").first();
  if (Number(settings?.auto_chain_verification || 0) !== 1) return 0;
  const cutoff = new Date(Date.now() - 60000).toISOString();
  const { results } = await env.DB.prepare("SELECT t.id, t.user_id, t.amount_cents, t.network, t.reference FROM nkg_wallet_transactions t LEFT JOIN nkg_chain_verification_checks c ON c.transaction_id = t.id WHERE t.kind = 'deposit' AND t.sandbox = 0 AND t.status = 'pending_verification' AND (c.last_checked_at IS NULL OR c.last_checked_at < ?) ORDER BY t.created_at ASC LIMIT 3").bind(cutoff).all();
  let verified = 0;
  for (const tx of results || []) if (await processDepositOnchainCheck(env, tx)) verified++;
  return verified;
}
async function autoActivateServerOrder(env, orderId, actorId) {
  if (!actorId) return false;
  const order = await env.DB.prepare("SELECT o.id, o.user_id, o.account_id, o.server_id, o.status, rt.mode AS purchase_mode FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id WHERE o.id = ?").bind(orderId).first();
  if (!order || order.status !== "pending_admin") return false;
  const mode = order.purchase_mode === "monthly" ? "monthly" : "purchased";
  const rate = await env.DB.prepare("SELECT COALESCE(NULLIF(op.hourly_cents,0), NULLIF(mp.hourly_cents,0), NULLIF(r.hourly_cents,0)) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units,p.hourly_units) AS hourly_units FROM (SELECT ? AS server_id) s LEFT JOIN nkg_operating_rates r ON r.server_id=s.server_id LEFT JOIN nkg_operating_rate_precision p ON p.server_id=s.server_id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=s.server_id AND mp.mode=? LEFT JOIN nkg_server_order_rates op ON op.order_id=?").bind(order.server_id, mode, orderId).first();
  const wallet = await env.DB.prepare("SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ? AND user_id = ? AND account_id = ?").bind(orderId, order.user_id, order.account_id).first();
  const hourlyUnits = resolveHourlyRateUnits(rate), minimumCents = Number(rate?.hourly_cents || 0) || (hourlyUnits ? minimumHourlyBalanceCents(hourlyUnits) : 0);
  if (!hourlyUnits || !minimumCents || Number(wallet?.balance_cents || 0) < minimumCents) return false;
  const now = new Date().toISOString(), claimId = "order:" + orderId;
  const results = await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO nkg_admin_reviews (transaction_id, user_id, action, created_at, applied) SELECT ?, ?, 'approve', ?, 0 WHERE EXISTS (SELECT 1 FROM nkg_managed_orders WHERE id = ? AND status = 'pending_admin')").bind(claimId, actorId, now, orderId),
    env.DB.prepare("UPDATE nkg_managed_orders SET status = 'active' WHERE id = ? AND status = 'pending_admin'").bind(orderId),
    env.DB.prepare("UPDATE nkg_rental_terms SET next_due_at = ? WHERE order_id = ? AND mode = 'monthly' AND next_due_at IS NULL").bind(new Date(Date.now() + 30 * 86400000).toISOString(), orderId),
    env.DB.prepare("INSERT OR IGNORE INTO nkg_server_runtime (order_id, user_id, account_id, server_id, state, last_billed_at, total_seconds) SELECT id, user_id, account_id, server_id, 'active', ?, 0 FROM nkg_managed_orders WHERE id = ? AND status = 'active'").bind(now, orderId),
    env.DB.prepare("UPDATE nkg_wallet_transactions SET status = 'settled' WHERE reference = ? AND kind = 'server_purchase' AND status = 'pending_admin'").bind(orderId),
    env.DB.prepare("UPDATE nkg_admin_reviews SET applied = 1 WHERE transaction_id = ? AND applied = 0").bind(claimId),
  ]);
  return !!results?.[0]?.meta?.changes;
}

async function billActiveServers(env, visitorId, accountId, nowMs = Date.now()) {
  await ensureModeSettings(env);
  const [yieldRateRows, yieldSplitRows, legacyYieldSplit] = await Promise.all([
    env.DB.prepare("SELECT mode, tier, daily_rate_bps FROM nkg_mode_daily_yield_rates").all(),
    env.DB.prepare("SELECT mode, tier, earnings_bps, energy_bps FROM nkg_mode_yield_split_config").all(),
    env.DB.prepare("SELECT earnings_bps, energy_bps FROM nkg_yield_split_config WHERE config_id = ?").bind("global").first(),
  ]);
  const yieldRates = Object.fromEntries((yieldRateRows?.results || []).map(row => [row.mode + ':' + row.tier, Number(row.daily_rate_bps)]));
  const yieldShares = Object.fromEntries((yieldSplitRows?.results || []).map(row => [row.mode + ':' + row.tier, Number(row.earnings_bps)]));
  const legacyEarningsShareBps = Number(legacyYieldSplit?.earnings_bps ?? 7000);
  const { results } = await env.DB.prepare("SELECT r.order_id, r.server_id, r.last_billed_at, r.total_seconds, COALESCE(op.hourly_cents, mp.hourly_cents, 0) AS hourly_cents, COALESCE(op.hourly_units, mp.hourly_units) AS hourly_units, w.balance_cents AS server_balance_cents, o.price_cents, rt.mode AS purchase_mode, a.principal_cents, a.daily_rate_bps, a.cost_remainder, cp.cost_remainder_units, a.yield_remainder FROM nkg_server_runtime r JOIN nkg_managed_orders o ON o.id = r.order_id LEFT JOIN nkg_rental_terms rt ON rt.order_id = r.order_id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id = r.server_id AND mp.mode = CASE WHEN rt.mode = 'monthly' THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = r.order_id LEFT JOIN nkg_server_wallets w ON w.order_id = r.order_id LEFT JOIN nkg_server_accruals a ON a.order_id = r.order_id LEFT JOIN nkg_server_cost_precision cp ON cp.order_id = r.order_id WHERE r.user_id = ? AND r.account_id = ? AND r.state = 'active'").bind(visitorId, accountId).all();
  for (const runtime of results || []) {
    const product = CATALOG.find(item => item.id === runtime.server_id);
    if (!product) continue;
    const mode = runtime.purchase_mode === 'monthly' ? 'monthly' : 'purchased', earningsShareBps = Number(yieldShares[mode + ':' + product.group] ?? legacyEarningsShareBps);
    if (runtime.daily_rate_bps == null) {
      await env.DB.prepare("INSERT OR IGNORE INTO nkg_server_accruals (order_id, principal_cents, daily_rate_bps, cost_remainder, yield_remainder) VALUES (?, ?, ?, 0, 0)").bind(runtime.order_id, Number(runtime.price_cents || 0), yieldRates[mode + ':' + product.group] ?? product.dailyRateBps).run();
      await env.DB.prepare("UPDATE nkg_server_runtime SET last_billed_at = ? WHERE order_id = ? AND state = 'active' AND last_billed_at = ?").bind(new Date(nowMs).toISOString(), runtime.order_id, runtime.last_billed_at).run();
      continue;
    }
    const lastMs = Date.parse(runtime.last_billed_at);
    const elapsed = Math.min(30 * 86400, Math.floor((nowMs - lastMs) / 1000));
    const rateUnits = BigInt(runtime.hourly_units || legacyRateUnits(runtime.hourly_cents)), dailyRateBps = Number(yieldRates[mode + ':' + product.group] ?? runtime.daily_rate_bps ?? product.dailyRateBps);
    if (!Number.isFinite(lastMs) || elapsed <= 0 || rateUnits <= 0n || !Number.isSafeInteger(dailyRateBps) || dailyRateBps < 0) continue;
    const available = Math.max(0, Number(runtime.server_balance_cents || 0)), principal = Number(runtime.principal_cents);
    const costRemainder = runtime.cost_remainder_units == null ? BigInt(Math.max(0, Number(runtime.cost_remainder || 0)))*RATE_UNITS_PER_CENT : BigInt(String(runtime.cost_remainder_units));
    const yieldRemainder = BigInt(Math.max(0, Number(runtime.yield_remainder || 0)));
    if (!Number.isSafeInteger(principal) || principal < 0) continue;
    const yieldDenominator = 864000000n * 10000n, principalBps = BigInt(principal) * BigInt(dailyRateBps) * BigInt(earningsShareBps);
    const usageAt = seconds => {
      const elapsedBig = BigInt(seconds), costNumerator = rateUnits * elapsedBig + costRemainder;
      const payoutNumerator = principalBps * elapsedBig + yieldRemainder;
      return { costCents: Number(costNumerator / RATE_COST_DENOMINATOR), costRemainder: costNumerator % RATE_COST_DENOMINATOR, payoutCents: Number(payoutNumerator / yieldDenominator), payoutRemainder: payoutNumerator % yieldDenominator };
    };
    let activeSeconds = elapsed, paused = available <= 0;
    if (!paused) {
      const requested = usageAt(elapsed);
      if (requested.costCents >= available) {
        paused = true;
        let low = 0, high = elapsed;
        while (low < high) {
          const middle = Math.ceil((low + high) / 2), usage = usageAt(middle);
          if (usage.costCents <= available) low = middle;
          else high = middle - 1;
        }
        activeSeconds = low;
      }
    } else activeSeconds = 0;
    const finalUsage = usageAt(activeSeconds), charge = Math.min(available, finalUsage.costCents);
    const earningsCents = finalUsage.payoutCents;
    const nextCostRemainder = Number(finalUsage.costRemainder), nextYieldRemainder = Number(finalUsage.payoutRemainder);
    const newLast = new Date(nowMs).toISOString();
    const claim = await env.DB.prepare("UPDATE nkg_server_runtime SET last_billed_at = ?, total_seconds = total_seconds + ?, state = ? WHERE order_id = ? AND user_id = ? AND account_id = ? AND state = 'active' AND last_billed_at = ?")
      .bind(newLast, activeSeconds, paused ? "paused_balance" : "active", runtime.order_id, visitorId, accountId, runtime.last_billed_at).run();
    if (!claim.meta?.changes) continue;
    if (charge > 0) {
      const debit = await env.DB.prepare("UPDATE nkg_server_wallets SET balance_cents = balance_cents - ?, updated_at = ? WHERE order_id = ? AND user_id = ? AND account_id = ? AND balance_cents >= ?")
        .bind(charge, newLast, runtime.order_id, visitorId, accountId, charge).run();
      if (!debit.meta?.changes) {
        await env.DB.prepare("UPDATE nkg_server_runtime SET state = 'paused_balance' WHERE order_id = ? AND user_id = ?").bind(runtime.order_id, visitorId).run();
        await env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id = ? AND user_id = ? AND status = 'active'").bind(runtime.order_id, visitorId).run();
        await env.DB.prepare("UPDATE nkg_server_accruals SET cost_remainder = 0 WHERE order_id = ?").bind(runtime.order_id).run();
        await env.DB.prepare("INSERT INTO nkg_server_cost_precision (order_id, cost_remainder_units) VALUES (?, 0) ON CONFLICT(order_id) DO UPDATE SET cost_remainder_units = 0").bind(runtime.order_id).run();
        continue;
      }
      await env.DB.prepare("INSERT INTO nkg_server_wallet_transactions (id, order_id, user_id, kind, amount_cents, status, created_at) VALUES (?, ?, ?, 'server_energy_cost', ?, 'settled', ?)")
        .bind(crypto.randomUUID(), runtime.order_id, visitorId, -charge, newLast).run();
    }
    await env.DB.prepare("UPDATE nkg_server_accruals SET yield_remainder = ? WHERE order_id = ?")
      .bind(nextYieldRemainder, runtime.order_id).run();
    await env.DB.prepare("INSERT INTO nkg_server_cost_precision (order_id, cost_remainder_units) VALUES (?, ?) ON CONFLICT(order_id) DO UPDATE SET cost_remainder_units = excluded.cost_remainder_units")
      .bind(runtime.order_id, nextCostRemainder).run();
    if (earningsCents > 0) {
      await ensurePlatformWallet(env, visitorId, accountId, newLast);
      const credit = await env.DB.prepare("UPDATE nkg_platform_wallets SET earnings_cents = earnings_cents + ?, updated_at = ? WHERE user_id = ? AND account_id = ?")
        .bind(earningsCents, newLast, visitorId, accountId).run();
      if (credit.meta?.changes) await env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'server_yield', ?, ?, 'settled', 0, ?)")
        .bind(crypto.randomUUID(), visitorId, accountId, earningsCents, runtime.order_id, newLast).run();
    }
    if (paused) await env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id = ? AND user_id = ? AND status = 'active'").bind(runtime.order_id, visitorId).run();
  }
}

async function renewRentalOrders(env, visitorId, accountId, nowMs = Date.now()) {
  const now = new Date(nowMs).toISOString();
  const { results } = await env.DB.prepare("SELECT t.order_id, t.monthly_cents, t.next_due_at FROM nkg_rental_terms t JOIN nkg_managed_orders o ON o.id = t.order_id WHERE o.user_id = ? AND o.account_id = ? AND o.status = 'active' AND t.mode = 'monthly' AND t.next_due_at IS NOT NULL AND t.next_due_at <= ? LIMIT 50").bind(visitorId, accountId, now).all();
  for (const term of results || []) {
    const nextDue = new Date(nowMs + 30 * 86400000).toISOString();
    const claim = await env.DB.prepare("UPDATE nkg_rental_terms SET next_due_at = ? WHERE order_id = ? AND mode = 'monthly' AND next_due_at = ?").bind(nextDue, term.order_id, term.next_due_at).run();
    if (!claim.meta?.changes) continue;
    const debit = await env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents - ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND energy_cents >= ?").bind(term.monthly_cents, now, visitorId, accountId, term.monthly_cents).run();
    if (!debit.meta?.changes) {
      await env.DB.prepare("UPDATE nkg_rental_terms SET next_due_at = ? WHERE order_id = ? AND next_due_at = ?").bind(term.next_due_at, term.order_id, nextDue).run();
      await env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id = ? AND status = 'active'").bind(term.order_id).run();
      await env.DB.prepare("UPDATE nkg_server_runtime SET state = 'paused_balance' WHERE order_id = ? AND user_id = ? AND account_id = ?").bind(term.order_id, visitorId, accountId).run();
      continue;
    }
    await env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'server_rental_payment', ?, ?, 'settled', 0, ?)").bind(crypto.randomUUID(), visitorId, accountId, -term.monthly_cents, term.order_id, now).run();
  }
}

async function billAllActiveServers(env) {
  const { results } = await env.DB.prepare("SELECT DISTINCT user_id, account_id FROM nkg_server_runtime WHERE state = 'active' ORDER BY user_id, account_id").all();
  for (const row of results || []) await billActiveServers(env, row.user_id, row.account_id);
}

function decodeKycImage(value) {
  const encoded = String(value || "");
  if (!encoded || encoded.length > 420000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) throw new Error("Foto non valida o troppo grande.");
  let binary;
  try { binary = atob(encoded); } catch { throw new Error("Formato foto non valido."); }
  if (binary.length < 4 || binary.length > 300 * 1024) throw new Error("Ogni foto deve essere inferiore a 300 KB dopo la compressione.");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  if (bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255) throw new Error("Le foto devono essere immagini JPEG.");
  return bytes;
}
function encodeKycImage(chunks) {
  let binary = "";
  for (const chunk of chunks) {
    const bytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
    for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(binary);
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    let visitorId = "";
    if (!path.startsWith("/api/")) return new Response("Not found", { status: 404 });
    if (method === "OPTIONS") return new Response(null, { status: 204 });

    if (path.startsWith("/api/admin/")) {
      if (path === "/api/admin/login" && method === "POST") {
        const config = adminEnvironment(env);
        if (!config.username || !config.password) return response({ error: "Configura ADMIN_USERNAME e ADMIN_PASSWORD nelle variabili del servizio." }, 503);
        let body;
        try { body = await request.json(); } catch { return response({ error: "Credenziali non valide." }, 401); }
        const suppliedUsername = String(body.username || "").trim();
        const suppliedPassword = String(body.password || "");
        if (suppliedUsername.length > 256 || suppliedPassword.length > 1024) return response({ error: "Credenziali amministrative non valide." }, 401);
        const usernameHash = await digest(suppliedUsername.toLowerCase());
        const expectedUsernameHash = await digest(config.username.toLowerCase());
        const passwordHash = await digest(suppliedPassword);
        const expectedPasswordHash = await digest(config.password);
        if (!sameHash(usernameHash, expectedUsernameHash) || !sameHash(passwordHash, expectedPasswordHash)) return response({ error: "Credenziali amministrative non valide." }, 401);
        return response({ token: await signAdminToken(config.username, config.secret), expiresIn: 28800 });
      }
      const hasRenderToken = request.headers.has("x-nkg-admin-session");
      const configuredAdmin = adminEnvironment(env);
      let adminAccount = hasRenderToken ? await verifyAdminToken(request, env) : null;
      const renderAdmin = Boolean(adminAccount);
      if (hasRenderToken && !adminAccount) return response({ error: "Sessione amministrativa scaduta o non valida." }, 401);
      if (!adminAccount) {
        if (configuredAdmin.username && configuredAdmin.password) return response({ error: "Accedi con le credenziali amministrative configurate nel servizio." }, 401);
        adminAccount = await authorizedAccount(request, env);
        if (!adminAccount) return response({ error: "Accedi al tuo account NKG." }, 401);
        const adminRole = await env.DB.prepare("SELECT account_id FROM nkg_admin_users WHERE user_id = ? AND account_id = ?").bind(adminAccount.user_id, adminAccount.account_id).first();
        if (!adminRole) return response({ error: "Accesso amministrativo non autorizzato." }, 403);
      }
      visitorId = adminAccount.user_id;
      if (path === "/api/admin/password-reset" && method === "GET") {
        const now = new Date().toISOString(), cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
        await env.DB.prepare("UPDATE nkg_password_reset_requests SET status = 'expired', otp_hash = NULL, otp_salt = NULL WHERE (status = 'pending' AND created_at < ?) OR (status = 'otp_generated' AND (otp_expires_at IS NULL OR otp_expires_at <= ?))").bind(cutoff, now).run();
        const { results } = await env.DB.prepare("SELECT r.id, r.user_id, r.account_id, r.email, r.display_name, r.status, r.created_at, r.otp_expires_at, a.created_at AS account_created_at, COALESCE(p.public_id, '') AS public_id FROM nkg_password_reset_requests r JOIN nkg_auth_accounts a ON a.account_id = r.account_id LEFT JOIN nkg_public_account_ids p ON p.account_id = r.account_id AND p.user_id = r.user_id WHERE r.status = 'pending' OR (r.status = 'otp_generated' AND r.otp_expires_at > ?) ORDER BY r.created_at DESC LIMIT 200").bind(now).all();
        return response(results || []);
      }
      const passwordResetOtpMatch = path.match(/^\/api\/admin\/password-reset\/([a-f0-9-]{36})\/otp$/i);
      if (passwordResetOtpMatch && method === "POST") {
        const requestId = passwordResetOtpMatch[1];
        const now = new Date().toISOString(), cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
        const target = await env.DB.prepare("SELECT id FROM nkg_password_reset_requests WHERE id = ? AND ((status = 'pending' AND created_at >= ?) OR (status = 'otp_generated' AND otp_expires_at > ?))").bind(requestId, cutoff, now).first();
        if (!target) return response({ error: "Richiesta non disponibile o già completata." }, 404);
        const otp = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0"), salt = randomHex(16), otpHash = await passwordDigest(otp, salt);
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
        const update = await env.DB.prepare("UPDATE nkg_password_reset_requests SET status = 'otp_generated', otp_salt = ?, otp_hash = ?, otp_expires_at = ?, otp_attempts = 0 WHERE id = ? AND ((status = 'pending' AND created_at >= ?) OR (status = 'otp_generated' AND otp_expires_at > ?))").bind(salt, otpHash, expiresAt, requestId, cutoff, now).run();
        if (!update?.meta?.changes) return response({ error: "Richiesta non disponibile o già completata." }, 409);
        return response({ ok: true, otp, expiresAt });
      }

      if (path === "/api/admin/catalog-availability" && (method === "GET" || method === "POST")) {
        await env.DB.prepare("CREATE TABLE IF NOT EXISTS nkg_catalog_availability (server_id TEXT PRIMARY KEY, available INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL)").run();
        if (method === "POST") {
          let body; try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
          const serverId = String(body.serverId || ""), available = body.available;
          if (!CATALOG.some(item => item.id === serverId) || typeof available !== "boolean") return response({ error: "Server o disponibilità non validi." }, 400);
          await env.DB.prepare("INSERT INTO nkg_catalog_availability (server_id, available, updated_at) VALUES (?, ?, ?) ON CONFLICT(server_id) DO UPDATE SET available = excluded.available, updated_at = excluded.updated_at").bind(serverId, available ? 1 : 0, new Date().toISOString()).run();
        }
        const { results } = await env.DB.prepare("SELECT server_id, available FROM nkg_catalog_availability").all();
        const availability = new Map((results || []).map(row => [row.server_id, Number(row.available) === 1]));
        return response(CATALOG.map(item => ({ id: item.id, name: item.name, region: item.region, available: availability.get(item.id) !== false })));
      }
      if (path === "/api/admin/me" && method === "GET") return response({ ok: true, user: renderAdmin ? { id: adminAccount.account_id, email: adminAccount.email, displayName: adminAccount.display_name, createdAt: adminAccount.created_at } : await accountView(env, adminAccount) });
      if (path === "/api/admin/support/conversations" && method === "GET") {
        const { results } = await env.DB.prepare("SELECT a.account_id, a.user_id, a.display_name, a.email, (SELECT sm.message FROM nkg_support_messages sm WHERE sm.account_id = a.account_id ORDER BY sm.created_at DESC, sm.id DESC LIMIT 1) AS last_message, (SELECT sm.created_at FROM nkg_support_messages sm WHERE sm.account_id = a.account_id ORDER BY sm.created_at DESC, sm.id DESC LIMIT 1) AS last_message_at, (SELECT COUNT(*) FROM nkg_support_messages sm WHERE sm.account_id = a.account_id AND sm.sender_role = 'user' AND sm.read_by_admin = 0) AS unread_count FROM nkg_auth_accounts a WHERE EXISTS (SELECT 1 FROM nkg_support_messages sm WHERE sm.account_id = a.account_id) ORDER BY last_message_at DESC LIMIT 100").all();
        return response(results || []);
      }
      const adminSupportMatch = path.match(new RegExp("^/api/admin/support/([a-f0-9-]{36})/messages$", "i"));
      if (adminSupportMatch && (method === "GET" || method === "POST")) {
        const accountId = adminSupportMatch[1];
        const target = await env.DB.prepare("SELECT user_id, account_id FROM nkg_auth_accounts WHERE account_id = ?").bind(accountId).first();
        if (!target) return response({ error: "Account non trovato." }, 404);
        if (method === "GET") {
          const { results } = await env.DB.prepare("SELECT id, sender_role, message, created_at FROM nkg_support_messages WHERE account_id = ? ORDER BY created_at DESC, id DESC LIMIT 100").bind(accountId).all();
          await env.DB.prepare("UPDATE nkg_support_messages SET read_by_admin = 1 WHERE account_id = ? AND sender_role = 'user' AND read_by_admin = 0").bind(accountId).run();
          return response({ messages: (results || []).reverse() });
        }
        let body;
        try { body = await request.json(); } catch { return response({ error: "Messaggio non valido." }, 400); }
        const message = String(body.message || "").trim();
        if (!message || message.length > 2000) return response({ error: "Il messaggio deve contenere da 1 a 2000 caratteri." }, 400);
        const row = { id: crypto.randomUUID(), sender_role: "admin", message, created_at: new Date().toISOString() };
        await env.DB.prepare("INSERT INTO nkg_support_messages (id, user_id, account_id, sender_role, message, created_at, read_by_user, read_by_admin) VALUES (?, ?, ?, 'admin', ?, ?, 0, 1)").bind(row.id, target.user_id, accountId, message, row.created_at).run();
        return response({ message: row });
      }

      if (path === "/api/admin/notifications" && method === "GET") {
        const [orders, deposits, withdrawals, pendingKyc, unreadSupport] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_managed_orders WHERE status = 'pending_admin'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_wallet_transactions WHERE kind = 'deposit' AND status IN ('pending_verification','chain_verified') AND sandbox = 0").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_wallet_transactions WHERE kind = 'withdrawal' AND status = 'pending_review' AND sandbox = 0").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_kyc_requests WHERE status = 'pending'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_support_messages WHERE sender_role = 'user' AND read_by_admin = 0").first(),
        ]);
        return response({ pendingOrders: orders?.count || 0, pendingDeposits: deposits?.count || 0, pendingWithdrawals: withdrawals?.count || 0, pendingKyc: pendingKyc?.count || 0, unreadSupport: unreadSupport?.count || 0 });
      }

      if (path === "/api/admin/summary" && method === "GET") {
        await billAllActiveServers(env);
        const [accounts, orders, pendingOrders, activeServers, pausedServers, deposits, withdrawals, yieldTotal, recent, pendingKyc, unreadSupport] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_auth_accounts").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_managed_orders WHERE status IN ('pending_admin','active','paused')").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_managed_orders WHERE status = 'pending_admin'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_managed_orders WHERE status = 'active'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_managed_orders WHERE status = 'paused'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count, COALESCE(SUM(amount_cents),0) AS total_cents FROM nkg_wallet_transactions WHERE kind = 'deposit' AND status IN ('pending_verification','chain_verified') AND sandbox = 0").first(),
          env.DB.prepare("SELECT COUNT(*) AS count, COALESCE(SUM(amount_cents),0) AS total_cents FROM nkg_wallet_transactions WHERE kind = 'withdrawal' AND status = 'pending_review' AND sandbox = 0").first(),
          env.DB.prepare("SELECT COALESCE(SUM(amount_cents),0) AS total FROM nkg_wallet_transactions WHERE kind = 'server_yield' AND status = 'settled'").first(),
          env.DB.prepare("SELECT t.id, t.user_id, t.account_id, a.display_name, a.email, t.kind, t.amount_cents, t.network, t.reference, t.destination, t.status, t.created_at FROM nkg_wallet_transactions t LEFT JOIN nkg_auth_accounts a ON a.account_id = t.account_id WHERE t.kind IN ('deposit','withdrawal') AND t.sandbox = 0 ORDER BY t.created_at DESC LIMIT 8").all(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_kyc_requests WHERE status = 'pending'").first(),
          env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_support_messages WHERE sender_role = 'user' AND read_by_admin = 0").first(),
        ]);
        return response({ accounts: accounts?.count || 0, orders: orders?.count || 0, pendingOrders: pendingOrders?.count || 0, activeServers: activeServers?.count || 0, pausedServers: pausedServers?.count || 0, pendingDeposits: deposits?.count || 0, pendingDepositCents: deposits?.total_cents || 0, pendingWithdrawals: withdrawals?.count || 0, pendingWithdrawalCents: withdrawals?.total_cents || 0, pendingKyc: pendingKyc?.count || 0, unreadSupport: unreadSupport?.count || 0, serverEarningsCents: yieldTotal?.total || 0, recent: recent?.results || [] });
      }

      if (path === "/api/admin/yield-rates" && method === "GET") {
        await ensureModeSettings(env);
        const mode = url.searchParams.get("mode") === "monthly" ? "monthly" : "purchased";
        const { results } = await env.DB.prepare("SELECT tier, daily_rate_bps, updated_at FROM nkg_mode_daily_yield_rates WHERE mode = ? ORDER BY CASE tier WHEN 'entry' THEN 1 WHEN 'pro' THEN 2 ELSE 3 END").bind(mode).all();
        return response((results || []).map(row => ({ ...row, dailyPercent: Number(row.daily_rate_bps) / 100 })));
      }
      if (path === "/api/admin/yield-rates" && method === "POST") {
        let body; try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        await ensureModeSettings(env);
        const mode = body.mode === "monthly" ? "monthly" : "purchased", rates = body.rates || {}, tiers = ["entry", "pro", "enterprise"], values = tiers.map(tier => Number(rates[tier]));
        if (values.some(value => !Number.isFinite(value) || value < 0 || value > 100 || Math.abs(value * 100 - Math.round(value * 100)) > 0.0001)) return response({ error: "Inserisci percentuali da 0 a 100 con massimo due decimali." }, 400);
        await billAllActiveServers(env);
        const now = new Date().toISOString();
        await env.DB.batch(tiers.map((tier,index) => env.DB.prepare("INSERT INTO nkg_mode_daily_yield_rates (mode, tier, daily_rate_bps, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(mode,tier) DO UPDATE SET daily_rate_bps = excluded.daily_rate_bps, updated_at = excluded.updated_at").bind(mode,tier,Math.round(values[index]*100),now)));
        return response({ ok:true, mode, rates:tiers.map((tier,index)=>({tier,dailyPercent:values[index]})) });
      }
      if (path === "/api/admin/repair-split" && method === "GET") {
        await ensureModeSettings(env);
        const mode = url.searchParams.get("mode") === "monthly" ? "monthly" : "purchased";
        const { results } = await env.DB.prepare("SELECT tier, earnings_bps, energy_bps, updated_at FROM nkg_mode_yield_split_config WHERE mode = ?").bind(mode).all();
        const splits = Object.fromEntries((results || []).map(row => [row.tier, { earningsPercent:Number(row.earnings_bps)/100, energyPercent:Number(row.energy_bps)/100, updated_at:row.updated_at }]));
        return response({ mode, splits, updated_at:Object.values(splits).map(row=>row.updated_at).sort().at(-1)||null });
      }
      if (path === "/api/admin/repair-split" && method === "POST") {
        let body; try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        await ensureModeSettings(env);
        const mode = body.mode === "monthly" ? "monthly" : "purchased", tiers = ["entry","pro","enterprise"], splits = body.splits || {};
        const values = tiers.map(tier => { const config=splits[tier]||{}; return {tier, earnings:Number(config.earningsPercent), energy:Number(config.energyPercent)}; });
        if (values.some(({earnings,energy}) => ![earnings,energy].every(value=>Number.isFinite(value)&&value>=0&&value<=100&&Math.abs(value*100-Math.round(value*100))<0.0001)||Math.round(earnings*100)+Math.round(energy*100)!==10000)) return response({error:"Le quote di ogni fascia devono essere percentuali valide, con massimo due decimali, e sommare 100%."},400);
        await billAllActiveServers(env);
        const now=new Date().toISOString();
        await env.DB.batch(values.map(({tier,earnings,energy})=>env.DB.prepare("INSERT INTO nkg_mode_yield_split_config (mode,tier,earnings_bps,energy_bps,updated_at) VALUES (?,?,?,?,?) ON CONFLICT(mode,tier) DO UPDATE SET earnings_bps=excluded.earnings_bps,energy_bps=excluded.energy_bps,updated_at=excluded.updated_at").bind(mode,tier,Math.round(earnings*100),Math.round(energy*100),now)));
        return response({ok:true,mode,splits:Object.fromEntries(values.map(({tier,earnings,energy})=>[tier,{earningsPercent:earnings,energyPercent:energy}])),updated_at:now});
      }

      if (path === "/api/admin/users" && method === "GET") {
        const q = String(url.searchParams.get("q") || "").trim().slice(0, 80);
        const term = "%" + q + "%";
        const { results } = await env.DB.prepare("SELECT a.account_id AS id, a.user_id, a.email, a.display_name, a.created_at, COALESCE(w.energy_cents, 0) AS energy_cents, COALESCE(w.earnings_cents, 0) AS earnings_cents, l.city AS location_city, l.region AS location_region, l.country AS location_country, l.country_code AS location_country_code, (SELECT COUNT(*) FROM nkg_managed_orders o WHERE o.account_id = a.account_id AND o.status IN ('pending_admin','active','paused')) AS server_count FROM nkg_auth_accounts a LEFT JOIN nkg_platform_wallets w ON w.account_id = a.account_id LEFT JOIN nkg_account_locations l ON l.account_id = a.account_id WHERE (? = '' OR a.email LIKE ? OR a.display_name LIKE ?) ORDER BY a.created_at DESC LIMIT 250").bind(q, term, term).all();
        return response(results || []);
      }
      const adminUserMatch = path.match(/^\/api\/admin\/users\/([a-f0-9-]{36})$/i);
      if (adminUserMatch) {
        const accountId = adminUserMatch[1];
        const target = await env.DB.prepare("SELECT a.account_id, a.user_id, a.email, a.display_name, a.created_at, l.city AS location_city, l.region AS location_region, l.country AS location_country, l.country_code AS location_country_code, l.updated_at AS location_updated_at FROM nkg_auth_accounts a LEFT JOIN nkg_account_locations l ON l.account_id = a.account_id WHERE a.account_id = ?").bind(accountId).first();
        if (!target) return response({ error: "Utente non trovato." }, 404);
        if (method === "GET") {
          await ensurePlatformWallet(env, target.user_id, target.account_id);
          await ensureTokenWallet(env, target.user_id, target.account_id);
          const now = new Date().toISOString();
          await env.DB.prepare("INSERT OR IGNORE INTO nkg_account_settings (account_id, user_id, language, updated_at) VALUES (?, ?, 'en', ?)").bind(target.account_id, target.user_id, now).run();
          await billActiveServers(env, target.user_id, target.account_id);
          const [wallet, tokenWallet, servers, settings, inviteCode, directInvitees, secondLevelInvitees] = await Promise.all([
            env.DB.prepare("SELECT energy_cents, earnings_cents FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ?").bind(target.user_id, target.account_id).first(),
            env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(target.user_id, target.account_id).first(),
            env.DB.prepare("SELECT o.id AS order_id, o.server_id, o.price_cents, o.status, o.created_at, r.state AS runtime_state, r.total_seconds, COALESCE(op.hourly_cents,mp.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units) AS hourly_units, (op.order_id IS NOT NULL) AS rate_override, w.balance_cents AS server_balance_cents FROM nkg_managed_orders o LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=o.server_id AND mp.mode=CASE WHEN EXISTS (SELECT 1 FROM nkg_rental_terms rtMode WHERE rtMode.order_id=o.id AND rtMode.mode='monthly') THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE o.account_id = ? ORDER BY o.created_at DESC LIMIT 100").bind(target.account_id).all(),
            env.DB.prepare("SELECT withdrawal_address, withdrawal_network FROM nkg_account_settings WHERE account_id = ? AND user_id = ?").bind(target.account_id, target.user_id).first(),
            env.DB.prepare("SELECT code FROM nkg_invite_codes WHERE user_id = ?").bind(target.user_id).first(),
            env.DB.prepare("SELECT a.account_id, a.display_name, a.email, a.created_at FROM nkg_referrals r JOIN nkg_auth_accounts a ON a.user_id = r.invitee_user_id WHERE r.inviter_user_id = ? ORDER BY r.created_at DESC LIMIT 200").bind(target.user_id).all(),
            env.DB.prepare("SELECT a.account_id, a.display_name, a.email, a.created_at FROM nkg_referrals r2 JOIN nkg_referrals r1 ON r1.invitee_user_id = r2.inviter_user_id JOIN nkg_auth_accounts a ON a.user_id = r2.invitee_user_id WHERE r1.inviter_user_id = ? ORDER BY r2.created_at DESC LIMIT 500").bind(target.user_id).all(),
          ]);
          return response({ user: { id: target.account_id, userId: target.user_id, email: target.email, displayName: target.display_name, createdAt: target.created_at }, approximateLocation: { city: target.location_city || "", region: target.location_region || "", country: target.location_country || "", countryCode: target.location_country_code || "", updatedAt: target.location_updated_at || null }, wallet: { energyCents: Number(wallet?.energy_cents || 0), earningsCents: Number(wallet?.earnings_cents || 0), tokenBalance: Number(tokenWallet?.balance_tokens || 0) }, settings: { withdrawalAddress: settings?.withdrawal_address || "", withdrawalNetwork: settings?.withdrawal_network || "BNB" }, inviteCode: inviteCode?.code || "", invitees: { direct: directInvitees?.results || [], secondLevel: secondLevelInvitees?.results || [] }, servers: (servers?.results || []).map(row => ({ ...row, hourlyUsdt: resolveHourlyRateUnits(row) ? formatHourlyRate(resolveHourlyRateUnits(row)) : null })) });
        }
        if (method === "PATCH") {
          let body;
          try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
          const displayName = String(body.displayName || "").trim(), email = String(body.email || "").trim().toLowerCase(), withdrawalAddress = String(body.withdrawalAddress || "").trim(), withdrawalNetwork = String(body.withdrawalNetwork || "BNB").toUpperCase(), newPassword = String(body.newPassword || "");
          const energyCents = Math.round(Number(body.energyUsdt) * 100), earningsCents = Math.round(Number(body.earningsUsdt) * 100), tokenBalance = Number(body.tokenBalance);
          if (displayName.length < 2 || displayName.length > 60) return response({ error: "Il nome deve contenere da 2 a 60 caratteri." }, 400);
          if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response({ error: "Email non valida." }, 400);
          if (!Number.isSafeInteger(energyCents) || energyCents < 0 || energyCents > 100000000000 || !Number.isSafeInteger(earningsCents) || earningsCents < 0 || earningsCents > 100000000000) return response({ error: "I saldi devono essere importi USDT validi e non negativi." }, 400);
          if (!Number.isSafeInteger(tokenBalance) || tokenBalance < 0 || tokenBalance > 1000000000000) return response({ error: "Il saldo token deve essere un numero intero valido e non negativo." }, 400);
          if (withdrawalAddress.length > 160) return response({ error: "L’indirizzo wallet è troppo lungo." }, 400);
          if (!["BNB","TRC20"].includes(withdrawalNetwork)) return response({ error: "Seleziona una rete wallet valida." }, 400);
          if (newPassword && (newPassword.length < 10 || newPassword.length > 128)) return response({ error: "La nuova password deve contenere da 10 a 128 caratteri." }, 400);
          await ensurePlatformWallet(env, target.user_id, target.account_id);
          await ensureTokenWallet(env, target.user_id, target.account_id);
          const [before, tokenBefore] = await Promise.all([
            env.DB.prepare("SELECT energy_cents, earnings_cents FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ?").bind(target.user_id, target.account_id).first(),
            env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(target.user_id, target.account_id).first(),
          ]);
          const energyDelta = energyCents - Number(before?.energy_cents || 0), earningsDelta = earningsCents - Number(before?.earnings_cents || 0), tokenDelta = tokenBalance - Number(tokenBefore?.balance_tokens || 0), now = new Date().toISOString();
          await env.DB.prepare("INSERT OR IGNORE INTO nkg_account_settings (account_id, user_id, language, updated_at) VALUES (?, ?, 'en', ?)").bind(accountId, target.user_id, now).run();
          const statements = [
            env.DB.prepare("UPDATE nkg_auth_accounts SET display_name = ?, email = ? WHERE account_id = ?").bind(displayName, email, accountId),
            env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = ?, earnings_cents = ?, updated_at = ? WHERE user_id = ? AND account_id = ?").bind(energyCents, earningsCents, now, target.user_id, accountId),
            env.DB.prepare("UPDATE nkg_token_wallets SET balance_tokens = ?, updated_at = ? WHERE user_id = ? AND account_id = ?").bind(tokenBalance, now, target.user_id, accountId),
            env.DB.prepare("UPDATE nkg_account_settings SET withdrawal_address = ?, withdrawal_network = ?, updated_at = ? WHERE account_id = ? AND user_id = ?").bind(withdrawalAddress, withdrawalNetwork, now, accountId, target.user_id),
          ];
          if (newPassword) { const salt = randomHex(16), passwordHash = await passwordDigest(newPassword, salt); statements.push(env.DB.prepare("UPDATE nkg_auth_accounts SET password_salt = ?, password_hash = ? WHERE account_id = ?").bind(salt, passwordHash, accountId)); }
          if (energyDelta) statements.push(env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, network, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'admin_adjustment', ?, 'ADMIN', ?, 'settled', 0, ?)").bind(crypto.randomUUID(), target.user_id, accountId, energyDelta, crypto.randomUUID(), now));
          if (earningsDelta) statements.push(env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, network, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'admin_adjustment', ?, 'ADMIN', ?, 'settled', 0, ?)").bind(crypto.randomUUID(), target.user_id, accountId, earningsDelta, crypto.randomUUID(), now));
          if (tokenDelta) statements.push(env.DB.prepare("INSERT INTO nkg_token_transactions (id, user_id, account_id, kind, amount_tokens, reference, created_at) VALUES (?, ?, ?, 'admin_adjustment', ?, ?, ?)").bind(crypto.randomUUID(), target.user_id, accountId, tokenDelta, "admin_balance_adjustment", now));
          try { await env.DB.batch(statements); } catch (error) { if (String(error.message).toLowerCase().includes("unique")) return response({ error: "Email già usata da un altro account." }, 409); throw error; }
          if (newPassword) await env.DB.batch([
            env.DB.prepare("DELETE FROM nkg_auth_sessions WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_webauthn_credentials WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_webauthn_challenges WHERE account_id = ?").bind(accountId),
          ]);
          return response({ ok: true, passwordReset: Boolean(newPassword) });
        }
        if (method === "DELETE") {
          if (accountId === adminAccount.account_id || await env.DB.prepare("SELECT 1 FROM nkg_admin_users WHERE account_id = ?").bind(accountId).first()) return response({ error: "Non è possibile eliminare un account amministrativo." }, 403);
          const now = new Date().toISOString();
          await env.DB.batch([
            env.DB.prepare("DELETE FROM nkg_withdrawal_reservations WHERE transaction_id IN (SELECT id FROM nkg_wallet_transactions WHERE account_id = ?)").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_admin_reviews WHERE transaction_id IN (SELECT id FROM nkg_wallet_transactions WHERE account_id = ?)").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_rental_settlements WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_server_wallet_transactions WHERE order_id IN (SELECT id FROM nkg_managed_orders WHERE account_id = ?)").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_server_runtime WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_server_accruals WHERE order_id IN (SELECT id FROM nkg_managed_orders WHERE account_id = ?)").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_server_wallets WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_managed_orders WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_account_servers WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_test_yield_state WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_chain_verification_checks WHERE user_id = ?").bind(target.user_id),
            env.DB.prepare("DELETE FROM nkg_account_locations WHERE account_id = ? AND user_id = ?").bind(accountId, target.user_id),
            env.DB.prepare("DELETE FROM nkg_wallet_transactions WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_token_transactions WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_daily_checkins WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_referral_rewards WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_token_wallets WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_platform_wallets WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_wallets WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_auth_sessions WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_support_messages WHERE account_id = ?").bind(accountId),
            env.DB.prepare("DELETE FROM nkg_invite_codes WHERE user_id = ?").bind(target.user_id),
            env.DB.prepare("DELETE FROM nkg_referrals WHERE invitee_user_id = ? OR inviter_user_id = ?").bind(target.user_id, target.user_id),
            env.DB.prepare("DELETE FROM nkg_public_account_ids WHERE account_id = ? AND user_id = ?").bind(accountId, target.user_id),
            env.DB.prepare("DELETE FROM nkg_auth_accounts WHERE account_id = ?").bind(accountId),
          ]);
          return response({ ok: true, deletedAt: now });
        }
      }
      const adminServerMatch = path.match(/^\/api\/admin\/servers\/([a-f0-9-]{36})$/i);
      if (adminServerMatch && method === "PATCH") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        const orderId = adminServerMatch[1], balanceCents = Math.round(Number(body.balanceUsdt) * 100);
        if (!Number.isSafeInteger(balanceCents) || balanceCents < 0 || balanceCents > 100000000000) return response({ error: "Saldo server non valido." }, 400);
        const order = await env.DB.prepare("SELECT id, user_id, account_id, status FROM nkg_managed_orders WHERE id = ?").bind(orderId).first();
        if (!order) return response({ error: "Server non trovato." }, 404);
        if (order.status === "rejected") return response({ error: "Un ordine rifiutato non ha saldo operativo modificabile." }, 409);
        await billActiveServers(env, order.user_id, order.account_id);
        const current = await env.DB.prepare("SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ?").bind(orderId).first();
        if (!current) return response({ error: "Saldo server non trovato." }, 404);
        const delta = balanceCents - Number(current.balance_cents || 0), now = new Date().toISOString();
        const statements = [env.DB.prepare("UPDATE nkg_server_wallets SET balance_cents = ?, updated_at = ? WHERE order_id = ?").bind(balanceCents, now, orderId)];
        if (delta) statements.push(env.DB.prepare("INSERT INTO nkg_server_wallet_transactions (id, order_id, user_id, kind, amount_cents, status, created_at) VALUES (?, ?, ?, 'admin_adjustment', ?, 'settled', ?)").bind(crypto.randomUUID(), orderId, order.user_id, delta, now));
        if (balanceCents === 0 && order.status === "active") {
          statements.push(env.DB.prepare("UPDATE nkg_server_runtime SET state = 'paused_balance', last_billed_at = ? WHERE order_id = ? AND state = 'active'").bind(now, orderId));
          statements.push(env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id = ? AND status = 'active'").bind(orderId));
        }
        await env.DB.batch(statements);
        let autoActivated = false;
        if (order.status === "pending_admin") {
          const automation = await env.DB.prepare("SELECT auto_server_activation, updated_by FROM nkg_admin_automations WHERE setting_id = 'global'").first();
          if (Number(automation?.auto_server_activation || 0) === 1) {
            await ensureModeSettings(env);
            autoActivated = await autoActivateServerOrder(env, orderId, automation.updated_by);
          }
        }
        return response({ ok: true, balanceCents, autoActivated });
      }

      if (path === "/api/admin/kyc" && method === "GET") {
        const { results } = await env.DB.prepare("SELECT k.account_id, k.user_id, a.email, a.display_name, k.status, k.created_at, k.reviewed_at FROM nkg_kyc_requests k LEFT JOIN nkg_auth_accounts a ON a.account_id = k.account_id ORDER BY CASE WHEN k.status = 'pending' THEN 0 ELSE 1 END, k.created_at DESC LIMIT 200").all();
        return response(results || []);
      }
      const kycReviewMatch = path.match(/^\/api\/admin\/kyc\/([a-f0-9-]{36})$/i);
      if (kycReviewMatch && method === "GET") {
        const accountId = kycReviewMatch[1];
        const details = await env.DB.prepare("SELECT k.status, k.created_at, a.display_name, a.email, d.first_name, d.last_name, d.birth_date, d.nationality, d.document_type, d.document_number FROM nkg_kyc_requests k JOIN nkg_kyc_details d ON d.account_id = k.account_id JOIN nkg_auth_accounts a ON a.account_id = k.account_id WHERE k.account_id = ? AND k.status = 'pending'").bind(accountId).first();
        if (!details) return response({ error: "Richiesta KYC non disponibile." }, 404);
        const { results } = await env.DB.prepare("SELECT document_kind, chunk_index, content FROM nkg_kyc_documents WHERE account_id = ? ORDER BY document_kind, chunk_index").bind(accountId).all();
        const images = {};
        for (const kind of ["front", "back", "selfie"]) images[kind] = encodeKycImage((results || []).filter(row => row.document_kind === kind).map(row => row.content));
        return response({ ...details, images });
      }
      if (kycReviewMatch && method === "PATCH") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Decisione non valida." }, 400); }
        const action = String(body.action || ""), status = action === "verify" ? "verified" : action === "reject" ? "rejected" : "";
        const now = new Date().toISOString(), accountId = kycReviewMatch[1];
        if (action === "allow_resubmission") {
          const reopened = await env.DB.prepare("UPDATE nkg_kyc_requests SET status = 'resubmission_allowed', reviewed_at = ?, reviewed_by = ? WHERE account_id = ? AND status = 'verified'").bind(now, visitorId, accountId).run();
          if (!reopened?.meta?.changes) return response({ error: "Eccezione non applicabile: l’account non risulta verificato." }, 409);
          return response({ ok: true, status: "resubmission_allowed" });
        }
        if (!status) return response({ error: "Decisione KYC non valida." }, 400);
        const result = await env.DB.batch([
          env.DB.prepare("UPDATE nkg_kyc_requests SET status = ?, reviewed_at = ?, reviewed_by = ? WHERE account_id = ? AND status = 'pending'").bind(status, now, visitorId, accountId),
          env.DB.prepare("DELETE FROM nkg_kyc_documents WHERE account_id = ? AND EXISTS (SELECT 1 FROM nkg_kyc_requests WHERE account_id = ? AND status = ? AND reviewed_at = ?)").bind(accountId, accountId, status, now),
          env.DB.prepare("DELETE FROM nkg_kyc_details WHERE account_id = ? AND EXISTS (SELECT 1 FROM nkg_kyc_requests WHERE account_id = ? AND status = ? AND reviewed_at = ?)").bind(accountId, accountId, status, now),
        ]);
        if (!result?.[0]?.meta?.changes) return response({ error: "Richiesta non trovata o già revisionata." }, 409);
        return response({ ok: true, status });
      }
      if (path === "/api/admin/automation" && (method === "GET" || method === "POST")) {
        await env.DB.prepare("INSERT OR IGNORE INTO nkg_admin_automations (setting_id, auto_server_activation, auto_chain_verification, updated_by, updated_at) VALUES ('global', 0, 0, '', ?)").bind(new Date().toISOString()).run();
        if (method === "POST") {
          let body;
          try { body = await request.json(); } catch { return response({ error: "Impostazioni non valide." }, 400); }
          const current = await env.DB.prepare("SELECT auto_server_activation, auto_chain_verification FROM nkg_admin_automations WHERE setting_id = 'global'").first();
          const serverOn = typeof body.autoServerActivation === "boolean" ? body.autoServerActivation : Number(current?.auto_server_activation || 0) === 1;
          const chainOn = typeof body.autoChainVerification === "boolean" ? body.autoChainVerification : Number(current?.auto_chain_verification || 0) === 1;
          const now = new Date().toISOString();
          await env.DB.prepare("UPDATE nkg_admin_automations SET auto_server_activation = ?, auto_chain_verification = ?, updated_by = ?, updated_at = ? WHERE setting_id = 'global'").bind(serverOn ? 1 : 0, chainOn ? 1 : 0, visitorId, now).run();
          let activated = 0;
          if (serverOn) {
            await ensureModeSettings(env);
            const { results } = await env.DB.prepare("SELECT id FROM nkg_managed_orders WHERE status = 'pending_admin' AND sandbox = 0 ORDER BY created_at ASC LIMIT 8").all();
            for (const row of results || []) if (await autoActivateServerOrder(env, row.id, visitorId)) activated++;
          }
          return response({ autoServerActivation: serverOn, autoChainVerification: chainOn, activated });
        }
        const row = await env.DB.prepare("SELECT auto_server_activation, auto_chain_verification, updated_at FROM nkg_admin_automations WHERE setting_id = 'global'").first();
        return response({ autoServerActivation: Number(row?.auto_server_activation || 0) === 1, autoChainVerification: Number(row?.auto_chain_verification || 0) === 1, updatedAt: row?.updated_at || null });
      }
      if (path === "/api/admin/requests" && method === "GET") {
        const kind = url.searchParams.get("kind");
        if (!["deposit", "withdrawal"].includes(kind)) return response({ error: "Tipo di richiesta non valido." }, 400);
        if (kind === "deposit") await verifyPendingDeposits(env);
        const { results } = await env.DB.prepare("SELECT t.id, t.user_id, t.account_id, a.email, a.display_name, t.kind, t.amount_cents, t.network, t.reference, t.destination, t.status, t.created_at FROM nkg_wallet_transactions t LEFT JOIN nkg_auth_accounts a ON a.account_id = t.account_id WHERE t.kind = ? AND t.sandbox = 0 ORDER BY t.created_at DESC LIMIT 100").bind(kind).all();
        return response(results || []);
      }

      const reviewMatch = path.match(/^\/api\/admin\/requests\/([a-f0-9-]{36})$/i);
      if (reviewMatch && method === "PATCH") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        const action = String(body.action || "");
        if (!["approve", "reject"].includes(action)) return response({ error: "Decisione non valida." }, 400);
        const transactionId = reviewMatch[1], now = new Date().toISOString();
        const { results } = await env.DB.prepare("SELECT id, user_id, account_id, kind, status FROM nkg_wallet_transactions WHERE id = ? AND kind IN ('deposit','withdrawal')").bind(transactionId).all();
        const tx = results?.[0];
        if (!tx) return response({ error: "Richiesta non trovata." }, 404);
        const expected = tx.kind === "deposit" ? tx.status : "pending_review";
        if ((tx.kind === "deposit" && !["pending_verification", "chain_verified"].includes(tx.status)) || (tx.kind === "withdrawal" && tx.status !== "pending_review")) return response({ error: "La richiesta è già stata revisionata." }, 409);
        await ensurePlatformWallet(env, tx.user_id, tx.account_id);
        const nextStatus = action === "approve" ? "approved" : "rejected";
        const result = await env.DB.batch([
          env.DB.prepare("INSERT OR IGNORE INTO nkg_admin_reviews (transaction_id, user_id, action, created_at, applied) SELECT ?, ?, ?, ?, 0 WHERE EXISTS (SELECT 1 FROM nkg_wallet_transactions WHERE id = ? AND status = ?)").bind(transactionId, visitorId, action, now, transactionId, expected),
          env.DB.prepare("UPDATE nkg_wallet_transactions SET status = ? WHERE id = ? AND status = ?").bind(nextStatus, transactionId, expected),
          env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents + (SELECT ABS(t.amount_cents) FROM nkg_wallet_transactions t JOIN nkg_admin_reviews r ON r.transaction_id = t.id WHERE t.id = ? AND t.kind = 'deposit' AND r.action = 'approve' AND r.applied = 0), updated_at = ? WHERE user_id = (SELECT user_id FROM nkg_wallet_transactions WHERE id = ?) AND account_id = (SELECT account_id FROM nkg_wallet_transactions WHERE id = ?) AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND applied = 0 AND action = 'approve') AND EXISTS (SELECT 1 FROM nkg_wallet_transactions WHERE id = ? AND kind = 'deposit')").bind(transactionId, now, transactionId, transactionId, transactionId, transactionId),
          env.DB.prepare("UPDATE nkg_platform_wallets SET earnings_cents = earnings_cents + (SELECT ABS(t.amount_cents) FROM nkg_wallet_transactions t JOIN nkg_withdrawal_reservations w ON w.transaction_id = t.id JOIN nkg_admin_reviews r ON r.transaction_id = t.id WHERE t.id = ? AND t.kind = 'withdrawal' AND r.action = 'reject' AND r.applied = 0 AND w.refunded = 0), updated_at = ? WHERE user_id = (SELECT user_id FROM nkg_wallet_transactions WHERE id = ?) AND account_id = (SELECT account_id FROM nkg_wallet_transactions WHERE id = ?) AND EXISTS (SELECT 1 FROM nkg_withdrawal_reservations w JOIN nkg_admin_reviews r ON r.transaction_id = w.transaction_id WHERE w.transaction_id = ? AND w.refunded = 0 AND r.applied = 0 AND r.action = 'reject')").bind(transactionId, now, transactionId, transactionId, transactionId),
          env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, status, sandbox, created_at) SELECT ?, t.user_id, t.account_id, 'withdrawal_refund', ABS(t.amount_cents), 'settled', 0, ? FROM nkg_wallet_transactions t JOIN nkg_withdrawal_reservations w ON w.transaction_id = t.id JOIN nkg_admin_reviews r ON r.transaction_id = t.id WHERE t.id = ? AND w.refunded = 0 AND r.applied = 0 AND r.action = 'reject'").bind(crypto.randomUUID(), now, transactionId),
          env.DB.prepare("UPDATE nkg_withdrawal_reservations SET refunded = 1 WHERE transaction_id = ? AND refunded = 0 AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND applied = 0 AND action = 'reject')").bind(transactionId, transactionId),
          env.DB.prepare("INSERT OR IGNORE INTO nkg_referral_rewards (deposit_id, user_id, account_id, invitee_user_id, tier, token_amount, created_at) SELECT t.id, direct.inviter_user_id, rewarder.account_id, t.user_id, 1, CAST(t.amount_cents / 50 AS INTEGER), ? FROM nkg_wallet_transactions t JOIN nkg_referrals direct ON direct.invitee_user_id = t.user_id JOIN nkg_auth_accounts rewarder ON rewarder.user_id = direct.inviter_user_id JOIN nkg_admin_reviews review ON review.transaction_id = t.id AND review.action = 'approve' AND review.applied = 0 WHERE t.id = ? AND t.kind = 'deposit' AND t.sandbox = 0 AND t.status = 'approved' AND CAST(t.amount_cents / 50 AS INTEGER) > 0 AND NOT EXISTS (SELECT 1 FROM nkg_wallet_transactions prior WHERE prior.user_id = t.user_id AND prior.kind = 'deposit' AND prior.status = 'approved' AND prior.id <> t.id) UNION ALL SELECT t.id, second.inviter_user_id, rewarder.account_id, t.user_id, 2, CAST(t.amount_cents / 100 AS INTEGER), ? FROM nkg_wallet_transactions t JOIN nkg_referrals direct ON direct.invitee_user_id = t.user_id JOIN nkg_referrals second ON second.invitee_user_id = direct.inviter_user_id JOIN nkg_auth_accounts rewarder ON rewarder.user_id = second.inviter_user_id JOIN nkg_admin_reviews review ON review.transaction_id = t.id AND review.action = 'approve' AND review.applied = 0 WHERE t.id = ? AND t.kind = 'deposit' AND t.sandbox = 0 AND t.status = 'approved' AND CAST(t.amount_cents / 100 AS INTEGER) > 0 AND NOT EXISTS (SELECT 1 FROM nkg_wallet_transactions prior WHERE prior.user_id = t.user_id AND prior.kind = 'deposit' AND prior.status = 'approved' AND prior.id <> t.id)").bind(now, transactionId, now, transactionId),
          env.DB.prepare("INSERT OR IGNORE INTO nkg_token_transactions (id, user_id, account_id, kind, amount_tokens, reference, created_at) SELECT 'ref:' || deposit_id || ':' || user_id, user_id, account_id, 'referral_commission', token_amount, deposit_id, created_at FROM nkg_referral_rewards WHERE deposit_id = ? AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'approve' AND applied = 0)").bind(transactionId, transactionId),
          env.DB.prepare("INSERT INTO nkg_token_wallets (user_id, account_id, balance_tokens, updated_at) SELECT user_id, account_id, SUM(token_amount), ? FROM nkg_referral_rewards WHERE deposit_id = ? AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'approve' AND applied = 0) GROUP BY user_id, account_id ON CONFLICT(user_id) DO UPDATE SET balance_tokens = nkg_token_wallets.balance_tokens + excluded.balance_tokens, updated_at = excluded.updated_at").bind(now, transactionId, transactionId),
          env.DB.prepare("UPDATE nkg_admin_reviews SET applied = 1 WHERE transaction_id = ? AND applied = 0").bind(transactionId),
        ]);
        if (!result?.[0]?.meta?.changes) return response({ error: "La richiesta è già stata revisionata." }, 409);
        return response({ ok: true, status: nextStatus, balanceChanged: (tx.kind === "deposit" && action === "approve") || (tx.kind === "withdrawal" && action === "reject") });
      }
      if (path === "/api/admin/deposit-addresses" && method === "GET") {
        const { results } = await env.DB.prepare("SELECT network, address, updated_at FROM nkg_wallet_deposit_addresses ORDER BY network").all();
        return response(results || []);
      }
      if (path === "/api/admin/deposit-addresses" && method === "POST") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        const network = String(body.network || "").toUpperCase(), address = String(body.address || "").trim();
        const valid = network === "BNB" ? /^0x[a-f0-9]{40}$/i.test(address) : network === "TRC20" ? /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address) : false;
        if (!valid) return response({ error: "Indirizzo non valido per la rete selezionata." }, 400);
        await env.DB.prepare("INSERT INTO nkg_wallet_deposit_addresses (network, address, updated_at) VALUES (?, ?, ?) ON CONFLICT(network) DO UPDATE SET address = excluded.address, updated_at = excluded.updated_at").bind(network, address, new Date().toISOString()).run();
        return response({ ok: true, network, address });
      }

      if (path === "/api/admin/orders" && method === "GET") {
        await ensureModeSettings(env);
        const { results } = await env.DB.prepare("SELECT o.id AS order_id, o.user_id, o.account_id, a.email, a.display_name, o.server_id, o.price_cents, o.status, o.created_at, rt.mode AS purchase_mode, rt.monthly_cents AS rentalMonthlyCents, r.state AS runtime_state, r.total_seconds, COALESCE(op.hourly_cents,mp.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units) AS hourly_units, (op.order_id IS NOT NULL) AS rate_override, w.balance_cents AS server_balance_cents FROM nkg_managed_orders o LEFT JOIN nkg_auth_accounts a ON a.account_id = o.account_id LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=o.server_id AND mp.mode=CASE WHEN EXISTS (SELECT 1 FROM nkg_rental_terms rtMode WHERE rtMode.order_id=o.id AND rtMode.mode='monthly') THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE o.status IN ('pending_admin','active','paused') ORDER BY o.created_at DESC LIMIT 100").all();
        return response((results || []).map(row => ({ ...row, hourlyUsdt: resolveHourlyRateUnits(row) ? formatHourlyRate(resolveHourlyRateUnits(row)) : null })));
      }

      if (path === "/api/admin/rates" && method === "GET") {
        await ensureModeSettings(env);
        const mode = url.searchParams.get("mode") === "monthly" ? "monthly" : "purchased";
        const [rateRows, priceRows] = await Promise.all([
          env.DB.prepare("SELECT server_id,hourly_cents,hourly_units,monthly_cents,updated_at FROM nkg_mode_operating_rates WHERE mode=?").bind(mode).all(),
          env.DB.prepare("SELECT server_id,price_cents FROM nkg_mode_catalog_prices WHERE mode=?").bind(mode).all(),
        ]);
        const rates=new Map((rateRows?.results||[]).map(row=>[row.server_id,row])), prices=new Map((priceRows?.results||[]).map(row=>[row.server_id,Number(row.price_cents)]));
        return response(CATALOG.map(product=>{const row=rates.get(product.id),price=prices.get(product.id)??(mode==="monthly"?Math.round(product.priceCents*.05):product.priceCents),units=row?.hourly_units||null,hourly=units?formatHourlyRate(units):Number(row?.hourly_cents)>0?formatHourlyRate(legacyRateUnits(row.hourly_cents)):null,operatingMonthly=Number(row?.monthly_cents)|| (hourly?Math.round(Number(hourly)*72000):0);return {server_id:product.id,mode,priceCents:price,purchasePriceCents:prices.get(product.id)??product.priceCents,purchaseUsdt:((prices.get(product.id)??product.priceCents)/100).toFixed(2),rentalCents:price,rentalUsdt:(price/100).toFixed(2),hourly_cents:row?.hourly_cents??0,hourly_units:units,hourlyUsdt:hourly,monthly_cents:operatingMonthly,monthlyUsdt:(operatingMonthly/100).toFixed(2),operatingMonthlyCents:operatingMonthly,updated_at:row?.updated_at||null};}));
      }
      if (path === "/api/admin/rates" && method === "POST") {
        let body; try { body=await request.json(); } catch { return response({error:"Richiesta non valida."},400); }
        await ensureModeSettings(env);
        const mode=body.mode==="monthly"?"monthly":"purchased", scope=String(body.scope||(body.serverId?"model":"")),target=String(body.target||body.serverId||""),now=new Date().toISOString();
        const selected=scope==="model"?CATALOG.filter(item=>item.id===target):scope==="group"?CATALOG.filter(item=>item.group===target):[];
        if(body.rentalUsdt!=null){
          if(mode!=="monthly")return response({error:"Il canone può essere modificato solo nella categoria server noleggiati."},400);
          const cents=Math.round(Number(body.rentalUsdt)*100);if(!Number.isSafeInteger(cents)||cents<1||cents>100000000)return response({error:"Imposta un costo di noleggio mensile valido in USDT."},400);
          await billAllActiveServers(env);
          if(scope==="instance"){const order=await env.DB.prepare("SELECT o.server_id,rt.mode FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id=o.id WHERE o.id=? AND o.status IN ('pending_admin','active','paused')").bind(target).first();if(!order||order.mode!=="monthly")return response({error:"Seleziona un server noleggiato valido."},400);await env.DB.prepare("UPDATE nkg_rental_terms SET monthly_cents=? WHERE order_id=? AND mode='monthly'").bind(cents,target).run();return response({ok:true,updated:1,rentalCents:cents,rentalUsdt:(cents/100).toFixed(2),mode});}
          if(!selected.length||(scope==="group"&&!['entry','pro','enterprise'].includes(target)))return response({error:"Seleziona un modello o una fascia valida."},400);
          await env.DB.batch(selected.flatMap(item=>[env.DB.prepare("INSERT INTO nkg_mode_catalog_prices (mode,server_id,price_cents,updated_at) VALUES ('monthly',?,?,?) ON CONFLICT(mode,server_id) DO UPDATE SET price_cents=excluded.price_cents,updated_at=excluded.updated_at").bind(item.id,cents,now),env.DB.prepare("UPDATE nkg_rental_terms SET monthly_cents=? WHERE mode='monthly' AND order_id IN (SELECT id FROM nkg_managed_orders WHERE server_id=? AND status IN ('pending_admin','active','paused'))").bind(cents,item.id)]));return response({ok:true,updated:selected.length,rentalCents:cents,rentalUsdt:(cents/100).toFixed(2),mode});
        }
        if(body.purchaseUsdt!=null){
          if(mode!=="purchased")return response({error:"Il prezzo d’acquisto può essere modificato solo nella categoria server acquistati."},400);
          const cents=Math.round(Number(body.purchaseUsdt)*100);if(!Number.isSafeInteger(cents)||cents<1||cents>100000000)return response({error:"Imposta un prezzo d’acquisto valido in USDT."},400);
          if(!selected.length||(scope==="group"&&!['entry','pro','enterprise'].includes(target)))return response({error:"Seleziona un modello o una fascia valida."},400);
          await env.DB.batch(selected.map(item=>env.DB.prepare("INSERT INTO nkg_mode_catalog_prices (mode,server_id,price_cents,updated_at) VALUES ('purchased',?,?,?) ON CONFLICT(mode,server_id) DO UPDATE SET price_cents=excluded.price_cents,updated_at=excluded.updated_at").bind(item.id,cents,now)));
          return response({ok:true,updated:selected.length,purchaseCents:cents,purchaseUsdt:(cents/100).toFixed(2),mode});
        }
        if(body.monthlyUsdt!=null){
          const monthlyCents=Math.round(Number(body.monthlyUsdt)*100);if(!Number.isSafeInteger(monthlyCents)||monthlyCents<1||monthlyCents>100000000)return response({error:"Imposta un consumo operativo mensile valido in USDT."},400);
          if(scope==="instance"){
            if(!/^[a-f0-9-]{36}$/i.test(target))return response({error:"Seleziona un server singolo valido."},400);
            const order=await env.DB.prepare("SELECT o.id,o.server_id,rt.mode AS purchase_mode FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id=o.id WHERE o.id=? AND o.status IN ('pending_admin','active','paused')").bind(target).first();
            if(!order||(order.purchase_mode==="monthly"?"monthly":"purchased")!==mode)return response({error:"Il server selezionato non appartiene alla modalità scelta."},400);
            await billAllActiveServers(env);
            let units=BigInt(monthlyCents)*RATE_UNITS_PER_CENT/720n;if(units<1n)units=1n;const hourlyCents=minimumHourlyBalanceCents(units),u=units.toString();
            await env.DB.prepare("INSERT INTO nkg_server_order_rates (order_id,hourly_cents,hourly_units,updated_at) VALUES (?,?,?,?) ON CONFLICT(order_id) DO UPDATE SET hourly_cents=excluded.hourly_cents,hourly_units=excluded.hourly_units,updated_at=excluded.updated_at").bind(target,hourlyCents,u,now).run();
            return response({ok:true,mode,scope,target,updated:1,monthlyCents,monthlyUsdt:(monthlyCents/100).toFixed(2),hourlyUsdt:formatHourlyRate(u)});
          }
          if(!selected.length||(scope==="group"&&!['entry','pro','enterprise'].includes(target)))return response({error:"Seleziona un modello o una fascia valida."},400);
          await billAllActiveServers(env);
          let units=BigInt(monthlyCents)*RATE_UNITS_PER_CENT/720n;if(units<1n)units=1n;const hourlyCents=minimumHourlyBalanceCents(units),u=units.toString();
          await env.DB.batch(selected.map(item=>env.DB.prepare("INSERT INTO nkg_mode_operating_rates (mode,server_id,hourly_cents,hourly_units,monthly_cents,updated_at) VALUES (?,?,?,?,?,?) ON CONFLICT(mode,server_id) DO UPDATE SET hourly_cents=excluded.hourly_cents,hourly_units=excluded.hourly_units,monthly_cents=excluded.monthly_cents,updated_at=excluded.updated_at").bind(mode,item.id,hourlyCents,u,monthlyCents,now)));
          return response({ok:true,mode,scope,target,updated:selected.length,monthlyCents,monthlyUsdt:(monthlyCents/100).toFixed(2),hourlyUsdt:formatHourlyRate(u),formula:"USDT/30 giorni/24 ore"});
        }
        if(body.sync===true){
          await billAllActiveServers(env);const {results}=await env.DB.prepare("SELECT server_id,monthly_cents FROM nkg_mode_operating_rates WHERE mode=?").bind(mode).all();const monthly=new Map((results||[]).map(row=>[row.server_id,Number(row.monthly_cents)])),updates=[];
          for(const product of CATALOG){const cents=monthly.get(product.id)||Math.round(product.priceCents*.05);let units=BigInt(cents)*RATE_UNITS_PER_CENT/720n;if(units<1n)units=1n;if(units>1000000n*RATE_UNIT_SCALE)return response({error:"La tariffa calcolata supera il limite consentito."},400);updates.push({product,cents,units:units.toString(),hourlyCents:minimumHourlyBalanceCents(units)});}
          await env.DB.batch(updates.map(x=>env.DB.prepare("INSERT INTO nkg_mode_operating_rates (mode,server_id,hourly_cents,hourly_units,monthly_cents,updated_at) VALUES (?,?,?,?,?,?) ON CONFLICT(mode,server_id) DO UPDATE SET hourly_cents=excluded.hourly_cents,hourly_units=excluded.hourly_units,monthly_cents=excluded.monthly_cents,updated_at=excluded.updated_at").bind(mode,x.product.id,x.hourlyCents,x.units,x.cents,now)));
          return response({ok:true,mode,updated:updates.length,formula:"saldo operativo mensile / 720 ore",rates:updates.map(x=>({server_id:x.product.id,monthlyUsdt:(x.cents/100).toFixed(2),hourlyUsdt:formatHourlyRate(x.units)}))});
        }
        const hourlyUnits=parseHourlyRateUnits(body.hourlyUsdt);
        if(body.clear===true){if(scope!=="instance"||! /^[a-f0-9-]{36}$/i.test(target))return response({error:"Seleziona un server singolo valido."},400);const order=await env.DB.prepare("SELECT id FROM nkg_managed_orders WHERE id=? AND status IN ('pending_admin','active','paused')").bind(target).first();if(!order)return response({error:"Server singolo non trovato o non modificabile."},404);await billAllActiveServers(env);const removed=await env.DB.prepare("DELETE FROM nkg_server_order_rates WHERE order_id=?").bind(target).run();return response({ok:true,cleared:Boolean(removed.meta?.changes),mode,scope,target});}
        if(!hourlyUnits)return response({error:"Imposta un costo operativo valido in USDT/ora, con massimo 10 cifre decimali."},400);
        const hourlyCents=minimumHourlyBalanceCents(hourlyUnits);
        if(scope==="instance"){if(!/^[a-f0-9-]{36}$/i.test(target))return response({error:"Seleziona un server singolo valido."},400);const order=await env.DB.prepare("SELECT id FROM nkg_managed_orders WHERE id=? AND status IN ('pending_admin','active','paused')").bind(target).first();if(!order)return response({error:"Server singolo non trovato o non modificabile."},404);await billAllActiveServers(env);await env.DB.prepare("INSERT INTO nkg_server_order_rates (order_id,hourly_cents,hourly_units,updated_at) VALUES (?,?,?,?) ON CONFLICT(order_id) DO UPDATE SET hourly_cents=excluded.hourly_cents,hourly_units=excluded.hourly_units,updated_at=excluded.updated_at").bind(target,hourlyCents,hourlyUnits,now).run();return response({ok:true,mode,scope,target,hourlyCents,hourlyUsdt:formatHourlyRate(hourlyUnits)});}
        if(!selected.length||(scope==="group"&&!['entry','pro','enterprise'].includes(target)))return response({error:"Seleziona una fascia o un modello valido."},400);
        await billAllActiveServers(env);await env.DB.batch(selected.map(item=>env.DB.prepare("INSERT INTO nkg_mode_operating_rates (mode,server_id,hourly_cents,hourly_units,monthly_cents,updated_at) VALUES (?,?,?,?,?,?) ON CONFLICT(mode,server_id) DO UPDATE SET hourly_cents=excluded.hourly_cents,hourly_units=excluded.hourly_units,updated_at=excluded.updated_at").bind(mode,item.id,hourlyCents,hourlyUnits,Math.round(Number(hourlyUnits)/Number(RATE_UNITS_PER_CENT)*720),now)));
        return response({ok:true,mode,scope,target,updated:selected.length,hourlyCents,hourlyUsdt:formatHourlyRate(hourlyUnits)});
      }

      if (path === "/api/admin/server-management" && method === "GET") {
        await ensureModeSettings(env);
        const { results } = await env.DB.prepare("SELECT o.id AS order_id, o.user_id, o.account_id, a.email, a.display_name, o.server_id, o.price_cents, o.status, o.created_at, rt.mode AS purchase_mode, rt.monthly_cents AS rentalMonthlyCents, r.state AS runtime_state, r.total_seconds, COALESCE(op.hourly_cents,mp.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units) AS hourly_units, (op.order_id IS NOT NULL) AS rate_override, w.balance_cents AS server_balance_cents FROM nkg_managed_orders o LEFT JOIN nkg_auth_accounts a ON a.account_id = o.account_id LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=o.server_id AND mp.mode=CASE WHEN EXISTS (SELECT 1 FROM nkg_rental_terms rtMode WHERE rtMode.order_id=o.id AND rtMode.mode='monthly') THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE o.status IN ('pending_admin','active','paused') ORDER BY o.created_at DESC LIMIT 500").all();
        return response((results || []).map(row => { const units=resolveHourlyRateUnits(row); return { ...row, hourlyUsdt: units ? formatHourlyRate(units) : null, monthlyUsdt: units ? (Number(units)/Number(RATE_UNIT_SCALE)*720).toFixed(2) : "0.00" }; }));
      }

      if (path === "/api/admin/server-management" && method === "POST") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        const action = String(body.action || ""), scope = String(body.scope || ""), target = String(body.target || ""), purchaseMode = String(body.purchaseMode || "");
        if (!["","purchased","monthly"].includes(purchaseMode)) return response({ error: "Modalità server non valida." }, 400);
        if (!["pause","resume"].includes(action) || !["instance","group","model"].includes(scope)) return response({ error: "Azione o ambito non valido." }, 400);
        let filter, values;
        if (scope === "instance") {
          if (!/^[a-f0-9-]{36}$/i.test(target)) return response({ error: "Seleziona un server valido." }, 400);
          filter = "o.id = ?"; values = [target];
        } else {
          const products = scope === "group" ? CATALOG.filter(item => item.group === target) : CATALOG.filter(item => item.id === target);
          if (!products.length || (scope === "group" && !["entry","pro","enterprise"].includes(target))) return response({ error: "Seleziona una fascia o un modello valido." }, 400);
          filter = "o.server_id IN (" + products.map(() => "?").join(",") + ")"; values = products.map(item => item.id);
        }
        const modeFilter = purchaseMode === "monthly" ? " AND rt.mode = 'monthly'" : purchaseMode === "purchased" ? " AND COALESCE(rt.mode,'permanent') != 'monthly'" : "";
        await billAllActiveServers(env);
        if (action === "pause") {
          const { results } = await env.DB.prepare("SELECT o.id FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id WHERE " + filter + modeFilter + " AND o.status = 'active' ORDER BY o.created_at DESC LIMIT 1000").bind(...values).all();
          const ids = (results || []).map(row => row.id);
          if (!ids.length) return response({ error: "Nessun server attivo corrisponde alla selezione." }, 409);
          const marks = ids.map(() => "?").join(","), now = new Date().toISOString();
          await env.DB.batch([
            env.DB.prepare("UPDATE nkg_server_runtime SET state = 'paused', last_billed_at = ? WHERE order_id IN (" + marks + ") AND state = 'active'").bind(now, ...ids),
            env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id IN (" + marks + ") AND status = 'active'").bind(...ids),
          ]);
          return response({ ok: true, action, affected: ids.length });
        }
        const { results } = await env.DB.prepare("SELECT o.id, COALESCE(op.hourly_cents,mp.hourly_cents) AS hourly_cents, w.balance_cents, r.state FROM nkg_managed_orders o LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=o.server_id AND mp.mode=CASE WHEN rt.mode='monthly' THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE " + filter + modeFilter + " AND o.status = 'paused' ORDER BY o.created_at DESC LIMIT 1000").bind(...values).all();
        const paused = results || [], eligible = paused.filter(row => Number(row.hourly_cents || 0) > 0 && Number(row.balance_cents || 0) >= Number(row.hourly_cents || 0)).map(row => row.id);
        if (!eligible.length) return response({ error: paused.length ? "Saldo operativo insufficiente: ogni server deve coprire almeno un’ora." : "Nessun server in pausa corrisponde alla selezione." }, 409);
        const marks = eligible.map(() => "?").join(","), now = new Date().toISOString();
        await env.DB.batch([
          env.DB.prepare("UPDATE nkg_server_runtime SET state = 'active', last_billed_at = ? WHERE order_id IN (" + marks + ") AND state IN ('paused','paused_balance')").bind(now, ...eligible),
          env.DB.prepare("UPDATE nkg_managed_orders SET status = 'active' WHERE id IN (" + marks + ") AND status = 'paused'").bind(...eligible),
        ]);
        return response({ ok: true, action, affected: eligible.length, skipped: paused.length - eligible.length });
      }

      const orderMatch = path.match(/^\/api\/admin\/orders\/([a-f0-9-]{36})$/i);
      if (orderMatch && method === "PATCH") {
        let body;
        try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
        const action = String(body.action || ""), orderId = orderMatch[1], now = new Date().toISOString();
        if (!["approve", "reject", "pause", "resume"].includes(action)) return response({ error: "Azione non valida." }, 400);
        const order = await env.DB.prepare("SELECT o.id, o.user_id, o.account_id, o.server_id, o.price_cents, o.status, CASE WHEN rt.mode = 'monthly' THEN rt.monthly_cents ELSE o.price_cents END AS paid_cents, CASE WHEN rt.mode = 'monthly' THEN 0 ELSE ROUND(o.price_cents * 0.05) END AS included_energy_cents, rt.mode AS purchase_mode FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id WHERE o.id = ?").bind(orderId).first();
        if (!order) return response({ error: "Ordine non trovato." }, 404);
        if (action === "approve" || action === "reject") {
          if (order.status !== "pending_admin") return response({ error: "Ordine già revisionato." }, 409);
          if (action === "approve") {
            await ensureModeSettings(env);
            const rate = await env.DB.prepare("SELECT COALESCE(NULLIF(op.hourly_cents,0), NULLIF(mp.hourly_cents,0), NULLIF(r.hourly_cents,0)) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units,p.hourly_units) AS hourly_units FROM (SELECT ? AS server_id) s LEFT JOIN nkg_operating_rates r ON r.server_id=s.server_id LEFT JOIN nkg_operating_rate_precision p ON p.server_id=s.server_id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=s.server_id AND mp.mode=? LEFT JOIN nkg_server_order_rates op ON op.order_id=?").bind(order.server_id, order.purchase_mode === "monthly" ? "monthly" : "purchased", orderId).first();
            const wallet = await env.DB.prepare("SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ? AND user_id = ? AND account_id = ?").bind(orderId, order.user_id, order.account_id).first();
            const hourlyUnits = resolveHourlyRateUnits(rate), minimumHourlyCents = Number(rate?.hourly_cents || 0) || (hourlyUnits ? minimumHourlyBalanceCents(hourlyUnits) : 0);
            if (!hourlyUnits || !minimumHourlyCents) return response({ error: "Definisci prima il costo operativo USDT/ora per questo server." }, 409);
            if (Number(wallet?.balance_cents || 0) < minimumHourlyCents) return response({ error: "Il saldo dedicato a questo server deve coprire almeno un’ora operativa." }, 409);
            const claimId = "order:" + orderId;
            const results = await env.DB.batch([
              env.DB.prepare("INSERT OR IGNORE INTO nkg_admin_reviews (transaction_id, user_id, action, created_at, applied) SELECT ?, ?, 'approve', ?, 0 WHERE EXISTS (SELECT 1 FROM nkg_managed_orders WHERE id = ? AND status = 'pending_admin')").bind(claimId, visitorId, now, orderId),
              env.DB.prepare("UPDATE nkg_managed_orders SET status = 'active' WHERE id = ? AND status = 'pending_admin'").bind(orderId),
              env.DB.prepare("UPDATE nkg_rental_terms SET next_due_at = ? WHERE order_id = ? AND mode = 'monthly' AND next_due_at IS NULL").bind(new Date(Date.now() + 30 * 86400000).toISOString(), orderId),
              env.DB.prepare("INSERT OR IGNORE INTO nkg_server_runtime (order_id, user_id, account_id, server_id, state, last_billed_at, total_seconds) SELECT id, user_id, account_id, server_id, 'active', ?, 0 FROM nkg_managed_orders WHERE id = ? AND status = 'active'").bind(now, orderId),
              env.DB.prepare("UPDATE nkg_wallet_transactions SET status = 'settled' WHERE reference = ? AND kind = 'server_purchase' AND status = 'pending_admin'").bind(orderId),
              env.DB.prepare("UPDATE nkg_admin_reviews SET applied = 1 WHERE transaction_id = ? AND applied = 0").bind(claimId),
            ]);
            if (!results?.[0]?.meta?.changes) return response({ error: "Ordine già revisionato." }, 409);
            return response({ ok: true, status: "active", message: "Server attivato. Il costo operativo viene addebitato dal saldo USDT." });
          }
          const claimId = "order:" + orderId;
          const refundId = crypto.randomUUID();
          const results = await env.DB.batch([
            env.DB.prepare("INSERT OR IGNORE INTO nkg_admin_reviews (transaction_id, user_id, action, created_at, applied) SELECT ?, ?, 'reject', ?, 0 WHERE EXISTS (SELECT 1 FROM nkg_managed_orders WHERE id = ? AND status = 'pending_admin')").bind(claimId, visitorId, now, orderId),
            env.DB.prepare("UPDATE nkg_managed_orders SET status = 'rejected' WHERE id = ? AND status = 'pending_admin'").bind(orderId),
            env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents + ? + COALESCE((SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ?), 0), updated_at = ? WHERE user_id = ? AND account_id = ? AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'reject' AND applied = 0)").bind(order.paid_cents - order.included_energy_cents, orderId, now, order.user_id, order.account_id, claimId),
            env.DB.prepare("UPDATE nkg_wallet_transactions SET status = 'rejected' WHERE reference = ? AND kind = 'server_purchase'").bind(orderId),
            env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, status, sandbox, created_at) SELECT ?, ?, ?, 'purchase_refund', ?, 'settled', 0, ? WHERE EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'reject' AND applied = 0)").bind(refundId, order.user_id, order.account_id, order.paid_cents - order.included_energy_cents, now, claimId),
            env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, reference, status, sandbox, created_at) SELECT ?, ?, ?, 'server_energy_refund', balance_cents, ?, 'settled', 0, ? FROM nkg_server_wallets WHERE order_id = ? AND balance_cents > 0 AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'reject' AND applied = 0)").bind(crypto.randomUUID(), order.user_id, order.account_id, orderId, now, orderId, claimId),
            env.DB.prepare("INSERT INTO nkg_server_wallet_transactions (id, order_id, user_id, kind, amount_cents, status, created_at) SELECT ?, ?, ?, 'server_energy_refund', -balance_cents, 'settled', ? FROM nkg_server_wallets WHERE order_id = ? AND balance_cents > 0 AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'reject' AND applied = 0)").bind(crypto.randomUUID(), orderId, order.user_id, now, orderId, claimId),
            env.DB.prepare("UPDATE nkg_server_wallets SET balance_cents = 0, updated_at = ? WHERE order_id = ? AND EXISTS (SELECT 1 FROM nkg_admin_reviews WHERE transaction_id = ? AND action = 'reject' AND applied = 0)").bind(now, orderId, claimId),
            env.DB.prepare("UPDATE nkg_admin_reviews SET applied = 1 WHERE transaction_id = ? AND applied = 0").bind(claimId),
          ]);
          if (!results?.[0]?.meta?.changes) return response({ error: "Ordine già revisionato." }, 409);
          return response({ ok: true, status: "rejected", refunded: true });
        }
        if (action === "pause") {
          if (order.status !== "active") return response({ error: "Puoi mettere in pausa solo un server attivo." }, 409);
          await billActiveServers(env, order.user_id, order.account_id);
          await env.DB.batch([
            env.DB.prepare("UPDATE nkg_server_runtime SET state = 'paused', last_billed_at = ? WHERE order_id = ? AND state = 'active'").bind(now, orderId),
            env.DB.prepare("UPDATE nkg_managed_orders SET status = 'paused' WHERE id = ? AND status = 'active'").bind(orderId),
          ]);
          return response({ ok: true, status: "paused" });
        }
        if (order.status !== "paused") return response({ error: "Puoi riavviare solo un server in pausa." }, 409);
        const [rate, wallet] = await Promise.all([
          env.DB.prepare("SELECT COALESCE(op.hourly_cents,r.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,p.hourly_units) AS hourly_units FROM nkg_operating_rates r LEFT JOIN nkg_operating_rate_precision p ON p.server_id = r.server_id LEFT JOIN nkg_server_order_rates op ON op.order_id = ? WHERE r.server_id = ?").bind(orderId, order.server_id).first(),
          env.DB.prepare("SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ? AND user_id = ? AND account_id = ?").bind(orderId, order.user_id, order.account_id).first(),
        ]);
        if (!rate?.hourly_cents || Number(wallet?.balance_cents || 0) < Number(rate.hourly_cents)) return response({ error: "Imposta il costo orario e ricarica il saldo dedicato almeno di un’ora." }, 409);
        await env.DB.batch([
          env.DB.prepare("UPDATE nkg_server_runtime SET state = 'active', last_billed_at = ? WHERE order_id = ? AND state = 'paused'").bind(now, orderId),
          env.DB.prepare("UPDATE nkg_managed_orders SET status = 'active' WHERE id = ? AND status = 'paused'").bind(orderId),
        ]);
        return response({ ok: true, status: "active" });
      }

      if (path === "/api/admin/rentals" && method === "POST") return response({ error: "I guadagni vengono accreditati automaticamente durante il funzionamento del server." }, 410);

      return response({ error: "Endpoint amministrativo non trovato." }, 404);
    }

    if (path === "/api/auth/webauthn/register-options" && method === "POST") {
      const account = await authorizedAccount(request, env);
      if (!account) return response({ error: "Accedi prima con Google o password per attivare l'accesso biometrico." }, 401);
      try {
        const { rpId } = webAuthnSite(request);
        const challenge = await webAuthnStartChallenge(env, account.account_id, "register");
        const existing = await env.DB.prepare("SELECT credential_id FROM nkg_webauthn_credentials WHERE account_id = ? LIMIT 20").bind(account.account_id).all();
        return response({ publicKey: {
          challenge,
          rp: { id: rpId, name: "Nukogpu" },
          user: { id: base64Url(new TextEncoder().encode(account.account_id)), name: account.email, displayName: account.display_name },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }],
          timeout: 60000,
          attestation: "none",
          authenticatorSelection: { authenticatorAttachment: "platform", residentKey: "required", requireResidentKey: true, userVerification: "required" },
          excludeCredentials: (existing.results || []).map(item => ({ type: "public-key", id: item.credential_id }))
        } });
      } catch { return response({ error: "Impossibile avviare l'accesso biometrico. Verifica la connessione HTTPS." }, 400); }
    }

    if (path === "/api/auth/webauthn/register" && method === "POST") {
      const account = await authorizedAccount(request, env);
      if (!account) return response({ error: "La sessione è scaduta. Accedi di nuovo." }, 401);
      let body;
      try { body = await request.json(); } catch { return response({ error: "Risposta biometrica non valida." }, 400); }
      try {
        const { origin, rpId } = webAuthnSite(request);
        const assertion = body?.response || {};
        if (body?.type !== "public-key" || typeof body.rawId !== "string" || body.rawId.length > 1400 || typeof assertion.clientDataJSON !== "string" || typeof assertion.attestationObject !== "string" || assertion.attestationObject.length > 24000) return response({ error: "Risposta biometrica non valida." }, 400);
        const rawId = decodeBase64Url(body.rawId);
        if (rawId.length < 16 || rawId.length > 1024 || body.id !== base64Url(rawId)) return response({ error: "ID credenziale non valido." }, 400);
        const client = await webAuthnClientData(assertion.clientDataJSON, "webauthn.create", origin);
        const pending = await env.DB.prepare("SELECT challenge FROM nkg_webauthn_challenges WHERE challenge = ? AND purpose = 'register' AND account_id = ? AND expires_at > ? AND consumed = 0")
          .bind(client.challenge, account.account_id, new Date().toISOString()).first();
        if (!pending) return response({ error: "Richiesta scaduta. Riprova ad attivare la biometria." }, 401);
        const attestationBytes = decodeBase64Url(assertion.attestationObject);
        if (attestationBytes.length > 18000) return response({ error: "Risposta biometrica troppo grande." }, 400);
        const attestation = webAuthnDecodeCbor(attestationBytes).value;
        if (!(attestation instanceof Map) || attestation.get("fmt") !== "none" || !(attestation.get("attStmt") instanceof Map) || attestation.get("attStmt").size !== 0 || !(attestation.get("authData") instanceof Uint8Array)) return response({ error: "Formato di registrazione biometrica non supportato." }, 400);
        const auth = await webAuthnAuthenticatorData(attestation.get("authData"), rpId);
        const publicJwk = webAuthnCoseJwk(auth.data, rawId);
        await crypto.subtle.importKey("jwk", publicJwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
        if (!await webAuthnConsumeChallenge(env, client.challenge, "register", account.account_id)) return response({ error: "Richiesta già usata o scaduta. Riprova." }, 409);
        try {
          await env.DB.prepare("INSERT INTO nkg_webauthn_credentials (credential_id, user_id, account_id, public_key, sign_count, created_at) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(body.id, account.user_id, account.account_id, JSON.stringify(publicJwk), auth.signCount, new Date().toISOString()).run();
        } catch (error) {
          if (String(error?.message || error).toLowerCase().includes("unique")) return response({ error: "Questa chiave biometrica è già registrata." }, 409);
          throw error;
        }
        return response({ ok: true });
      } catch { return response({ error: "Registrazione biometrica non riuscita. Riprova." }, 400); }
    }

    if (path === "/api/auth/webauthn/login-options" && method === "POST") {
      try {
        const available = await env.DB.prepare("SELECT credential_id FROM nkg_webauthn_credentials LIMIT 1").first();
        if (!available) return response({ error: "Nessun accesso biometrico registrato. Accedi con Google e attivalo nelle impostazioni." }, 404);
        const { rpId } = webAuthnSite(request);
        const challenge = await webAuthnStartChallenge(env, null, "login");
        return response({ publicKey: { challenge, rpId, timeout: 60000, userVerification: "required" } });
      } catch { return response({ error: "Accesso biometrico non disponibile. Verifica la connessione HTTPS." }, 400); }
    }

    if (path === "/api/auth/webauthn/login" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Risposta biometrica non valida." }, 400); }
      try {
        const { origin, rpId } = webAuthnSite(request);
        const assertion = body?.response || {};
        if (body?.type !== "public-key" || typeof body.rawId !== "string" || body.rawId.length > 1400 || typeof assertion.clientDataJSON !== "string" || typeof assertion.authenticatorData !== "string" || typeof assertion.signature !== "string") return response({ error: "Risposta biometrica non valida." }, 400);
        const rawId = decodeBase64Url(body.rawId);
        if (rawId.length < 16 || rawId.length > 1024 || body.id !== base64Url(rawId)) return response({ error: "Credenziale biometrica non valida." }, 401);
        const client = await webAuthnClientData(assertion.clientDataJSON, "webauthn.get", origin);
        const pending = await env.DB.prepare("SELECT challenge FROM nkg_webauthn_challenges WHERE challenge = ? AND purpose = 'login' AND account_id IS NULL AND expires_at > ? AND consumed = 0")
          .bind(client.challenge, new Date().toISOString()).first();
        if (!pending) return response({ error: "Accesso scaduto o già usato. Riprova." }, 401);
        const credential = await env.DB.prepare("SELECT credential_id, user_id, account_id, public_key, sign_count FROM nkg_webauthn_credentials WHERE credential_id = ?").bind(body.id).first();
        if (!credential) return response({ error: "Credenziale biometrica non riconosciuta." }, 401);
        const account = await env.DB.prepare("SELECT account_id, user_id, email, display_name, created_at FROM nkg_auth_accounts WHERE account_id = ? AND user_id = ?").bind(credential.account_id, credential.user_id).first();
        if (!account) return response({ error: "Account non disponibile." }, 401);
        if (assertion.userHandle) {
          const userHandle = decodeBase64Url(assertion.userHandle);
          if (!webAuthnEqualBytes(userHandle, new TextEncoder().encode(account.account_id))) return response({ error: "Account biometrico non corrispondente." }, 401);
        }
        const auth = await webAuthnAuthenticatorData(assertion.authenticatorData, rpId);
        if (credential.sign_count > 0 && auth.signCount > 0 && auth.signCount <= credential.sign_count) return response({ error: "Verifica biometrica non valida. Usa un altro metodo di accesso." }, 401);
        const signatureBytes = decodeBase64Url(assertion.signature);
        if (signatureBytes.length > 1024) return response({ error: "Firma biometrica non valida." }, 401);
        const key = await crypto.subtle.importKey("jwk", JSON.parse(credential.public_key), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
        const verified = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, webAuthnDerToRaw(signatureBytes), webAuthnJoinBytes(auth.data, client.hash));
        if (!verified) return response({ error: "Verifica biometrica non riuscita." }, 401);
        if (!await webAuthnConsumeChallenge(env, client.challenge, "login", null)) return response({ error: "Accesso già usato o scaduto. Riprova." }, 401);
        await env.DB.prepare("UPDATE nkg_webauthn_credentials SET sign_count = MAX(sign_count, ?) WHERE credential_id = ?").bind(auth.signCount, body.id).run();
        const session = await issueSession(env, account.account_id, account.user_id);
        return response({ ...session, user: await accountView(env, account) });
      } catch { return response({ error: "Accesso biometrico non riuscito. Riprova con Google o password." }, 401); }
    }

    if (path === "/api/auth/google" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const credential = String(body.credential || "");
      if (!credential || credential.length > 12000) return response({ error: "Credenziale Google non valida." }, 400);
      let identity;
      try {
        const verifyResponse = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(credential));
        if (!verifyResponse.ok) return response({ error: "Accesso Google non valido. Riprova." }, 401);
        identity = await verifyResponse.json();
      } catch { return response({ error: "Impossibile verificare l’accesso Google. Riprova." }, 502); }
      const issuer = String(identity.iss || "");
      const email = String(identity.email || "").trim().toLowerCase();
      const verifiedEmail = identity.email_verified === true || identity.email_verified === "true";
      if (identity.aud !== GOOGLE_OAUTH_CLIENT_ID || !["accounts.google.com", "https://accounts.google.com"].includes(issuer) || Number(identity.exp) <= Math.floor(Date.now() / 1000) || !identity.sub || !verifiedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response({ error: "Impossibile verificare il tuo account Google." }, 401);
      let account = await env.DB.prepare("SELECT account_id, user_id, email, display_name, created_at FROM nkg_auth_accounts WHERE email = ?").bind(email).first();
      if (!account) {
        const inviteCode = String(body.inviteCode || "").trim().toUpperCase();
        let inviter = null;
        if (inviteCode) {
          inviter = await env.DB.prepare("SELECT user_id FROM nkg_invite_codes WHERE code = ?").bind(inviteCode).first();
          if (!inviter) return response({ error: "Il codice invito non è valido." }, 400);
        }
        const accountId = crypto.randomUUID(), userId = accountId, now = new Date().toISOString();
        const displayName = String(identity.name || email.split("@")[0]).trim().slice(0, 60) || "Account Google";
        const salt = randomHex(16), passwordHash = await passwordDigest(randomToken(), salt);
        try {
          await env.DB.prepare("INSERT INTO nkg_auth_accounts (account_id, user_id, email, display_name, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(accountId, userId, email, displayName, salt, passwordHash, now).run();
          await env.DB.prepare("INSERT INTO nkg_invite_codes (user_id, code, created_at) VALUES (?, ?, ?)").bind(userId, makeInviteCode(), now).run();
          if (inviter) await env.DB.prepare("INSERT INTO nkg_referrals (invitee_user_id, inviter_user_id, created_at) VALUES (?, ?, ?)").bind(userId, inviter.user_id, now).run();
        } catch {
          account = await env.DB.prepare("SELECT account_id, user_id, email, display_name, created_at FROM nkg_auth_accounts WHERE email = ?").bind(email).first();
          if (!account) return response({ error: "Non è stato possibile creare l’account Google. Riprova." }, 409);
        }
        if (!account) account = { account_id: accountId, user_id: userId, email, display_name: displayName, created_at: now };
      }
      const session = await issueSession(env, account.account_id, account.user_id);
      return response({ ...session, user: await accountView(env, account) }, 200);
    }

    if (path === "/api/auth/password-reset/request" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Inserisci un indirizzo email valido." }, 400); }
      const email = String(body.email || "").trim().toLowerCase();
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response({ error: "Inserisci un indirizzo email valido." }, 400);
      const accepted = { ok: true, message: "Se l’account esiste, la richiesta OTP è stata inoltrata all’amministrazione." };
      const account = await env.DB.prepare("SELECT account_id, user_id, email, display_name FROM nkg_auth_accounts WHERE email = ?").bind(email).first();
      if (!account) return response(accepted);
      const now = new Date().toISOString(), cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
      await env.DB.prepare("UPDATE nkg_password_reset_requests SET status = 'expired', otp_hash = NULL, otp_salt = NULL WHERE user_id = ? AND status IN ('pending','otp_generated') AND ((status = 'pending' AND created_at < ?) OR (status = 'otp_generated' AND (otp_expires_at IS NULL OR otp_expires_at <= ?)))").bind(account.user_id, cutoff, now).run();
      const active = await env.DB.prepare("SELECT id FROM nkg_password_reset_requests WHERE user_id = ? AND status IN ('pending','otp_generated') AND ((status = 'pending' AND created_at >= ?) OR (status = 'otp_generated' AND otp_expires_at > ?)) LIMIT 1").bind(account.user_id, cutoff, now).first();
      if (active) return response(accepted);
      try { await env.DB.prepare("INSERT INTO nkg_password_reset_requests (id, user_id, account_id, email, display_name, status, created_at) VALUES (?, ?, ?, ?, ?, 'pending', ?)").bind(crypto.randomUUID(), account.user_id, account.account_id, account.email, account.display_name, now).run(); }
      catch (error) { if (!String(error.message).toLowerCase().includes("unique")) throw error; }
      return response(accepted);
    }

    if (path === "/api/auth/password-reset/complete" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Codice OTP o dati non validi." }, 400); }
      const email = String(body.email || "").trim().toLowerCase(), otp = String(body.otp || "").trim(), newPassword = String(body.newPassword || "");
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{6}$/.test(otp)) return response({ error: "Codice OTP o dati non validi." }, 400);
      if (newPassword.length < 10 || newPassword.length > 128) return response({ error: "La password deve contenere da 10 a 128 caratteri." }, 400);
      const account = await env.DB.prepare("SELECT account_id, user_id FROM nkg_auth_accounts WHERE email = ?").bind(email).first();
      const now = new Date().toISOString();
      const reset = account ? await env.DB.prepare("SELECT id, otp_salt, otp_hash, otp_expires_at, otp_attempts FROM nkg_password_reset_requests WHERE account_id = ? AND user_id = ? AND status = 'otp_generated' ORDER BY created_at DESC LIMIT 1").bind(account.account_id, account.user_id).first() : null;
      if (!reset || !reset.otp_expires_at || reset.otp_expires_at <= now || Number(reset.otp_attempts) >= 5) return response({ error: "Codice OTP non valido o scaduto." }, 400);
      const suppliedHash = await passwordDigest(otp, reset.otp_salt || "");
      if (!sameHash(suppliedHash, reset.otp_hash)) {
        await env.DB.prepare("UPDATE nkg_password_reset_requests SET otp_attempts = otp_attempts + 1, status = CASE WHEN otp_attempts + 1 >= 5 THEN 'locked' ELSE status END, otp_hash = CASE WHEN otp_attempts + 1 >= 5 THEN NULL ELSE otp_hash END, otp_salt = CASE WHEN otp_attempts + 1 >= 5 THEN NULL ELSE otp_salt END WHERE id = ? AND status = 'otp_generated'").bind(reset.id).run();
        return response({ error: "Codice OTP non valido o scaduto." }, 400);
      }
      const salt = randomHex(16), passwordHash = await passwordDigest(newPassword, salt), completionKey = crypto.randomUUID();
      const results = await env.DB.batch([
        env.DB.prepare("UPDATE nkg_password_reset_requests SET status = 'completed', completed_at = ?, completion_key = ?, otp_hash = NULL, otp_salt = NULL WHERE id = ? AND status = 'otp_generated' AND otp_hash = ? AND otp_expires_at > ? AND otp_attempts < 5").bind(now, completionKey, reset.id, reset.otp_hash, now),
        env.DB.prepare("UPDATE nkg_auth_accounts SET password_salt = ?, password_hash = ? WHERE account_id = ? AND user_id = ? AND EXISTS (SELECT 1 FROM nkg_password_reset_requests WHERE id = ? AND status = 'completed' AND completion_key = ?)").bind(salt, passwordHash, account.account_id, account.user_id, reset.id, completionKey),
        env.DB.prepare("DELETE FROM nkg_auth_sessions WHERE account_id = ? AND EXISTS (SELECT 1 FROM nkg_password_reset_requests WHERE id = ? AND status = 'completed' AND completion_key = ?)").bind(account.account_id, reset.id, completionKey),
        env.DB.prepare("DELETE FROM nkg_webauthn_challenges WHERE account_id = ? AND EXISTS (SELECT 1 FROM nkg_password_reset_requests WHERE id = ? AND status = 'completed' AND completion_key = ?)").bind(account.account_id, reset.id, completionKey),
      ]);
      if (!results?.[0]?.meta?.changes) return response({ error: "Codice OTP non valido o scaduto." }, 400);
      return response({ ok: true });
    }

    if (path === "/api/auth/register" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const displayName = String(body.displayName || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const inviteCode = String(body.inviteCode || "").trim().toUpperCase();
      let inviter = null;
      if (inviteCode) {
        inviter = await env.DB.prepare("SELECT user_id FROM nkg_invite_codes WHERE code = ?").bind(inviteCode).first();
        if (!inviter) return response({ error: "Il codice invito non è valido." }, 400);
      }
      if (displayName.length < 2 || displayName.length > 60) return response({ error: "Il nome deve contenere da 2 a 60 caratteri." }, 400);
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return response({ error: "Inserisci un indirizzo email valido." }, 400);
      if (password.length < 10 || password.length > 128) return response({ error: "La password deve contenere da 10 a 128 caratteri." }, 400);
      if (await env.DB.prepare("SELECT account_id FROM nkg_auth_accounts WHERE email = ?").bind(email).first()) return response({ error: "Esiste già un account NKG con questa email." }, 409);
      const accountId = crypto.randomUUID();
      const userId = accountId;
      const salt = randomHex(16);
      const passwordHash = await passwordDigest(password, salt);
      const now = new Date().toISOString();
      try {
        await env.DB.prepare("INSERT INTO nkg_auth_accounts (account_id, user_id, email, display_name, password_salt, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
          .bind(accountId, userId, email, displayName, salt, passwordHash, now).run();
      } catch (error) {
        return response({ error: "Non è stato possibile creare l’account. Controlla l’email e riprova." }, 409);
      }
      const ownInviteCode = makeInviteCode();
      await env.DB.prepare("INSERT INTO nkg_invite_codes (user_id, code, created_at) VALUES (?, ?, ?)").bind(userId, ownInviteCode, now).run();
      if (inviter) await env.DB.prepare("INSERT INTO nkg_referrals (invitee_user_id, inviter_user_id, created_at) VALUES (?, ?, ?)").bind(userId, inviter.user_id, now).run();
      const session = await issueSession(env, accountId, userId);
      const userView = await accountView(env, { account_id: accountId, user_id: userId, email, display_name: displayName, created_at: now });
      return response({ ...session, user: userView }, 201);
    }

    if (path === "/api/auth/login" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (email.length > 254 || password.length > 128) return response({ error: "Email o password non corrette." }, 401);
      const account = await env.DB.prepare("SELECT account_id, user_id, email, display_name, password_salt, password_hash, created_at FROM nkg_auth_accounts WHERE email = ?")
        .bind(email).first();
      if (!account || !sameHash(await passwordDigest(password, account.password_salt), account.password_hash)) return response({ error: "Email o password non corrette." }, 401);
      const session = await issueSession(env, account.account_id, account.user_id);
      return response({ ...session, user: await accountView(env, account) });
    }

    if (path === "/api/auth/logout" && method === "POST") {
      const token = request.headers.get("x-nkg-session");
      if (token) await env.DB.prepare("DELETE FROM nkg_auth_sessions WHERE token_hash = ?").bind(await digest(token)).run();
      return response({ ok: true });
    }

    const account = await authorizedAccount(request, env);
    if (!account) return response({ error: "Sessione NKG scaduta. Accedi di nuovo." }, 401);
    visitorId = account.user_id;
    if (path === "/api/admin/me" && method === "GET") {
      const role = await env.DB.prepare("SELECT account_id FROM nkg_admin_users WHERE user_id = ? AND account_id = ?").bind(account.user_id, account.account_id).first();
      if (!role) return response({ error: "Accesso amministrativo non autorizzato." }, 403);
      return response({ ok: true, user: await accountView(env, account) });
    }

    if (path === "/api/kyc" && method === "GET") {
      const requestRow = await env.DB.prepare("SELECT status, created_at, reviewed_at FROM nkg_kyc_requests WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id).first();
      return response(requestRow || { status: "none", created_at: null, reviewed_at: null });
    }
    if (path === "/api/kyc" && method === "POST") {
      const existingKyc = await env.DB.prepare("SELECT status FROM nkg_kyc_requests WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id).first();
      if (existingKyc?.status === "verified") return response({ error: "Account già verificato: non è possibile inviare una nuova richiesta KYC.", status: "verified" }, 409);
      if (existingKyc?.status === "pending") return response({ error: "Hai già una richiesta KYC in attesa.", status: "pending" }, 409);
      const contentLength = Number(request.headers.get("content-length") || 0);
      if (contentLength > 1500000) return response({ error: "La richiesta supera il limite di dimensione." }, 413);
      let body;
      try { body = await request.json(); } catch { return response({ error: "Modulo KYC non valido." }, 400); }
      if (!body || typeof body !== "object" || Array.isArray(body)) return response({ error: "Modulo KYC non valido." }, 400);
      const firstName = String(body.firstName || "").trim(), lastName = String(body.lastName || "").trim();
      const birthDate = String(body.birthDate || "").trim(), nationality = String(body.nationality || "").trim();
      const documentNumber = String(body.documentNumber || "").trim(), documentType = String(body.documentType || "");
      const allowedTypes = ["passport", "identity_card", "driving_license"];
      const parsedBirth = new Date(birthDate + "T00:00:00.000Z");
      if (firstName.length < 1 || firstName.length > 80 || lastName.length < 1 || lastName.length > 80 || nationality.length < 2 || nationality.length > 80 || documentNumber.length < 2 || documentNumber.length > 80 || !allowedTypes.includes(documentType) || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || Number.isNaN(parsedBirth.getTime()) || parsedBirth.toISOString().slice(0, 10) !== birthDate || parsedBirth.getTime() > Date.now()) return response({ error: "Controlla i dati inseriti nel modulo KYC." }, 400);
      let photos;
      try {
        photos = { front: decodeKycImage(body.images?.front), back: decodeKycImage(body.images?.back), selfie: decodeKycImage(body.images?.selfie) };
      } catch (error) { return response({ error: error.message || "Foto non valide." }, 400); }
      const now = new Date().toISOString();
      const claim = await env.DB.prepare("INSERT INTO nkg_kyc_requests (account_id, user_id, status, created_at, reviewed_at, reviewed_by) VALUES (?, ?, 'pending', ?, NULL, NULL) ON CONFLICT(account_id) DO UPDATE SET status = 'pending', created_at = excluded.created_at, reviewed_at = NULL, reviewed_by = NULL WHERE nkg_kyc_requests.user_id = excluded.user_id AND nkg_kyc_requests.status IN ('rejected','resubmission_allowed')").bind(account.account_id, account.user_id, now).run();
      if (!claim?.meta?.changes) {
        const current = await env.DB.prepare("SELECT status FROM nkg_kyc_requests WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id).first();
        return response({ error: current?.status === "verified" ? "Account già verificato." : "Hai già una richiesta KYC in attesa.", status: current?.status || "none" }, 409);
      }
      const statements = [
        env.DB.prepare("DELETE FROM nkg_kyc_documents WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id),
        env.DB.prepare("DELETE FROM nkg_kyc_details WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id),
        env.DB.prepare("INSERT INTO nkg_kyc_details (account_id, user_id, first_name, last_name, birth_date, nationality, document_type, document_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(account.account_id, account.user_id, firstName, lastName, birthDate, nationality, documentType, documentNumber),
      ];
      for (const [kind, bytes] of Object.entries(photos)) {
        for (let offset = 0, chunkIndex = 0; offset < bytes.length; offset += 90 * 1024, chunkIndex++) statements.push(env.DB.prepare("INSERT INTO nkg_kyc_documents (account_id, user_id, document_kind, chunk_index, content) VALUES (?, ?, ?, ?, ?)").bind(account.account_id, account.user_id, kind, chunkIndex, bytes.slice(offset, Math.min(offset + 90 * 1024, bytes.length))));
      }
      try { await env.DB.batch(statements); }
      catch (error) {
        await env.DB.prepare("DELETE FROM nkg_kyc_requests WHERE account_id = ? AND user_id = ? AND status = 'pending' AND created_at = ?").bind(account.account_id, account.user_id, now).run();
        throw error;
      }
      return response({ ok: true, status: "pending", created_at: now });
    }
    if (path === "/api/me" && method === "GET") {
      const cf = request.cf || {};
      const city = String(cf.city || "").trim().slice(0, 80), region = String(cf.region || "").trim().slice(0, 80);
      const country = String(cf.country || "").trim().slice(0, 80), countryCodeRaw = String(request.headers.get("cf-ipcountry") || "").trim().toUpperCase();
      const countryCode = /^[A-Z]{2}$/.test(countryCodeRaw) ? countryCodeRaw : "";
      if (city || region || country || countryCode) await env.DB.prepare("INSERT INTO nkg_account_locations (account_id, user_id, city, region, country, country_code, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET city = CASE WHEN excluded.city != '' THEN excluded.city ELSE nkg_account_locations.city END, region = CASE WHEN excluded.region != '' THEN excluded.region ELSE nkg_account_locations.region END, country = CASE WHEN excluded.country != '' THEN excluded.country ELSE nkg_account_locations.country END, country_code = CASE WHEN excluded.country_code != '' THEN excluded.country_code ELSE nkg_account_locations.country_code END, updated_at = excluded.updated_at").bind(account.account_id, account.user_id, city, region, country, countryCode, new Date().toISOString()).run();
      return response(await accountView(env, account));
    }
    if (path === "/api/me/location" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Località non valida." }, 400); }
      const city = String(body.city || "").trim().slice(0, 80), region = String(body.region || "").trim().slice(0, 80), country = String(body.country || "").trim().slice(0, 80);
      const code = String(body.countryCode || "").trim().toUpperCase(), countryCode = /^[A-Z]{2}$/.test(code) ? code : "";
      if (!city && !region && !country && !countryCode) return response({ error: "Località non disponibile." }, 400);
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT INTO nkg_account_locations (account_id, user_id, city, region, country, country_code, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET city = CASE WHEN excluded.city != '' THEN excluded.city ELSE nkg_account_locations.city END, region = CASE WHEN excluded.region != '' THEN excluded.region ELSE nkg_account_locations.region END, country = CASE WHEN excluded.country != '' THEN excluded.country ELSE nkg_account_locations.country END, country_code = CASE WHEN excluded.country_code != '' THEN excluded.country_code ELSE nkg_account_locations.country_code END, updated_at = excluded.updated_at").bind(account.account_id, account.user_id, city, region, country, countryCode, now).run();
      return response({ ok: true, approximate: true });
    }
    if (path === "/api/support/messages" && method === "GET") {
      const { results } = await env.DB.prepare("SELECT id, sender_role, message, created_at FROM nkg_support_messages WHERE user_id = ? AND account_id = ? ORDER BY created_at DESC, id DESC LIMIT 100").bind(account.user_id, account.account_id).all();
      await env.DB.prepare("UPDATE nkg_support_messages SET read_by_user = 1 WHERE user_id = ? AND account_id = ? AND sender_role = 'admin' AND read_by_user = 0").bind(account.user_id, account.account_id).run();
      return response({ messages: (results || []).reverse() });
    }
    if (path === "/api/support/messages" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Messaggio non valido." }, 400); }
      const message = String(body.message || "").trim();
      if (!message || message.length > 2000) return response({ error: "Il messaggio deve contenere da 1 a 2000 caratteri." }, 400);
      const count = await env.DB.prepare("SELECT COUNT(*) AS count FROM nkg_support_messages WHERE user_id = ? AND account_id = ? AND sender_role = 'user' AND created_at >= ?").bind(account.user_id, account.account_id, new Date(Date.now()-3600000).toISOString()).first();
      if (Number(count?.count || 0) >= 60) return response({ error: "Hai raggiunto il limite temporaneo di messaggi. Riprova più tardi." }, 429);
      const row = { id: crypto.randomUUID(), sender_role: "user", message, created_at: new Date().toISOString() };
      await env.DB.prepare("INSERT INTO nkg_support_messages (id, user_id, account_id, sender_role, message, created_at, read_by_user, read_by_admin) VALUES (?, ?, ?, 'user', ?, ?, 1, 0)").bind(row.id, account.user_id, account.account_id, message, row.created_at).run();
      return response({ message: row });
    }

    if (path === "/api/settings" && method === "GET") {
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT OR IGNORE INTO nkg_account_settings (account_id, user_id, language, updated_at) VALUES (?, ?, 'en', ?)").bind(account.account_id, account.user_id, now).run();
      const settings = await env.DB.prepare("SELECT withdrawal_address, withdrawal_network, profile_image, language FROM nkg_account_settings WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id).first();
      return response({ displayName: account.display_name, withdrawalAddress: settings?.withdrawal_address || "", withdrawalNetwork: settings?.withdrawal_network || "BNB", profileImage: settings?.profile_image || "", language: settings?.language || "en" });
    }

    if (path === "/api/settings" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const displayName = String(body.displayName || "").trim();
      const withdrawalAddress = String(body.withdrawalAddress || "").trim();
      const withdrawalNetwork = String(body.withdrawalNetwork || "BNB").toUpperCase();
      const language = String(body.language || "en");
      if (displayName.length < 2 || displayName.length > 60) return response({ error: "Il nome deve contenere da 2 a 60 caratteri." }, 400);
      if (withdrawalAddress.length > 160) return response({ error: "L’indirizzo wallet è troppo lungo." }, 400);
      if (!['BNB', 'TRC20'].includes(withdrawalNetwork)) return response({ error: "Seleziona una rete valida." }, 400);
      if (!['it', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar'].includes(language)) return response({ error: "Lingua non supportata." }, 400);
      const now = new Date().toISOString();
      await env.DB.prepare("UPDATE nkg_auth_accounts SET display_name = ? WHERE account_id = ? AND user_id = ?").bind(displayName, account.account_id, account.user_id).run();
      await env.DB.prepare("INSERT INTO nkg_account_settings (account_id, user_id, withdrawal_address, withdrawal_network, language, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET withdrawal_address = excluded.withdrawal_address, withdrawal_network = excluded.withdrawal_network, language = excluded.language, updated_at = excluded.updated_at").bind(account.account_id, account.user_id, withdrawalAddress, withdrawalNetwork, language, now).run();
      return response({ ok: true, displayName, withdrawalAddress, withdrawalNetwork, language });
    }

    if (path === "/api/settings/language" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Invalid request." }, 400); }
      const language = String(body.language || "");
      if (!['en', 'it', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar'].includes(language)) return response({ error: "Unsupported language." }, 400);
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT INTO nkg_account_settings (account_id, user_id, language, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET language = excluded.language, updated_at = excluded.updated_at").bind(account.account_id, account.user_id, language, now).run();
      return response({ ok: true, language });
    }

    if (path === "/api/settings/password" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const currentPassword = String(body.currentPassword || ""), newPassword = String(body.newPassword || "");
      if (newPassword.length < 10 || newPassword.length > 128) return response({ error: "La nuova password deve contenere da 10 a 128 caratteri." }, 400);
      const stored = await env.DB.prepare("SELECT password_salt, password_hash FROM nkg_auth_accounts WHERE account_id = ? AND user_id = ?").bind(account.account_id, account.user_id).first();
      if (!stored || !sameHash(await passwordDigest(currentPassword, stored.password_salt), stored.password_hash)) return response({ error: "La password attuale non è corretta." }, 403);
      const salt = randomHex(16), passwordHash = await passwordDigest(newPassword, salt);
      await env.DB.prepare("UPDATE nkg_auth_accounts SET password_salt = ?, password_hash = ? WHERE account_id = ? AND user_id = ?").bind(salt, passwordHash, account.account_id, account.user_id).run();
      return response({ ok: true });
    }

    if (path === "/api/settings/avatar" && method === "POST") {
      const contentType = (request.headers.get("content-type") || "").toLowerCase();
      const ext = contentType === "image/jpeg" ? "jpg" : contentType === "image/png" ? "png" : contentType === "image/webp" ? "webp" : "";
      if (!ext) return response({ error: "Carica un’immagine JPG, PNG o WebP." }, 400);
      const bytes = await request.arrayBuffer();
      if (!bytes.byteLength || bytes.byteLength > 2 * 1024 * 1024) return response({ error: "L’immagine deve essere inferiore a 2 MB." }, 413);
      const signature = new Uint8Array(bytes);
      const validImage = ext === "jpg" ? signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff : ext === "png" ? signature[0] === 0x89 && signature[1] === 0x50 && signature[2] === 0x4e && signature[3] === 0x47 : String.fromCharCode(...signature.slice(0, 4)) === "RIFF" && String.fromCharCode(...signature.slice(8, 12)) === "WEBP";
      if (!validImage) return response({ error: "Il file selezionato non è un’immagine valida." }, 400);
      let profileImage;
      if (env.BLOB && typeof env.BLOB.put === "function") {
        const stored = await env.BLOB.put("nkg-profile/" + account.account_id + "/" + crypto.randomUUID() + "." + ext, bytes, { contentType });
        profileImage = stored.url;
      } else if (typeof Buffer !== "undefined") {
        profileImage = "data:" + contentType + ";base64," + Buffer.from(bytes).toString("base64");
      } else {
        return response({ error: "Profile image storage is unavailable." }, 503);
      }
      const now = new Date().toISOString();
      await env.DB.prepare("INSERT INTO nkg_account_settings (account_id, user_id, profile_image, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET profile_image = excluded.profile_image, updated_at = excluded.updated_at").bind(account.account_id, account.user_id, profileImage, now).run();
      return response({ ok: true, profileImage });
    }

    if (path === "/api/tokens" && method === "GET") {
      const now = new Date().toISOString(), today = now.slice(0, 10);
      await ensureTokenWallet(env, visitorId, account.account_id, now);
      const [wallet, checkin, transactions] = await Promise.all([
        env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first(),
        env.DB.prepare("SELECT checkin_date FROM nkg_daily_checkins WHERE user_id = ? AND checkin_date = ?").bind(visitorId, today).first(),
        env.DB.prepare("SELECT kind, amount_tokens, created_at FROM nkg_token_transactions WHERE user_id = ? AND account_id = ? ORDER BY created_at DESC LIMIT 20").bind(visitorId, account.account_id).all(),
      ]);
      return response({ balanceTokens: Number(wallet?.balance_tokens || 0), checkedIn: !!checkin, today, transactions: transactions?.results || [] });
    }

    if (path === "/api/tokens/check-in" && method === "POST") {
      const now = new Date().toISOString(), today = now.slice(0, 10), txId = "checkin:" + visitorId + ":" + today;
      await ensureTokenWallet(env, visitorId, account.account_id, now);
      const results = await env.DB.batch([
        env.DB.prepare("INSERT OR IGNORE INTO nkg_daily_checkins (user_id, account_id, checkin_date, tokens, created_at) VALUES (?, ?, ?, 1, ?)").bind(visitorId, account.account_id, today, now),
        env.DB.prepare("UPDATE nkg_daily_checkins SET rewarded = 1 WHERE user_id = ? AND checkin_date = ? AND rewarded = 0").bind(visitorId, today),
        env.DB.prepare("INSERT OR IGNORE INTO nkg_token_transactions (id, user_id, account_id, kind, amount_tokens, reference, created_at) SELECT ?, ?, ?, 'daily_checkin', 1, ?, ? WHERE changes() = 1").bind(txId, visitorId, account.account_id, today, now),
        env.DB.prepare("UPDATE nkg_token_wallets SET balance_tokens = balance_tokens + 1, updated_at = ? WHERE user_id = ? AND account_id = ? AND changes() = 1").bind(now, visitorId, account.account_id),
      ]);
      const wallet = await env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first();
      const claimed = Number(results?.[1]?.meta?.changes || 0) > 0;
      return response({ ok: true, claimed, balanceTokens: Number(wallet?.balance_tokens || 0), message: claimed ? "Check-in completato: hai ricevuto 1 token NKG." : "Hai già effettuato il check-in di oggi." });
    }

    if (path === "/api/tokens/convert" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const tokens = Number(body.tokens);
      if (!Number.isSafeInteger(tokens) || tokens < 100) return response({ error: "La conversione minima è di 100 token NKG." }, 400);
      const now = new Date().toISOString(), txId = crypto.randomUUID();
      await ensureTokenWallet(env, visitorId, account.account_id, now);
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      const results = await env.DB.batch([
        env.DB.prepare("UPDATE nkg_token_wallets SET balance_tokens = balance_tokens - ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND balance_tokens >= ?").bind(tokens, now, visitorId, account.account_id, tokens),
        env.DB.prepare("INSERT INTO nkg_token_transactions (id, user_id, account_id, kind, amount_tokens, reference, created_at) SELECT ?, ?, ?, 'conversion', ?, ?, ? WHERE changes() = 1").bind(txId, visitorId, account.account_id, -tokens, txId, now),
        env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents + ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND EXISTS (SELECT 1 FROM nkg_token_transactions WHERE id = ? AND kind = 'conversion')").bind(tokens, now, visitorId, account.account_id, txId),
        env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, status, sandbox, created_at) SELECT ?, ?, ?, 'token_conversion', ?, 'settled', 0, ? WHERE EXISTS (SELECT 1 FROM nkg_token_transactions WHERE id = ? AND kind = 'conversion')").bind(crypto.randomUUID(), visitorId, account.account_id, tokens, now, txId),
      ]);
      if (!Number(results?.[0]?.meta?.changes || 0)) return response({ error: "Token NKG insufficienti per la conversione." }, 409);
      const wallet = await env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first();
      return response({ ok: true, tokens, energyCents: tokens, balanceTokens: Number(wallet?.balance_tokens || 0), message: "Token convertiti in saldo energia." });
    }

    if (path === "/api/team" && method === "GET") {
      await ensureTokenWallet(env, visitorId, account.account_id);
      let invite = await env.DB.prepare("SELECT code FROM nkg_invite_codes WHERE user_id = ?").bind(visitorId).first();
      if (!invite) {
        await env.DB.prepare("INSERT OR IGNORE INTO nkg_invite_codes (user_id, code, created_at) VALUES (?, ?, ?)").bind(visitorId, makeInviteCode(), new Date().toISOString()).run();
        invite = await env.DB.prepare("SELECT code FROM nkg_invite_codes WHERE user_id = ?").bind(visitorId).first();
      }
      const [level1, level2, wallet, rewards, promotionStats] = await Promise.all([
        env.DB.prepare("SELECT a.user_id AS userId, a.display_name AS displayName, a.email AS email, a.created_at AS createdAt, (SELECT COUNT(*) FROM nkg_managed_orders o WHERE o.user_id = a.user_id AND o.sandbox = 0 AND o.status = 'active') AS activeServers FROM nkg_referrals r JOIN nkg_auth_accounts a ON a.user_id = r.invitee_user_id WHERE r.inviter_user_id = ? ORDER BY r.created_at DESC LIMIT 200").bind(visitorId).all(),
        env.DB.prepare("SELECT child.user_id AS userId, child.display_name AS displayName, child.email AS email, child.created_at AS createdAt, (SELECT COUNT(*) FROM nkg_managed_orders o WHERE o.user_id = child.user_id AND o.sandbox = 0 AND o.status = 'active') AS activeServers FROM nkg_referrals second JOIN nkg_referrals first ON first.invitee_user_id = second.inviter_user_id JOIN nkg_auth_accounts child ON child.user_id = second.invitee_user_id WHERE first.inviter_user_id = ? ORDER BY second.created_at DESC LIMIT 500").bind(visitorId).all(),
        env.DB.prepare("SELECT balance_tokens FROM nkg_token_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first(),
        env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN tier = 1 THEN token_amount ELSE 0 END), 0) AS direct_tokens, COALESCE(SUM(CASE WHEN tier = 2 THEN token_amount ELSE 0 END), 0) AS second_level_tokens FROM nkg_referral_rewards WHERE user_id = ?").bind(visitorId).first(),
        env.DB.prepare("SELECT COUNT(DISTINCT CASE WHEN o.id IS NOT NULL THEN team.user_id END) AS active_members, COUNT(o.id) AS active_servers, COALESCE(SUM(CASE o.server_id WHEN 'nkg-start' THEN 8 WHEN 'rtx-3060' THEN 12 WHEN 'rtx-3070' THEN 8 WHEN 'rtx-3080' THEN 10 WHEN 'rtx-3090' THEN 24 WHEN 'rtx-4090' THEN 128 WHEN 'rtx-a6000' THEN 48 WHEN 'a100-40' THEN 40 WHEN 'a100-80-flex' THEN 80 WHEN 'a100-80' THEN 80 WHEN 'h100-80-nvlink' THEN 80 WHEN 'h100-80' THEN 80 WHEN 'amd-mi210' THEN 64 WHEN 'amd-mi250x' THEN 128 WHEN 'amd-mi300x' THEN 192 WHEN 'intel-gaudi2' THEN 96 ELSE 0 END), 0) AS active_vram_gb FROM (SELECT invitee_user_id AS user_id FROM nkg_referrals WHERE inviter_user_id = ? UNION SELECT second.invitee_user_id AS user_id FROM nkg_referrals first JOIN nkg_referrals second ON second.inviter_user_id = first.invitee_user_id WHERE first.inviter_user_id = ?) team LEFT JOIN nkg_managed_orders o ON o.user_id = team.user_id AND o.sandbox = 0 AND o.status = 'active'").bind(visitorId, visitorId).first(),
      ]);
      return response({ inviteCode: invite?.code || "", level1: level1?.results || [], level2: level2?.results || [], balanceTokens: Number(wallet?.balance_tokens || 0), directRewardTokens: Number(rewards?.direct_tokens || 0), secondLevelRewardTokens: Number(rewards?.second_level_tokens || 0), promotion: { activeMembers: Number(promotionStats?.active_members || 0), activeServers: Number(promotionStats?.active_servers || 0), activeVramGb: Number(promotionStats?.active_vram_gb || 0) } });
    }

    if (path === "/api/notifications" && method === "GET") {
      const [txRows, orderRows, kycRow] = await Promise.all([
        env.DB.prepare("SELECT t.id, t.kind, t.amount_cents, t.network, t.status, COALESCE(r.created_at, t.created_at) AS created_at FROM nkg_wallet_transactions t LEFT JOIN nkg_admin_reviews r ON r.transaction_id = t.id WHERE t.user_id = ? AND t.account_id = ? AND t.sandbox = 0 AND t.kind IN ('deposit','withdrawal','admin_adjustment','purchase_refund','withdrawal_refund','server_energy_refund') ORDER BY COALESCE(r.created_at, t.created_at) DESC LIMIT 60").bind(visitorId, account.account_id).all(),
        env.DB.prepare("SELECT o.id, o.server_id, o.status, COALESCE(ar.created_at, o.created_at) AS created_at, r.state AS runtime_state FROM nkg_managed_orders o LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_admin_reviews ar ON ar.transaction_id = 'order:' || o.id WHERE o.user_id = ? AND o.account_id = ? AND o.sandbox = 0 ORDER BY COALESCE(ar.created_at, o.created_at) DESC LIMIT 50").bind(visitorId, account.account_id).all(),
        env.DB.prepare("SELECT status, created_at, reviewed_at FROM nkg_kyc_requests WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first(),
      ]);
      const notifications = [];
      for (const tx of txRows?.results || []) {
        const amount = (Math.abs(Number(tx.amount_cents || 0)) / 100).toFixed(2) + ' USDT';
        let title = '', message = '', level = 'info';
        if (tx.kind === 'deposit') {
          if (tx.status === 'pending_verification') { title = 'Ricarica in verifica'; message = 'La richiesta di ' + amount + ' è stata ricevuta e attende la verifica.'; level = 'pending'; }
          else if (tx.status === 'approved' || tx.status === 'settled') { title = 'Ricarica approvata'; message = 'La ricarica di ' + amount + ' è stata accreditata.'; level = 'success'; }
          else if (tx.status === 'rejected') { title = 'Ricarica rifiutata'; message = 'La richiesta di ricarica di ' + amount + ' non è stata approvata.'; level = 'error'; }
        } else if (tx.kind === 'withdrawal') {
          if (tx.status === 'pending_review') { title = 'Prelievo in verifica'; message = 'La richiesta di prelievo di ' + amount + ' è in attesa di revisione.'; level = 'pending'; }
          else if (tx.status === 'approved' || tx.status === 'settled') { title = 'Prelievo approvato'; message = 'La richiesta di prelievo di ' + amount + ' è stata approvata.'; level = 'success'; }
          else if (tx.status === 'rejected') { title = 'Prelievo rifiutato'; message = 'La richiesta di prelievo di ' + amount + ' non è stata approvata.'; level = 'error'; }
        } else if (tx.kind === 'admin_adjustment') { title = 'Saldo aggiornato'; message = 'L’amministrazione ha aggiornato il saldo di ' + amount + '.'; level = 'info'; }
        else if (tx.kind === 'purchase_refund') { title = 'Rimborso ordine server'; message = 'Sono stati restituiti ' + amount + ' per un ordine rifiutato.'; level = 'info'; }
        else if (tx.kind === 'withdrawal_refund') { title = 'Importo restituito'; message = 'Il prelievo rifiutato è stato riaccreditato: ' + amount + '.'; level = 'info'; }
        else if (tx.kind === 'server_energy_refund') { title = 'Saldo server rimborsato'; message = 'Sono stati restituiti ' + amount + ' al wallet energia.'; level = 'info'; }
        if (title) notifications.push({ id: 'tx:' + tx.id + ':' + tx.status, source: 'wallet', title, message, level, createdAt: tx.created_at });
      }
      for (const order of orderRows?.results || []) {
        const name = CATALOG.find(item => item.id === order.server_id)?.name || order.server_id;
        let title = '', message = '', level = 'info';
        if (order.status === 'pending_admin') { title = 'Ordine server ricevuto'; message = 'La richiesta per ' + name + ' è in attesa di attivazione.'; level = 'pending'; }
        else if (order.status === 'active') { title = 'Server attivato'; message = name + ' è attivo e disponibile nel tuo spazio.'; level = 'success'; }
        else if (order.status === 'rejected') { title = 'Ordine server rifiutato'; message = 'La richiesta per ' + name + ' non è stata approvata. Il rimborso è stato registrato.'; level = 'error'; }
        else if (order.status === 'paused') { title = order.runtime_state === 'paused_balance' ? 'Server in pausa: saldo insufficiente' : 'Server in pausa'; message = order.runtime_state === 'paused_balance' ? 'Ricarica il saldo operativo per riprendere il servizio di ' + name + '.' : name + ' è temporaneamente in pausa.'; level = 'warning'; }
        if (title) notifications.push({ id: 'order:' + order.id + ':' + order.status + ':' + order.runtime_state, source: 'order', title, message, level, createdAt: order.created_at });
      }
      if (kycRow) {
        const createdAt = kycRow.reviewed_at || kycRow.created_at;
        const kycNotice = kycRow.status === "pending"
          ? { title: "Richiesta KYC ricevuta", message: "La richiesta di verifica è in attesa di revisione.", level: "pending" }
          : kycRow.status === "verified"
            ? { title: "Verifica KYC completata", message: "La tua identità è stata verificata.", level: "success" }
            : kycRow.status === "rejected"
              ? { title: "Verifica KYC non approvata", message: "Puoi inviare una nuova richiesta di verifica.", level: "error" }
              : null;
        if (kycNotice) notifications.push({ id: "kyc:" + kycRow.status + ":" + createdAt, source: "kyc", ...kycNotice, createdAt });
      }
      notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      return response({ notifications: notifications.slice(0, 80) });
    }

    if (path === "/api/wallet" && method === "GET") {
      const now = new Date().toISOString();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      await billActiveServers(env, visitorId, account.account_id);
      const [wallet, transactions, addresses] = await Promise.all([
        env.DB.prepare("SELECT energy_cents, earnings_cents FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first(),
        env.DB.prepare("SELECT id, kind, amount_cents, network, status, created_at FROM nkg_wallet_transactions WHERE user_id = ? AND account_id = ? AND sandbox = 0 ORDER BY created_at DESC LIMIT 30").bind(visitorId, account.account_id).all(),
        env.DB.prepare("SELECT network, address FROM nkg_wallet_deposit_addresses").all(),
      ]);
      const depositAddresses = Object.fromEntries((addresses?.results || []).map(row => [row.network, row.address]));
      return response({ balanceCents: wallet?.energy_cents || 0, earningsCents: wallet?.earnings_cents || 0, currency: "USDT", transactions: transactions?.results || [], depositAddresses });
    }

    if (path === "/api/wallet/deposits" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const amountCents = Math.round(Number(body.amount) * 100);
      const network = String(body.network || "").toUpperCase();
      const reference = String(body.txHash || "").trim().replace(/^0x/i, "").toLowerCase();
      if (!Number.isSafeInteger(amountCents) || amountCents < 2000 || amountCents > 100000000) return response({ error: "Il deposito minimo è 20 USDT; il massimo è 1.000.000 USDT." }, 400);
      if (!["BNB", "TRC20"].includes(network)) return response({ error: "Seleziona BNB Chain o TRC20." }, 400);
      const configuredAddress = await env.DB.prepare("SELECT address FROM nkg_wallet_deposit_addresses WHERE network = ?").bind(network).first();
      if (!configuredAddress?.address) return response({ error: "Ricarica USDT non ancora configurata su questa rete. Contatta l’amministrazione." }, 503);
      if (!/^(0x)?[0-9a-f]{64}$/i.test(reference)) return response({ error: "Inserisci un hash di transazione valido (64 caratteri esadecimali)." }, 400);
      const duplicate = await env.DB.prepare("SELECT id FROM nkg_wallet_transactions WHERE network = ? AND (reference = ? OR lower(reference) = ? OR lower(reference) = ?) LIMIT 1").bind(network, reference, reference, "0x" + reference).first();
      if (duplicate) return response({ error: "Questa transazione è già stata inviata per la verifica." }, 409);
      const txId = crypto.randomUUID(), now = new Date().toISOString();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      await env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, network, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'deposit', ?, ?, ?, 'pending_verification', 0, ?)").bind(txId, visitorId, account.account_id, amountCents, network, reference, now).run();
      const automation = await env.DB.prepare("SELECT auto_chain_verification FROM nkg_admin_automations WHERE setting_id = 'global'").first();
      const verifiedOnchain = Number(automation?.auto_chain_verification || 0) === 1 ? await processDepositOnchainCheck(env, { id: txId, user_id: visitorId, amount_cents: amountCents, network, reference }) : false;
      return response({ ok: true, status: verifiedOnchain ? "chain_verified" : "pending_verification", verifiedOnchain, credited: false, message: verifiedOnchain ? "Transazione confermata on-chain. Un amministratore deve ancora approvare l’accredito." : "Richiesta registrata. Il saldo resta invariato fino alla verifica on-chain e all’approvazione amministrativa." }, 202);
    }

    if (path === "/api/wallet/recharge-from-earnings" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const amountCents = Math.round(Number(body.amount) * 100);
      if (!Number.isSafeInteger(amountCents) || amountCents < 100 || amountCents > 100000000) return response({ error: "Inserisci un importo valido in USDT." }, 400);
      const now = new Date().toISOString();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      const transfer = await env.DB.prepare("UPDATE nkg_platform_wallets SET earnings_cents = earnings_cents - ?, energy_cents = energy_cents + ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND earnings_cents >= ?").bind(amountCents, amountCents, now, visitorId, account.account_id, amountCents).run();
      if (!transfer.meta?.changes) return response({ error: "Guadagni disponibili insufficienti." }, 409);
      try {
        await env.DB.batch([
          env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, status, sandbox, created_at) VALUES (?, ?, ?, 'earnings_recharge', ?, 'settled', 0, ?)").bind(crypto.randomUUID(), visitorId, account.account_id, -amountCents, now),
          env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, status, sandbox, created_at) VALUES (?, ?, ?, 'energy_recharge', ?, 'settled', 0, ?)").bind(crypto.randomUUID(), visitorId, account.account_id, amountCents, now),
        ]);
      } catch (error) {
        await env.DB.prepare("UPDATE nkg_platform_wallets SET earnings_cents = earnings_cents + ?, energy_cents = energy_cents - ?, updated_at = ? WHERE user_id = ? AND account_id = ?").bind(amountCents, amountCents, now, visitorId, account.account_id).run();
        return response({ error: "Trasferimento non registrato; i saldi sono stati ripristinati." }, 500);
      }
      return response({ ok: true, amountCents, message: "USDT trasferiti dai guadagni al wallet energia." });
    }

    if (path === "/api/wallet/withdrawals" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const amountCents = Math.round(Number(body.amount) * 100);
      const network = String(body.network || "").toUpperCase();
      const destination = String(body.address || "").trim();
      const validAddress = network === "BNB" ? /^0x[a-f0-9]{40}$/i.test(destination) : network === "TRC20" ? /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(destination) : false;
      if (!Number.isSafeInteger(amountCents) || amountCents < 100 || amountCents > 100000000) return response({ error: "Il prelievo deve essere compreso tra 1 e 1.000.000 USDT." }, 400);
      if (!validAddress) return response({ error: "Indirizzo wallet non valido per la rete selezionata." }, 400);
      const now = new Date().toISOString(), txId = crypto.randomUUID();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      const result = await env.DB.batch([
        env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, network, destination, status, sandbox, created_at) SELECT ?, ?, ?, 'withdrawal', ?, ?, ?, 'pending_review', 0, ? WHERE EXISTS (SELECT 1 FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ? AND earnings_cents >= ?)").bind(txId, visitorId, account.account_id, -amountCents, network, destination, now, visitorId, account.account_id, amountCents),
        env.DB.prepare("UPDATE nkg_platform_wallets SET earnings_cents = earnings_cents - ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND earnings_cents >= ? AND EXISTS (SELECT 1 FROM nkg_wallet_transactions WHERE id = ?)").bind(amountCents, now, visitorId, account.account_id, amountCents, txId),
        env.DB.prepare("INSERT INTO nkg_withdrawal_reservations (transaction_id, user_id, amount_cents, refunded) SELECT ?, ?, ?, 0 WHERE EXISTS (SELECT 1 FROM nkg_wallet_transactions WHERE id = ?)").bind(txId, visitorId, amountCents, txId),
      ]);
      if (!result?.[0]?.meta?.changes) return response({ error: "Guadagni USDT disponibili insufficienti." }, 409);
      return response({ ok: true, status: "pending_review", message: "Richiesta di prelievo registrata; l’amministrazione invierà gli USDT dopo la verifica." }, 202);
    }

    if (path === "/api/purchases" && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const node = CATALOG.find(item => item.id === body.serverId);
      if (!node) return response({ error: "Server non trovato nel catalogo." }, 404);
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS nkg_catalog_availability (server_id TEXT PRIMARY KEY, available INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL)").run();
      const availability = await env.DB.prepare("SELECT available FROM nkg_catalog_availability WHERE server_id = ?").bind(node.id).first();
      if (availability && Number(availability.available) !== 1) return response({ error: "Questo server non è attualmente disponibile per l'acquisto." }, 409);
      if (body.mode != null && body.mode !== "permanent") return response({ error: "È disponibile solo l'acquisto permanente." }, 400);
      const mode = "permanent";
      await ensureModeSettings(env);
      const configured = await env.DB.prepare("SELECT mode,price_cents FROM nkg_mode_catalog_prices WHERE server_id=? AND mode IN ('purchased','monthly')").bind(node.id).all();
      const configuredPrices=new Map((configured?.results||[]).map(row=>[row.mode,Number(row.price_cents)]));
      const monthlyCents=configuredPrices.get("monthly")??Math.round(node.priceCents*.05),purchaseCents=configuredPrices.get("purchased")??node.priceCents,chargeCents=mode==="monthly"?monthlyCents:purchaseCents;
      const energyCreditCents=mode==="permanent"?Math.round(purchaseCents*.05):0;
      const now = new Date().toISOString(), orderId = crypto.randomUUID();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      const result = await env.DB.batch([
        env.DB.prepare("INSERT INTO nkg_managed_orders (id, user_id, account_id, server_id, price_cents, status, sandbox, created_at) SELECT ?, ?, ?, ?, ?, 'pending_admin', 0, ? WHERE EXISTS (SELECT 1 FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ? AND energy_cents >= ?)").bind(orderId, visitorId, account.account_id, node.id, node.priceCents, now, visitorId, account.account_id, chargeCents),
        env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents - ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND energy_cents >= ? AND EXISTS (SELECT 1 FROM nkg_managed_orders WHERE id = ?)").bind(chargeCents, now, visitorId, account.account_id, chargeCents, orderId),
        env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, reference, status, sandbox, created_at) SELECT ?, ?, ?, 'server_purchase', ?, ?, 'pending_admin', 0, ? WHERE EXISTS (SELECT 1 FROM nkg_managed_orders WHERE id = ?)").bind(crypto.randomUUID(), visitorId, account.account_id, -chargeCents, orderId, now, orderId),
        env.DB.prepare("INSERT OR IGNORE INTO nkg_server_wallets (order_id, user_id, account_id, balance_cents, updated_at) SELECT id, user_id, account_id, ?, ? FROM nkg_managed_orders WHERE id = ?").bind(energyCreditCents, now, orderId),
        env.DB.prepare("INSERT OR IGNORE INTO nkg_server_wallet_transactions (id, order_id, user_id, kind, amount_cents, status, created_at) SELECT ?, id, user_id, 'server_energy_recharge', ?, 'settled', ? FROM nkg_managed_orders WHERE id = ? AND ? > 0").bind(crypto.randomUUID(), energyCreditCents, now, orderId, energyCreditCents),
        env.DB.prepare("INSERT OR IGNORE INTO nkg_server_accruals (order_id, principal_cents, daily_rate_bps, cost_remainder, yield_remainder) SELECT id, price_cents, COALESCE((SELECT daily_rate_bps FROM nkg_mode_daily_yield_rates WHERE mode = ? AND tier = ?), ?), 0, 0 FROM nkg_managed_orders WHERE id = ?").bind(mode === "monthly" ? "monthly" : "purchased", node.group, node.dailyRateBps, orderId),
        env.DB.prepare("INSERT INTO nkg_rental_terms (order_id, mode, monthly_cents, next_due_at) SELECT id, ?, ?, NULL FROM nkg_managed_orders WHERE id = ?").bind(mode, monthlyCents, orderId),
      ]);
      if (!result?.[0]?.meta?.changes) return response({ error: "Saldo operativo USDT insufficiente. Ricarica il wallet e attendi la verifica." }, 409);
      const automation = await env.DB.prepare("SELECT auto_server_activation, updated_by FROM nkg_admin_automations WHERE setting_id = 'global'").first();
      const autoActivated = Number(automation?.auto_server_activation || 0) === 1 ? await autoActivateServerOrder(env, orderId, automation.updated_by) : false;
      return response({ ok: true, status: autoActivated ? "active" : "pending_admin", mode, message: autoActivated ? "Server attivato automaticamente: il saldo operativo copre almeno un’ora." : mode === "monthly" ? "Noleggio mensile registrato: il primo mese è stato addebitato; l’attivazione è in attesa." : "Acquisto permanente registrato con ricarica energia inclusa. L’amministrazione verificherà l’ordine." }, 201);
    }

    if (path === "/api/servers" && method === "GET") {
      await ensureModeSettings(env);
      const mode=url.searchParams.get("mode")=="monthly"?"monthly":"purchased";
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS nkg_catalog_availability (server_id TEXT PRIMARY KEY, available INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL)").run();
      const [saved,yieldRows,splitRows,rateRows,priceRows,availabilityRows]=await Promise.all([
        env.DB.prepare("SELECT server_id,MAX(created_at) AS created_at FROM nkg_managed_orders WHERE account_id=? AND sandbox=0 AND status!='rejected' GROUP BY server_id ORDER BY created_at DESC LIMIT 50").bind(account.account_id).all(),
        env.DB.prepare("SELECT tier,daily_rate_bps FROM nkg_mode_daily_yield_rates WHERE mode=?").bind(mode).all(),
        env.DB.prepare("SELECT tier,earnings_bps,energy_bps FROM nkg_mode_yield_split_config WHERE mode=?").bind(mode).all(),
        env.DB.prepare("SELECT server_id,hourly_cents,hourly_units,monthly_cents FROM nkg_mode_operating_rates WHERE mode=?").bind(mode).all(),
        env.DB.prepare("SELECT mode,server_id,price_cents FROM nkg_mode_catalog_prices WHERE mode IN ('purchased','monthly')").all(),
        env.DB.prepare("SELECT server_id,available FROM nkg_catalog_availability").all(),
      ]);
      const availability=new Map((availabilityRows?.results||[]).map(row=>[row.server_id,Number(row.available)===1]));
      const owned=new Map((saved.results||[]).map(row=>[row.server_id,row.created_at])),yields=Object.fromEntries((yieldRows?.results||[]).map(row=>[row.tier,Number(row.daily_rate_bps)])),splits=Object.fromEntries((splitRows?.results||[]).map(row=>[row.tier,{earnings:Number(row.earnings_bps),energy:Number(row.energy_bps)}])),rates=new Map((rateRows?.results||[]).map(row=>[row.server_id,row])),prices=new Map((priceRows?.results||[]).map(row=>[row.mode+':'+row.server_id,Number(row.price_cents)]));
      return response(CATALOG.map(node=>{const rate=rates.get(node.id),units=rate?.hourly_units||null,purchasePrice=prices.get('purchased:'+node.id)??node.priceCents,rentalPrice=prices.get('monthly:'+node.id)??Math.round(node.priceCents*.05),price=mode==='monthly'?rentalPrice:purchasePrice;return {...node,available:availability.get(node.id)!==false,priceCents:price,purchasePriceCents:purchasePrice,rentalCents:rentalPrice,monthlyCents:rentalPrice,operatingMonthlyCents:Number(rate?.monthly_cents)||0,dailyRateBps:yields[node.group]??node.dailyRateBps,earningsShareBps:splits[node.group]?.earnings??7000,energyShareBps:splits[node.group]?.energy??3000,hourlyUsdt:units?formatHourlyRate(units):Number(rate?.hourly_cents)>0?formatHourlyRate(legacyRateUnits(rate.hourly_cents)):null,saved:owned.has(node.id),savedAt:owned.get(node.id)||null};}));
    }

    if (path === "/api/servers/mine" && method === "GET") {
      await renewRentalOrders(env, visitorId, account.account_id);
      await billActiveServers(env, visitorId, account.account_id);
      const { results } = await env.DB.prepare("SELECT o.id AS order_id, o.server_id, o.created_at, o.price_cents, o.status, r.state, r.total_seconds, w.balance_cents AS server_balance_cents, rt.mode AS purchase_mode FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id = o.id LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE o.user_id = ? AND o.account_id = ? AND o.sandbox = 0 AND o.status != 'rejected' ORDER BY o.created_at DESC LIMIT 50")
        .bind(visitorId, account.account_id).all();
      return response((results || []).map(row => {
        const node = CATALOG.find(item => item.id === row.server_id);
        return node ? { ...node, place: node.region, memory: node.vram, savedAt: row.created_at, orderId: row.order_id, priceCents: row.price_cents, status: row.status, purchaseMode: row.purchase_mode || 'permanent', runtimeState: row.state || row.status, activeSeconds: row.total_seconds || 0, serverBalanceCents: Number(row.server_balance_cents || 0) } : null;
      }).filter(Boolean));
    }

    const rechargeMatch = path.match(/^\/api\/servers\/([a-f0-9-]{36})\/recharge$/i);
    if (rechargeMatch && method === "POST") {
      let body;
      try { body = await request.json(); } catch { return response({ error: "Richiesta non valida." }, 400); }
      const amountCents = Math.round(Number(body.amount) * 100), orderId = rechargeMatch[1], now = new Date().toISOString();
      if (!Number.isSafeInteger(amountCents) || amountCents < 100 || amountCents > 100000000) return response({ error: "Inserisci un importo valido in USDT." }, 400);
      const order = await env.DB.prepare("SELECT id, status FROM nkg_managed_orders WHERE id = ? AND user_id = ? AND account_id = ? AND status IN ('pending_admin','active','paused')").bind(orderId, visitorId, account.account_id).first();
      if (!order) return response({ error: "Server non trovato o non ricaricabile." }, 404);
      await env.DB.prepare("INSERT OR IGNORE INTO nkg_server_wallets (order_id, user_id, account_id, balance_cents, updated_at) VALUES (?, ?, ?, 0, ?)").bind(orderId, visitorId, account.account_id, now).run();
      await ensurePlatformWallet(env, visitorId, account.account_id, now);
      const debit = await env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents - ?, updated_at = ? WHERE user_id = ? AND account_id = ? AND energy_cents >= ?").bind(amountCents, now, visitorId, account.account_id, amountCents).run();
      if (!debit.meta?.changes) return response({ error: "Saldo del wallet energia insufficiente." }, 409);
      const credit = await env.DB.prepare("UPDATE nkg_server_wallets SET balance_cents = balance_cents + ?, updated_at = ? WHERE order_id = ? AND user_id = ? AND account_id = ?").bind(amountCents, now, orderId, visitorId, account.account_id).run();
      if (!credit.meta?.changes) {
        await env.DB.prepare("UPDATE nkg_platform_wallets SET energy_cents = energy_cents + ?, updated_at = ? WHERE user_id = ? AND account_id = ?").bind(amountCents, now, visitorId, account.account_id).run();
        return response({ error: "Saldo server non aggiornato; il wallet energia è stato ripristinato." }, 409);
      }
      await env.DB.batch([
        env.DB.prepare("INSERT INTO nkg_wallet_transactions (id, user_id, account_id, kind, amount_cents, reference, status, sandbox, created_at) VALUES (?, ?, ?, 'server_energy_recharge', ?, ?, 'settled', 0, ?)").bind(crypto.randomUUID(), visitorId, account.account_id, -amountCents, orderId, now),
        env.DB.prepare("INSERT INTO nkg_server_wallet_transactions (id, order_id, user_id, kind, amount_cents, status, created_at) VALUES (?, ?, ?, 'server_energy_recharge', ?, 'settled', ?)").bind(crypto.randomUUID(), orderId, visitorId, amountCents, now),
      ]);
      const [balance, runtime, rate] = await Promise.all([
        env.DB.prepare("SELECT balance_cents FROM nkg_server_wallets WHERE order_id = ?").bind(orderId).first(),
        env.DB.prepare("SELECT state FROM nkg_server_runtime WHERE order_id = ?").bind(orderId).first(),
        env.DB.prepare("SELECT COALESCE(op.hourly_cents,r.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,p.hourly_units) AS hourly_units FROM nkg_operating_rates r LEFT JOIN nkg_operating_rate_precision p ON p.server_id = r.server_id LEFT JOIN nkg_server_order_rates op ON op.order_id = ? WHERE r.server_id = (SELECT server_id FROM nkg_managed_orders WHERE id = ?)").bind(orderId, orderId).first(),
      ]);
      if (order.status === "paused" && runtime?.state === "paused_balance" && Number(balance?.balance_cents || 0) >= Number(rate?.hourly_cents || 0) && Number(rate?.hourly_cents || 0) > 0) {
        await env.DB.batch([
          env.DB.prepare("UPDATE nkg_server_runtime SET state = 'active', last_billed_at = ? WHERE order_id = ? AND state = 'paused_balance'").bind(now, orderId),
          env.DB.prepare("UPDATE nkg_managed_orders SET status = 'active' WHERE id = ? AND status = 'paused'").bind(orderId),
        ]);
      }
      return response({ ok: true, serverBalanceCents: Number(balance?.balance_cents || 0), energyBalanceCents: Math.max(0, Number((await env.DB.prepare("SELECT energy_cents FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first())?.energy_cents || 0)) });
    }

    const statsMatch = path.match(/^\/api\/servers\/([a-f0-9-]{36})\/stats$/i);
    if (statsMatch && method === "GET") {
      await billActiveServers(env, visitorId, account.account_id);
      const orderId = statsMatch[1];
      const order = await env.DB.prepare("SELECT o.id, o.server_id, o.status, o.price_cents, rt.mode AS purchase_mode, r.state, r.last_billed_at, r.total_seconds, COALESCE(op.hourly_cents,mp.hourly_cents) AS hourly_cents, COALESCE(op.hourly_units,mp.hourly_units) AS hourly_units, w.balance_cents AS server_balance_cents FROM nkg_managed_orders o LEFT JOIN nkg_rental_terms rt ON rt.order_id=o.id LEFT JOIN nkg_server_runtime r ON r.order_id = o.id LEFT JOIN nkg_mode_operating_rates mp ON mp.server_id=o.server_id AND mp.mode=CASE WHEN rt.mode='monthly' THEN 'monthly' ELSE 'purchased' END LEFT JOIN nkg_server_order_rates op ON op.order_id = o.id LEFT JOIN nkg_server_wallets w ON w.order_id = o.id WHERE o.id = ? AND o.user_id = ? AND o.account_id = ? AND o.sandbox = 0").bind(orderId, visitorId, account.account_id).first();
      if (!order) return response({ error: "Server non trovato." }, 404);
      const product = CATALOG.find(item => item.id === order.server_id);
      const orderMode = order.purchase_mode === "monthly" ? "monthly" : "purchased";
      const [wallet, costs, yields, configuredYield, configuredSplit] = await Promise.all([
        env.DB.prepare("SELECT energy_cents, earnings_cents FROM nkg_platform_wallets WHERE user_id = ? AND account_id = ?").bind(visitorId, account.account_id).first(),
        env.DB.prepare("SELECT COALESCE(SUM(ABS(amount_cents)),0) AS total FROM nkg_server_wallet_transactions WHERE user_id = ? AND order_id = ? AND kind = 'server_energy_cost'").bind(visitorId, orderId).first(),
        env.DB.prepare("SELECT COALESCE(SUM(amount_cents),0) AS total FROM nkg_wallet_transactions WHERE user_id = ? AND account_id = ? AND kind = 'server_yield' AND reference = ?").bind(visitorId, account.account_id, orderId).first(),
        env.DB.prepare("SELECT daily_rate_bps FROM nkg_mode_daily_yield_rates WHERE mode = ? AND tier = ?").bind(orderMode, product?.group || "entry").first(),
        env.DB.prepare("SELECT earnings_bps FROM nkg_mode_yield_split_config WHERE mode = ? AND tier = ?").bind(orderMode, product?.group || "entry").first(),
      ]);
      const nowMs = Date.now(), lastMs = Date.parse(order.last_billed_at || ""), elapsed = order.state === "active" && Number.isFinite(lastMs) ? Math.max(0, Math.floor((nowMs-lastMs)/1000)) : 0;
      const rateUnits = resolveHourlyRateUnits(order), rate = Number(order.hourly_cents || 0), dailyRateBps = Number(configuredYield?.daily_rate_bps ?? product?.dailyRateBps ?? 0), earningsShareBps = Number(configuredSplit?.earnings_bps ?? 7000);
      return response({ orderId, state: order.state === 'paused_balance' ? 'paused' : (order.state || order.status), observedAt: new Date(nowMs).toISOString(), activeSeconds: Number(order.total_seconds || 0)+elapsed, hourlyRateCents: rate, hourlyRateUsdt: rateUnits ? formatHourlyRate(rateUnits) : '0.00', energyBalanceCents: Number(wallet?.energy_cents || 0), earningsBalanceCents: Number(wallet?.earnings_cents || 0), serverBalanceCents: Number(order.server_balance_cents || 0), energyCostCents: Number(costs?.total || 0)+(rateUnits ? rateChargeCents(rateUnits, elapsed) : 0), dailyRateBps, dailyEarningsUsdt: Number(order.price_cents || 0)*dailyRateBps*earningsShareBps/10000000000, yieldEarningsCents: Number(yields?.total || 0), telemetryAvailable: false });
    }

    if (path === "/api/servers" && method === "POST") return response({ error: "Per acquistare usa l’endpoint /api/purchases; il catalogo non consente salvataggi gratuiti." }, 405);

    const match = path.match(/^\/api\/servers\/([a-z0-9-]+)$/);
    if (match && method === "DELETE") {
      const serverId = match[1];
      await env.DB.prepare("DELETE FROM nkg_account_servers WHERE account_id = ? AND server_id = ?")
        .bind(account.account_id, serverId).run();
      return response({ ok: true });
    }
    return response({ error: "Endpoint non trovato." }, 404);
  },
};
export default worker;

function libsqlRows(result) {
  return (result.rows || []).map(row => Object.fromEntries((result.columns || []).map((column, index) => [column, row[index]])));
}
function libsqlMeta(result) {
  return { changes: Number(result.rowsAffected || 0), last_row_id: Number(result.lastInsertRowid || 0), duration: 0 };
}
function renderDatabase(client) {
  class Prepared {
    constructor(sql) { this.sql = sql; this.params = []; }
    bind(...params) { this.params = params; return this; }
    async execute() { return client.execute({ sql: this.sql, args: this.params }); }
    async run() { const result = await this.execute(); return { success: true, meta: libsqlMeta(result) }; }
    async all() { const result = await this.execute(); return { success: true, results: libsqlRows(result), meta: libsqlMeta(result) }; }
    async first(column) { const result = await this.execute(); const row = libsqlRows(result)[0] || null; return column && row ? row[column] : row; }
  }
  return {
    prepare(sql) { return new Prepared(sql); },
    async batch(statements) {
      const results = await client.batch(statements.map(statement => ({ sql: statement.sql, args: statement.params || [] })), "write");
      return results.map(result => ({ success: true, meta: libsqlMeta(result) }));
    },
  };
}
async function startRenderService() {
  const expressPackageName = "express";
  const libsqlPackageName = "@libsql/client";
  const [expressModule, libsqlModule] = await Promise.all([import(expressPackageName), import(libsqlPackageName)]);
  const express = expressModule.default;
  const { createClient } = libsqlModule;
  const databaseUrl = String(process.env.TURSO_DATABASE_URL || process.env.LIBSQL_URL || "").trim();
  const authToken = String(process.env.TURSO_AUTH_TOKEN || process.env.LIBSQL_AUTH_TOKEN || "").trim();
  if (!/^libsql:\/\//i.test(databaseUrl) && !/^https:\/\/[^/]+\.turso\.io(?:\/.*)?$/i.test(databaseUrl)) {
    throw new Error("Set TURSO_DATABASE_URL to the libsql:// Nukogpu database URL.");
  }
  if (!authToken) throw new Error("Set TURSO_AUTH_TOKEN in Render before starting the service.");
  const client = createClient({ url: databaseUrl, authToken });
  for (const statement of schema.split(";").map(sql => sql.trim()).filter(Boolean)) await client.execute(statement);
  const env = { DB: renderDatabase(client) };
  const app = express();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.get("/healthz", (_request, response) => response.status(200).json({ ok: true }));
  app.use("/api", express.raw({ type: () => true, limit: "2mb" }));
  app.use("/api", async (request, response) => {
    try {
      const headers = new Headers();
      for (const [name, value] of Object.entries(request.headers)) if (value !== undefined && !["host", "connection", "content-length", "transfer-encoding"].includes(name.toLowerCase())) headers.set(name, Array.isArray(value) ? value.join(", ") : String(value));
      const method = request.method.toUpperCase();
      const init = { method, headers };
      if (method !== "GET" && method !== "HEAD" && request.body?.length) init.body = new Uint8Array(request.body);
      const origin = request.protocol + "://" + request.get("host");
      const webRequest = new Request(new URL(request.originalUrl, origin), init);
      const result = await worker.fetch(webRequest, env);
      response.status(result.status);
      result.headers.forEach((value, name) => { if (name.toLowerCase() !== "set-cookie") response.setHeader(name, value); });
      response.end(Buffer.from(await result.arrayBuffer()));
    } catch (error) {
      console.error("Render API error:", error);
      response.status(500).json({ error: "Errore interno del server." });
    }
  });
  const pathModule = await import("node:path");
  app.use(express.static(process.cwd(), { index: "index.html", dotfiles: "ignore", fallthrough: true }));
  app.get("*", (_request, response) => response.sendFile(pathModule.resolve(process.cwd(), "index.html")));
  const port = Number(process.env.PORT || 10000);
  app.listen(port, "0.0.0.0", () => console.log("Nukogpu Render service listening on " + port));
}
if (typeof process !== "undefined" && process.versions?.node) startRenderService().catch(error => { console.error("Render startup failed:", error); process.exitCode = 1; });
