import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: tStatic("Sera ya Faragha — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Jinsi SwiftTech Tz inavyokusanya, kutumia na kulinda taarifa zako."),
      },
    ],
  }),
  component: () => (
    <LegalPage
      eyebrow="Sera ya Faragha"
      title="Taarifa zako, kwa uwazi."
      intro="Ukurasa huu unaeleza taarifa tunazokusanya unapotumia SwiftTech Tz, kwa nini tunazihitaji na haki ulizonazo."
      updated="7 Des 2026"
      sections={SECTIONS}
    />
  ),
});

const SECTIONS: LegalSection[] = [
  {
    id: "tunachokusanya",
    title: "Taarifa tunazokusanya",
    body: [
      "Akaunti: jina, barua pepe, namba ya simu, chuo, mwaka wa masomo, kiwango cha ujuzi na timu unazochagua.",
      "Fomu: ujumbe wa mawasiliano, maombi ya huduma au bei, na barua pepe unayoweka kupokea habari mpya.",
      "Matumizi ya jukwaa: kozi ulizojiunga nazo na maendeleo yako, machapisho, maoni na miradi unayoshiriki kwenye timu.",
    ],
  },
  {
    id: "matumizi",
    title: "Tunavyotumia taarifa",
    body: [
      "Kukupa huduma uliyoomba: kujibu ujumbe, kuandaa bei, kukuunganisha na timu na kufuatilia kozi zako.",
      "Kukutumia habari za vifaa, kits, kozi na matukio pale ulipojiandikisha. Unaweza kujitoa wakati wowote.",
      "Kulinda jumuiya: kudhibiti maudhui yasiyofaa na kuzuia matumizi mabaya ya jukwaa.",
    ],
  },
  {
    id: "kushiriki",
    title: "Nani anaona taarifa zako",
    body: [
      "Hatuuzi taarifa zako. Wanachama wa timu yako wanaona jina lako, chuo, kiwango cha ujuzi na machapisho yako ndani ya timu.",
      "Barua pepe na namba ya simu zinaonekana kwa wasimamizi wa SwiftTech Tz pekee.",
      "Taarifa zinahifadhiwa kwenye huduma ya database ya Supabase inayolindwa kwa sheria za ufikiaji.",
    ],
  },
  {
    id: "kivinjari",
    title: "Hifadhi kwenye kivinjari",
    body: [
      "Tunahifadhi kwenye kivinjari chako lugha uliyochagua, mandhari (mwanga au giza), kikao cha kuingia na mara ya mwisho ulipotembelea timu. Hatutumii vidakuzi vya matangazo.",
    ],
  },
  {
    id: "haki",
    title: "Haki zako",
    body: [
      "Unaweza kuomba kuona, kusahihisha au kufuta taarifa zako, au kujitoa kwenye barua pepe za habari, kwa kuwasiliana nasi.",
      "Tutajibu ombi lako haraka iwezekanavyo baada ya kuthibitisha kuwa akaunti ni yako.",
    ],
  },
  {
    id: "mabadiliko",
    title: "Mabadiliko ya sera hii",
    body: [
      "Tunaweza kusasisha sera hii kadiri huduma zetu zinavyobadilika. Tarehe iliyo juu ya ukurasa inaonyesha toleo la karibuni.",
    ],
  },
];
