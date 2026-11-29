// Repassa /__/auth/* (login Google do Firebase) para o dominio do Firebase,
// para o login funcionar no mesmo dominio do site (necessario no iPhone/Safari).
export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  const target = "https://checklistvirtual.firebaseapp.com" + url.pathname + url.search;
  const headers = new Headers(req.headers);
  headers.delete("host");
  return fetch(target, {
    method: req.method,
    headers,
    body: ["GET", "HEAD"].includes(req.method) ? undefined : req.body,
    redirect: "manual"
  });
}
