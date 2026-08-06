# Flowy Frontend

Site estático do Flowy. Em `localhost` ou `127.0.0.1`, ele chama automaticamente `http://localhost:3000`; em produção, usa a API publicada. Para substituir isso, defina `window.FLOWY_API_URL` antes de carregar `js/api.js`.

Para desenvolvimento, sirva esta pasta com um servidor estático (por exemplo, a extensão Live Server) e permita a origem correspondente em `FRONTEND_ORIGIN` no backend.
