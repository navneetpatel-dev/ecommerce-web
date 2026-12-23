import { useRef } from "react";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS, ROLES } from "@/shared/constants/labels";
import type { Category, CurrentUser } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useIsAuthenticated } from "@/shared/hooks/auth/useRequireAuth.hook";
import { AnimatePresence, motion } from "motion/react";
import { useDismissDrag } from "@/shared/hooks/ui/useDismissDrag.hook";
import {
  BACKDROP_TRANSITION,
  DRAWER_TRANSITION,
} from "@/shared/constants/motion/overlayMotion";
import { useModalOverlay } from "@/shared/hooks/ui/useModalOverlay.hook";
import { MobileNavCategoryTree } from "./MobileNavCategoryTree.component";
import { MobileNavLinkGroup } from "./MobileNavLinkGroup.component";
import {
  CUSTOMER_ACCOUNT_LINKS,
  CUSTOMER_HELP_LINKS,
  CUSTOMER_MONEY_LINKS,
  CUSTOMER_ORDER_LINKS,
  GUEST_ORDER_LINKS,
  SHOP_LINKS,
} from "../../constants/mobile-nav/mobileNavLinks";
import { mobileNavDrawerStyles as styles } from "../../styles/mobile-nav/mobileNavDrawer.styles";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  currentUser: CurrentUser | null;
  categories: Category[];
}

export function MobileNavDrawer({
  open,
  onClose,
  currentUser,
  categories,
}: MobileNavDrawerProps) {
  const authBootstrapped = useAuthStore((s) => s.authBootstrapped);
  const isAuthenticated = useIsAuthenticated();
  const isCustomer =
    authBootstrapped && isAuthenticated && currentUser?.role === ROLES.CUSTOMER;
  const orderLinks = isCustomer ? CUSTOMER_ORDER_LINKS : GUEST_ORDER_LINKS;
  const panelRef = useRef<HTMLDivElement>(null);
  useModalOverlay({ open, onClose, panelRef });
  const drag = useDismissDrag({ edge: "left", onClose });

  return (
    <AnimatePresence>
      {open ? (
        <div key="drawer" className={styles.overlayWrapper}>
          {/* Hidden, untabbable close target: click-outside still closes, without a
          click handler on a static element. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, pointerEvents: "auto" }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={BACKDROP_TRANSITION}
            className={styles.backdropFade}
          >
            <motion.div
              style={{ opacity: drag.backdropOpacity }}
              className={styles.backdropFade}
            >
              <Button
                type="button"
                variant="ghost"
                tabIndex={-1}
                aria-hidden
                onClick={onClose}
                className={styles.backdrop}
              />
            </motion.div>
          </motion.div>
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={LABELS.menu}
            className={styles.drawer}
            initial={{ x: "-100%" }}
            animate={{ x: 0, pointerEvents: "auto" }}
            exit={{ x: "-100%", pointerEvents: "none" }}
            transition={DRAWER_TRANSITION}
            style={{ x: drag.offset }}
            {...drag.panelProps}
          >
            <div className={styles.header}>
              <h2 className={styles.title}>{LABELS.menu}</h2>
              <IconCloseButton
                variant="dialog"
                label={LABELS.closeMenu}
                className={styles.closeButton}
                onClick={onClose}
              />
            </div>

            <nav aria-label={LABELS.menu} className={styles.nav}>
              <MobileNavLinkGroup
                title={LABELS.accountMenuShopping}
                links={SHOP_LINKS}
                onNavigate={onClose}
              >
                <MobileNavCategoryTree
                  categories={categories}
                  onNavigate={onClose}
                />
              </MobileNavLinkGroup>

              <MobileNavLinkGroup
                title={LABELS.ordersAndActivity}
                links={orderLinks}
                onNavigate={onClose}
              />

              {!authBootstrapped ? (
                <div className={styles.skeletonWrapper}>
                  <Skeleton className={styles.skeletonTitle} />
                  <Skeleton className={styles.skeletonItem} />
                  <Skeleton className={styles.skeletonItem} />
                </div>
              ) : null}

              {isCustomer ? (
                <>
                  <MobileNavLinkGroup
                    title={LABELS.accountMenuAccount}
                    links={CUSTOMER_ACCOUNT_LINKS}
                    onNavigate={onClose}
                  />
                  <MobileNavLinkGroup
                    title={LABELS.accountMenuMoney}
                    links={CUSTOMER_MONEY_LINKS}
                    onNavigate={onClose}
                  />
                  <MobileNavLinkGroup
                    title={LABELS.customerService}
                    links={CUSTOMER_HELP_LINKS}
                    onNavigate={onClose}
                  />
                </>
              ) : null}

              {authBootstrapped && !isAuthenticated ? (
                <Link
                  href={PATHS.login}
                  onClick={onClose}
                  className={styles.loginLink}
                >
                  <LogIn
                    className={styles.navIcon}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  {LABELS.logIn}
                </Link>
              ) : null}
            </nav>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
