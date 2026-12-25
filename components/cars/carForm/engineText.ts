/** The API keeps the engine as one text, "2.0L Turbo". The form shows it as two fields. */
export function splitEngine(engine: string) {
  const match = engine.match(/^(\d+(?:\.\d+)?)\s*L\b\s*(.*)$/i);
  if (!match) return { volume: "", description: engine };
  return { volume: match[1], description: match[2] };
}

export function joinEngine(volume: string, description: string) {
  const volumeText = volume && `${volume}L`;
  return [volumeText, description.trim()].filter(Boolean).join(" ");
}
