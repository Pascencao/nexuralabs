import Hero from "@/components/home/Hero";
import Challenges from "@/components/home/Challenges";
import NexuraWay from "@/components/home/NexuraWay";
import MissionFlow from "@/components/home/MissionFlow";
import HowItStarts from "@/components/home/HowItStarts";
import Commitments from "@/components/home/Commitments";
import MissionLog from "@/components/home/MissionLog";
import Who from "@/components/home/Who";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

/** Home "Your Tech Paladin": quiénes somos, qué desafíos tomamos y cuál es el siguiente paso. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Challenges />
      <NexuraWay />
      <MissionFlow />
      <HowItStarts />
      <Commitments />
      <MissionLog />
      <Who />
      <Faq />
      <Contact />
    </>
  );
}
