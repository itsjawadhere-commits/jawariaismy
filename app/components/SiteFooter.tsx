import NightScene from './NightScene';
import { NavLinks } from './Nav';

interface SiteFooterProps {
  children: React.ReactNode;
  /** The home page ends at sunrise; the other pages stay in the night. */
  dawn?: boolean;
}

export default function SiteFooter({ children, dawn = false }: SiteFooterProps) {
  return (
    <footer className={`site-footer${dawn ? ' at-dawn' : ''}`}>
      {dawn && <div className="sun" aria-hidden="true" />}
      <NightScene dawn={dawn} />
      <div className="footer-text">
        <p>{children}</p>
        <nav aria-label="footer">
          <NavLinks />
        </nav>
      </div>
    </footer>
  );
}
