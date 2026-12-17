import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: tStatic("Masharti ya Matumizi — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Masharti ya kutumia tovuti, Academy na Kituo cha Mwanafunzi cha SwiftTech Tz.",
        ),
      },
    ],
  }),
  component: () => (
    <LegalPage
      eyebrow="Masharti ya Matumizi"
      title="Masharti ya kutumia SwiftTech Tz."
      intro="Kwa kutumia tovuti, Academy na Kituo cha Mwanafunzi, unakubali masharti yafuatayo."
      updated="7 Des 2026"
      sections={SECTIONS}
    />
  ),
});

const SECTIONS: LegalSection[] = [
  {
    id: "akaunti",
    title: "Akaunti yako",
    body: [
      "Weka taarifa sahihi unapojisajili na linda nenosiri lako. Unawajibika kwa shughuli zinazofanywa kupitia akaunti yako.",
    ],
  },
  {
    id: "jumuiya",
    title: "Tabia kwenye jumuiya",
    body: [
      "Heshimu wanachama wengine. Usichapishe matusi, barua taka, udanganyifu, maudhui hatari au kazi ya mtu mwingine bila ruhusa.",
      "Wasimamizi wanaweza kuficha maudhui yanayokiuka masharti haya na kusimamisha akaunti zinazorudia makosa.",
    ],
  },
  {
    id: "maudhui",
    title: "Maudhui unayochapisha",
    body: [
      "Mawazo, miradi na picha unazochapisha zinabaki kuwa zako. Kwa kuzichapisha, unaruhusu zionekane kwa wanachama wa timu husika ndani ya jukwaa.",
    ],
  },
  {
    id: "vifaa",
    title: "Vifaa, bei na huduma",
    body: [
      "Bei na upatikanaji wa vifaa unaothibitishwa na timu yetu ndio unaotumika. Maelezo kwenye tovuti ni ya mwongozo na yanaweza kubadilika.",
      "Kazi za huduma za uhandisi zinaanza baada ya kukubaliana wigo, gharama na muda.",
    ],
  },
  {
    id: "academy",
    title: "Academy",
    body: [
      "Maudhui ya kozi ni kwa matumizi yako binafsi ya kujifunza. Usiyasambaze upya bila ruhusa ya SwiftTech Tz.",
    ],
  },
  {
    id: "usalama",
    title: "Usalama kwenye kazi za vitendo",
    body: [
      "Kazi za elektroniki na umeme zinaweza kuwa hatari. Fuata maelekezo ya usalama, tumia vifaa sahihi na pata usimamizi unapofanya kazi na umeme mkubwa.",
    ],
  },
  {
    id: "mabadiliko",
    title: "Mabadiliko ya masharti",
    body: [
      "Tunaweza kusasisha masharti haya. Kuendelea kutumia jukwaa baada ya mabadiliko kunamaanisha unakubali toleo jipya.",
    ],
  },
];
