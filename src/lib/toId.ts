/** Turns a name into an anchor id, so the planet and the page agree on where things are. */
export const toId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
