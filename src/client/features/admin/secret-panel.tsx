import { copy as uiText, interpolate } from "../../lib/messages.js";
import { Shield } from "lucide-react";
import clsx from "clsx";
import type { RevealedSecrets } from "../../types.js";

export function SecretPanel({ secret, compact = false }: { secret?: RevealedSecrets; compact?: boolean }) {
  if (!secret) return null;
  return (
    <div className={clsx("admin-secret-panel", compact && "compact")}>
      <Shield size={16} />
      {secret.values.length ? (
        secret.values.map((item) => (
          <span key={item.label}>
            <small>{item.label}</small>
            <code>{item.value}</code>
            {item.source && <em>{item.source}</em>}
          </span>
        ))
      ) : (
        <span>{uiText.adminSecretPanel.noPasswordsConfigured}</span>
      )}
      <small className="admin-secret-expiry">
        {interpolate(uiText.adminSecretPanel.expiresIn, {
          seconds: Math.max(0, Math.ceil((secret.expiresAt - Date.now()) / 1000))
        })}
      </small>
    </div>
  );
}
