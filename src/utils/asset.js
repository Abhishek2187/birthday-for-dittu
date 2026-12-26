// Resolves a path inside /public so it works both under `vite` and in the single-file build.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
