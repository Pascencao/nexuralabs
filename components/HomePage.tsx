import EmbeddedHomePage from "@/components/EmbeddedHomePage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export default function HomePage({ locale }: { locale: Locale }) {
  return <EmbeddedHomePage dict={getDictionary(locale)} />;
}
