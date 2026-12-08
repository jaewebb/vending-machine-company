"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { Header } from "~/app/_components/header";
import { MainWrapper } from "~/app/_components/layout/mainWrapper";
import { PageWrapper } from "~/app/_components/layout/pageWrapper";
import { Sidebar } from "~/app/_components/sidebar/sidebar";
import { Toast } from "~/app/_components/ui/toast/toast";
import { useSession } from "~/app/auth-client";

export function Wrapper({ children }: { children: ReactNode }) {
  const router = useRouter();
  const toastManager = BaseToast.createToastManager();
  const { data: session, isPending } = useSession();

  const [sidebarIsOpen, setSidebarIsOpen] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop) setSidebarIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/sign-in");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user)
    return (
      <div className="flex justify-center items-center h-full w-full bg-primary-gradient text-primary">
        <LoaderCircle aria-label="loading" className="animate-spin" size="100" />
      </div>
    );

  return (
    <BaseToast.Provider toastManager={toastManager}>
      <PageWrapper>
        <div className={`${sidebarIsOpen && "md:w-1/6 w-dvw"} min-w-fit shrink-0 bg-slate-900`}>
          <Sidebar isOpen={sidebarIsOpen} setIsOpen={setSidebarIsOpen} />
        </div>
        <div className="flex flex-col w-full min-w-0 min-h-0 overflow-hidden bg-primary-gradient">
          <Header companyName="Vending Machine Company" />
          <MainWrapper>{children}</MainWrapper>
        </div>
        <Toast />
      </PageWrapper>
    </BaseToast.Provider>
  );
}
