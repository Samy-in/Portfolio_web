import { Hero } from "@/components/sections/Hero";
import { Approach } from "@/components/sections/Approach";
import { Work } from "@/components/sections/Work";
import { Proof } from "@/components/sections/Proof";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { ActBreak } from "@/components/motion/ActBreak";

/**
 * The page is only an order of acts. Sections hold no content and no state.
 * Dark -> light -> dark, with the light act carrying the scannable facts.
 */
export default function Page() {
  return (
    <>
      <Hero />
      <Approach />
      <ActBreak>
        <Work />
      </ActBreak>
      <Proof />
      <Faq />
      <Contact />
    </>
  );
}
