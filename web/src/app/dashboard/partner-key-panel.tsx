"use client";
import { useState } from "react";
import { ButtonMaker } from "../_button/ButtonMaker";
import { RotateKeyButton } from "./rotate-key-button";

// Owns the apiKey state so a rotation updates the embed snippet in place
// without a full page reload. DashboardPage is a Server Component and
// can't hold this state itself, so this is the client boundary both
// ButtonMaker and RotateKeyButton render inside of. ButtonMaker builds the
// partner's own styled embed around their real key.
export function PartnerKeyPanel({ initialApiKey, buttonLabel }: { initialApiKey: string; buttonLabel: string }) {
  const [apiKey, setApiKey] = useState(initialApiKey);

  return (
    <div>
      <ButtonMaker apiKey={apiKey} initialLabel={buttonLabel} />
      <RotateKeyButton onRotated={setApiKey} />
    </div>
  );
}
