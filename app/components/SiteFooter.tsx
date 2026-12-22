import { WinterScene } from './ChristmasDecor';

export default function SiteFooter({ children }: { children: React.ReactNode }) {
  return (
    <footer className="site-footer">
      <WinterScene />
      <p>{children}</p>
    </footer>
  );
}
