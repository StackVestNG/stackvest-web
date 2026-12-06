"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AppDownloadDialog } from "@/components/app-download/app-download-dialog";
import { OPEN_APP_DOWNLOAD_EVENT } from "@/components/app-download/open-app-download";
import { DesktopNavigation } from "./desktop-navigation";
import { DownloadButton } from "./download-button";
import { MobileNavigation } from "./mobile-navigation";
import { NavbarLogo } from "./navbar-logo";
import { useBackgroundBehind } from "./use-background-behind";
import { useCloseOnDesktop } from "./use-close-on-desktop";
import { useDismissibleMenu } from "./use-dismissible-menu";

const MOBILE_MENU = "mobile";

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const downloadDialogRef = useRef<HTMLDialogElement>(null);
  const background = useBackgroundBehind(headerRef);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const isMobileMenuOpen = openMenu === MOBILE_MENU;

  const closeMenu = useCallback(() => setOpenMenu(null), []);
  const toggleMenu = (menu: string) =>
    setOpenMenu((current) => (current === menu ? null : menu));

  const openDownloadDialog = useCallback(() => {
    closeMenu();
    downloadDialogRef.current?.showModal();
  }, [closeMenu]);

  // Lets download buttons elsewhere on the page open the same pop-up.
  useEffect(() => {
    window.addEventListener(OPEN_APP_DOWNLOAD_EVENT, openDownloadDialog);
    return () =>
      window.removeEventListener(OPEN_APP_DOWNLOAD_EVENT, openDownloadDialog);
  }, [openDownloadDialog]);

  useDismissibleMenu(headerRef, openMenu !== null, closeMenu);
  useCloseOnDesktop(isMobileMenuOpen, closeMenu);

  return (
    <>
      <header
        ref={headerRef}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto max-w-7xl px-4 font-sans text-brand-dark lg:px-8"
      >
        {/* Equal side columns keep the menu centered on desktop. */}
        <div className="relative flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* The open mobile menu puts a white background behind the logo. */}
          <NavbarLogo
            background={isMobileMenuOpen ? "light" : background}
            onClick={closeMenu}
          />
          <DesktopNavigation
            background={background}
            openMenu={openMenu}
            onOpen={setOpenMenu}
            onToggle={toggleMenu}
            onClose={closeMenu}
          />
          <div className="pointer-events-auto hidden justify-self-end md:flex">
            <DownloadButton
              background={background}
              onClick={openDownloadDialog}
            />
          </div>
          <MobileNavigation
            isOpen={isMobileMenuOpen}
            onToggle={() => toggleMenu(MOBILE_MENU)}
            onClose={closeMenu}
            onDownload={openDownloadDialog}
          />
        </div>
      </header>
      <AppDownloadDialog ref={downloadDialogRef} />
    </>
  );
}
