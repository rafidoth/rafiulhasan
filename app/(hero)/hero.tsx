import TechnologiesShowCaseHome from "@/components/general/TechnologiesShowCaseHome";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Link from "next/link";
const Introduction = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-2 my-[50px] md:w-[80%] lg:w-[70%] mx-auto">
      {/* --- BOTTOM ROW (2 Items) --- */}
      {/* Each item spans 3 columns (3+3 = 6) */}
      <div className="md:col-span-3 bg-accent px-6 py-6 rounded-xl flex flex-col justify-between h-full hover:bg-primary/20 cursor-pointer ">
        <div className="flex flex-col xl:flex-row justify-between gap-4">
          <div className="flex flex-col w-full xl:w-1/2">
            <div className="flex items-center">
              <p className="font-semibold text-2xl">Jigao</p>
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer text-primary ml-2"
              >
                <ArrowUpRight />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              AI powered SaaS Platform to generate questions, conducting exams
              or exporting them for offline.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-y-2 w-full xl:w-auto">
            <Button className="cursor-pointer w-full">
              See All Works <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button className="cursor-pointer w-full" variant={"ghost"}>
              View Details
            </Button>
          </div>
        </div>

        <div className="w-full flex justify-center mt-6">
          <CarouselWorks />
        </div>
      </div>
      <div className="md:col-span-3 bg-accent p-2 rounded-xl h-full min-h-[200px]">
        {/* Technologies*/}
        <TechnologiesShowCaseHome />
      </div>
    </div>
  );
};

export function CarouselWorks() {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pl-2 basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

const Location = () => {
  return (
    // Changed w-fit to w-full and added h-full
    <div className="hover:bg-primary/20  cursor-pointer w-full h-full bg-accent rounded-xl px-6 py-4 flex flex-col justify-center">
      <div>
        <span className="text-xl font-semibold">Dhaka, Bangladesh 🇧🇩</span>
      </div>
      <span className="text-sm text-muted-foreground mt-1">
        Currently living here, open to work remotely or relocate.
      </span>
    </div>
  );
};

const WorkTitle = () => {
  return (
    <div className="hover:bg-primary/20  cursor-pointer w-full h-full bg-accent rounded-xl px-6 py-4 flex flex-col justify-center">
      <div>
        <span className="text-xl font-semibold">Web & Mobile</span>
      </div>
      <span className="text-sm text-muted-foreground mt-1">
        I love to build full stack solutions that solve real-world problems.
      </span>
    </div>
  );
};

export default Introduction;
