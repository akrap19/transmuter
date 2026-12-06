import { WalletAppLayout } from "@/components/solana/wallet-app-layout";
import type { ReactNode } from "react";

export default function MyCoinsLayout({ children }: { children: ReactNode }) {
  return <WalletAppLayout>{children}</WalletAppLayout>;
}
