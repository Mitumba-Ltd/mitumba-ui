// Browser side of a WebAuthn assertion for a step-up. JSON in (the server's options), JSON out (what the server verifies).

const b64urlToBytes = (text: string): ArrayBuffer => {
  const padded = text.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(text.length / 4) * 4, '=')
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return bytes.buffer
}

const bytesToB64url = (buffer: ArrayBuffer): string => {
  let binary = ''
  new Uint8Array(buffer).forEach((b) => { binary += String.fromCharCode(b) })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** Whether this browser can answer a passkey check. */
export function passkeysSupported(): boolean {
  return typeof window !== 'undefined' && typeof window.PublicKeyCredential === 'function' && typeof navigator.credentials?.get === 'function'
}

interface RequestOptionsJSON {
  challenge: string
  rpId?: string
  timeout?: number
  userVerification?: UserVerificationRequirement
  allowCredentials?: Array<{ id: string; type?: 'public-key'; transports?: AuthenticatorTransport[] }>
}

export interface AssertionJSON {
  id: string
  [key: string]: unknown
  rawId: string
  type: 'public-key'
  response: { clientDataJSON: string; authenticatorData: string; signature: string; userHandle?: string }
  clientExtensionResults: Record<string, unknown>
  authenticatorAttachment?: string
}

/** Asks the device for the passkey (user verification required) and returns the assertion as JSON. Rejects when the person cancels. */
export async function getAssertion(options: Record<string, unknown>, signal?: AbortSignal): Promise<AssertionJSON> {
  const o = options as unknown as RequestOptionsJSON
  const publicKey: PublicKeyCredentialRequestOptions = {
    challenge: b64urlToBytes(o.challenge),
    userVerification: 'required',
    ...(o.rpId ? { rpId: o.rpId } : {}),
    ...(o.timeout ? { timeout: o.timeout } : {}),
    ...(o.allowCredentials ? { allowCredentials: o.allowCredentials.map((c) => ({ type: 'public-key' as const, id: b64urlToBytes(c.id), ...(c.transports ? { transports: c.transports } : {}) })) } : {}),
  }
  const credential = (await navigator.credentials.get({ publicKey, ...(signal ? { signal } : {}) })) as PublicKeyCredential | null
  if (!credential) throw new DOMException('No credential', 'NotAllowedError')
  const response = credential.response as AuthenticatorAssertionResponse
  return {
    id: credential.id,
    rawId: bytesToB64url(credential.rawId),
    type: 'public-key',
    response: {
      clientDataJSON: bytesToB64url(response.clientDataJSON),
      authenticatorData: bytesToB64url(response.authenticatorData),
      signature: bytesToB64url(response.signature),
      ...(response.userHandle ? { userHandle: bytesToB64url(response.userHandle) } : {}),
    },
    clientExtensionResults: credential.getClientExtensionResults() as Record<string, unknown>,
    ...(credential.authenticatorAttachment ? { authenticatorAttachment: credential.authenticatorAttachment } : {}),
  }
}
