import HeaderHUD from './HeaderHUD';
import AgencyFooter from './AgencyFooter';

export default function GlobalShell({ children }) {
  return (
    <>
      <HeaderHUD />
      <main className="pm-main pm-main--with-strip">{children}</main>
      <AgencyFooter />
    </>
  );
}
