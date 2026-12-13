import NotFound from '../views/NotFound';
import RootShell from '../components/RootShell';
import { pageMetadata } from '../seo/next';
import { metadata as root } from '../seo/root';

export { viewport } from '../seo/root';
export const metadata = { ...root, ...pageMetadata('/404') };

export default function GlobalNotFound() {
  return (
    <RootShell lang="fr-MA">
      <NotFound />
    </RootShell>
  );
}
