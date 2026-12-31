import "server-only";

/** Never promote generated news, even when a legacy deployment flag remains set. */
export function automaticNewsPublicationEnabled(): boolean {
  return false;
}
