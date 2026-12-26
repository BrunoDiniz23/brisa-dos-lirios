import bikiniAreia from "@/assets/images/lirios_bikini_areia_1798294771211.jpg";
import bikiniPerola from "@/assets/images/lirios_bikini_perola_1798294156015.jpg";
import bikiniRosa from "@/assets/images/lirios_bikini_rosa_1798294156278.jpg";
import bikiniSalvia from "@/assets/images/lirios_bikini_salvia_1798294157029.jpg";
import browRitual from "@/assets/images/lirios_brow_ritual_1798294772795.jpg";
import heroEditorial from "@/assets/images/lirios_hero_editorial_1798294156484.jpg";
import kitAlgodao from "@/assets/images/lirios_kit_algodao_1798294771180.jpg";
import lilyBanner from "@/assets/images/lirios_logo_lily_banner_1798294772841.jpg";
import lookbookPraia from "@/assets/images/lirios_lookbook_praia_1798294772014.jpg";
import saidaPareo from "@/assets/images/lirios_saida_pareo_1798294771643.jpg";
import studioBrows from "@/assets/images/lirios_studio_brows_1798294157253.jpg";
import studioLashes from "@/assets/images/lirios_studio_lashes_1798294157704.jpg";
import type { LiriosImageKey } from "@/lib/lirios-data";

export const LIRIOS_MEDIA: Record<LiriosImageKey, string> = {
  perola: bikiniPerola,
  rosa: bikiniRosa,
  salvia: bikiniSalvia,
  areia: bikiniAreia,
  pareo: saidaPareo,
  kit: kitAlgodao,
  hero: heroEditorial,
  lookbook: lookbookPraia,
  banner: lilyBanner,
  brows: studioBrows,
  lashes: studioLashes,
  ritual: browRitual,
};
