export const byId = (id: string) => (p: { id: string }) => p.id === id;
export const notById = (id: string) => (p: { id: string }) => p.id !== id;
