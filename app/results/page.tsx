import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RecordStack } from "@/components/sections/Proof";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Case Results",
  description:
    "Documented recoveries obtained by Talon Law Group for seriously injured clients. Prior results do not guarantee a similar outcome.",
};

export default function Results() {
  return (
    <>
      <PageHeader lines={["Recent results."]} />
      <RecordStack />
      <CTA />
    </>
  );
}
