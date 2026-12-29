import type { Metadata } from "next";
import { Motion } from "@/components/providers/Motion";
import { About } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Consult } from "@/components/sections/Consult";
import { Fabrics } from "@/components/sections/Fabrics";
import { Finale } from "@/components/sections/Finale";
import { Hero } from "@/components/sections/Hero";
import { Morning } from "@/components/sections/Morning";
import { Motor } from "@/components/sections/Motor";
import { Skylight } from "@/components/sections/Skylight";
import { Steps } from "@/components/sections/Steps";
import { Store } from "@/components/sections/Store";
import { Types } from "@/components/sections/Types";
import { Works } from "@/components/sections/Works";
import { Zebra } from "@/components/sections/Zebra";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Types />
      {/* Một ngày ở nhà: sáng, trưa, chiều, tối */}
      <Morning />
      <Skylight />
      <Zebra />
      <Motor />
      <Fabrics />
      <Works />
      <About />
      <Consult />
      <Steps />
      <Booking />
      <Store />
      <Finale />
      <Motion />
    </>
  );
}
