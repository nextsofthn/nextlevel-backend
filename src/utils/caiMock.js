export function generarCaiMock() {
  const rand = () => Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CAI-${rand()}-${rand()}`;
}
