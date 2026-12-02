/** Normalise a request path to its public, clean form: no ".html", no trailing slash. */
export const cleanPath = (pathname: string) =>
  pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';
