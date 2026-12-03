import { DurableObject } from "cloudflare:workers";
import { Buffer } from "node:buffer";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const LEGACY_PBKDF2_ITERATIONS = 100000;
const PBKDF2_ITERATIONS = 600000;

export class BlogAccount extends DurableObject {
  async version() {
    const credential = await this.ctx.storage.get("credential");
    return credential?.version ?? null;
  }

  async setPassword(password) {
    const salt = randomBytes(16).toString("base64url");
    const version = randomBytes(16).toString("base64url");
    const verifier = await this.derive(password, salt, PBKDF2_ITERATIONS);
    await this.ctx.storage.put("credential", { salt, verifier, version, iterations: PBKDF2_ITERATIONS });
    return version;
  }

  async verify(password) {
    const credential = await this.ctx.storage.get("credential");
    if (!credential) return null;
    const iterations = credential.iterations ?? LEGACY_PBKDF2_ITERATIONS;
    const actual = await this.derive(password, credential.salt, iterations);
    if (!timingSafeEqual(Buffer.from(actual, "base64url"), Buffer.from(credential.verifier, "base64url"))) {
      return null;
    }
    // Transparently upgrade credentials created with the former work factor.
    return iterations < PBKDF2_ITERATIONS ? this.setPassword(password) : credential.version;
  }

  async derive(password, salt, iterations) {
    const peppered = createHmac("sha256", this.env.SESSION_KEY).update("password\0").update(password).digest();
    const key = await crypto.subtle.importKey("raw", peppered, "PBKDF2", false, ["deriveBits"]);
    const hash = await crypto.subtle.deriveBits({
      name: "PBKDF2",
      hash: "SHA-256",
      salt: Buffer.from(salt, "base64url"),
      iterations,
    }, key, 256);
    return Buffer.from(hash).toString("base64url");
  }
}
