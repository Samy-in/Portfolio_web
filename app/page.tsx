import { BoardRail } from "@/components/board/BoardRail";
import { Departures } from "@/components/sections/Departures";
import { Notices } from "@/components/sections/Notices";
import { RollingStock } from "@/components/sections/RollingStock";
import { EndOfLine } from "@/components/sections/EndOfLine";

/**
 * One board. Sections are board regions, added or reordered here; none of them
 * hold content, and none of them own a clock.
 */
export default function Page() {
  return (
    <main className="w-full pb-4">
      <BoardRail />
      <Departures />
      <Notices />
      <RollingStock />
      <EndOfLine />
    </main>
  );
}
