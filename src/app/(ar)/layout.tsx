import RootShell from '../../components/RootShell';

export { metadata, viewport } from '../../seo/root';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ar-MA">{children}</RootShell>;
}
