import { WalletShell } from "@/components/solana/wallet-shell";
import type { ReactNode } from "react";

/** Wallet adapter and header connect control, only on routes that need them. */
export function WalletAppLayout({ children }: { children: ReactNode }) {
  return <WalletShell>{children}</WalletShell>;
}
