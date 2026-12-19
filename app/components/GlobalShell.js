'use client';

import HeaderHUD from './HeaderHUD';
import PageTransition from './PageTransition';
import AgencyFooter from './AgencyFooter';
import { SoundProvider } from './SoundManager';

export default function GlobalShell({ children }) {
  return (
    <SoundProvider>
      <HeaderHUD />
      <PageTransition>
        <main className="pm-page">{children}</main>
      </PageTransition>
      <AgencyFooter />
    </SoundProvider>
  );
}
