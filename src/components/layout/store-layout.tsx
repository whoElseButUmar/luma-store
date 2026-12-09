import { Outlet } from "react-router-dom";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";

export function StoreLayout() {
  return (
    <div className="min-h-screen bg-white text-[#111111] dark:bg-zinc-950 dark:text-zinc-100">
      <AnnouncementBar />
      <Header />
      <CartDrawer />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
