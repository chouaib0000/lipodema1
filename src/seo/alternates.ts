// Only the paths that exist in several languages, as a small plain object. It is computed on
// the server and handed to the language switcher as a prop: importing the full route table
// from a client component would ship every guide article to every visitor.
import { ROUTES } from './routes';

export type Alternates = Record<string, Record<string, string>>;

export const ALTERNATES: Alternates = Object.fromEntries(
  ROUTES.filter((r) => r.alternates).map((r) => [r.path, Object.fromEntries(r.alternates!.map((a) => [a.hreflang, a.path]))]),
);
