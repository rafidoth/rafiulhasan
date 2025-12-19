"use client";
import { Just_Another_Hand, Gloria_Hallelujah } from "next/font/google";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import {
  UserRound,
  BriefcaseBusiness,
  NotebookPen,
  Phone,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Introduction from "@/app/(hero)/hero";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Social from "@/components/general/HeroSocial";
import { getBlogs } from "@/lib/notion";
import Link from "next/link";

const navbarThings = [
  {
    name: "Myself",
    href: "#",
    icon: <UserRound />,
    style: "bg-yellow-400 ",
  },
  {
    name: "Works",
    href: "#",
    icon: <BriefcaseBusiness />,
    style: "bg-blue-500 ",
  },

  {
    name: "Blog",
    href: "#",
    icon: <NotebookPen />,
    style: "bg-rose-600",
  },
  {
    name: "Contact",
    href: "#",
    icon: <Phone />,
    style: "bg-lime-500",
  },
];

function Navbar() {
  return (
    <nav className="absolute w-[400px] h-[90px] bottom-0 left-1/2 transform -translate-x-1/2 mb-8 rounded-2xl bg-accent p-3 flex justify-around items-center gap-2">
      {navbarThings.map((item) => (
        <div
          key={item.name}
          className={cn(
            "w-[20%] h-full  rounded-xl flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform",
          )}
        >
          <Tooltip>
            <TooltipTrigger className="cursor-pointer">
              {item.icon}
            </TooltipTrigger>
            <TooltipContent>{item.name}</TooltipContent>
          </Tooltip>
        </div>
      ))}
    </nav>
  );
}

const justAnotherHand = Just_Another_Hand({
  subsets: ["latin"],
  weight: ["400"],
});
const gloriaHallelujah = Gloria_Hallelujah({
  subsets: ["latin"],
  weight: ["400"],
});
export default function Home() {
  useEffect(() => {
    const fn = async () => {
      const data = await getBlogs();
      console.log("Notion Data:", data);
    };
    fn();
  }, []);
  return (
    <div className="dark flex min-h-screen items-center justify-center bg-zinc-50 font-sans select-none">
      <main className="flex min-h-screen w-full flex-col items-center justify-center py-8 px-16  bg-background text-white">
        <div className="flex relative ">
          <Image
            src="/subject.png"
            alt="Profile Picture"
            width={200}
            height={200}
            className="rounded-full  object-cover left-1/2 transform -translate-x-1/2 top-22 "
          />
          <div
            className={cn(
              "-ml-60 text-4xl -rotate-12 flex flex-col select-none justify-end",
              justAnotherHand.className,
            )}
          >
            <span className={gloriaHallelujah.className}>S Rafiul Hasan</span>
            <span className="text-3xl">Software Developer , 🇧🇩 </span>
          </div>
        </div>
        <Social />
        <Introduction />
        <Link href="/blogs">
          <Button
            className={cn(
              gloriaHallelujah.className,
              "text-2xl cursor-pointer",
            )}
            variant={"ghost"}
          >
            Read Blogs <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </main>
    </div>
  );
}
