"use client";

import { DrawerBody } from "@/components/cart/cart-drawer";
import { ProductPanel } from "@/components/shop/product-panel";
import { CONTROLE_OK, INSTELLINGEN, TOEGESTAAN, winkelData } from "./fixtures-medewerker";

const noop = () => undefined;

/** The product panel, open on the softshell jacket (needs callbacks, so client-side). */
export function WinkelPaneelView() {
  return (
    <ProductPanel
      p={winkelData().products[0]!}
      display="euro"
      settings={INSTELLINGEN}
      allowance={TOEGESTAAN}
      canOrder
      preview={false}
      manager={false}
      forName={null}
      onClose={noop}
      onFavorite={noop}
    />
  );
}

/** The cart drawer with the example lines and a fixed server verdict. */
export function WagenPaneelView() {
  return <DrawerBody onClose={noop} demoCheck={CONTROLE_OK} />;
}
