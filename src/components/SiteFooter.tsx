import { profile } from "../profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
