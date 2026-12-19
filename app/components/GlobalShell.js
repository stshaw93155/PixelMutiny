import HeaderHUD from './HeaderHUD';
import AgencyFooter from './AgencyFooter';

export default function GlobalShell({ children }) {
  return (
    <>
      <HeaderHUD />
      <main className="page-main">{children}</main>
      <AgencyFooter />
    </>
  );
}
