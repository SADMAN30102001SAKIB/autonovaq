import type { Lang } from "@/lib/i18n";
import type { VisualKey } from "@/lib/stories";
import TimeTravel from "./TimeTravel";
import ChatDemo from "./ChatDemo";
import { ScaleViz, BandwidthViz, EdgeMap, ImageSearchViz } from "./visuals";
import { OrderFlow, RiderTrack, StockViz, AdLive, TrackingStream, ProfitViz, FraudViz, TeamFeed, SpeedViz } from "./viz";

export default function StoryVisual({ k, lang, large = false }: { k: VisualKey; lang: Lang; large?: boolean }) {
  switch (k) {
    case "orders":
      return <OrderFlow lang={lang} />;
    case "rider":
      return <RiderTrack lang={lang} />;
    case "stock":
      return <StockViz lang={lang} />;
    case "chat":
      return <ChatDemo lang={lang} compact={!large} />;
    case "image":
      return <ImageSearchViz lang={lang} />;
    case "ads":
      return <AdLive lang={lang} />;
    case "tracking":
      return <TrackingStream lang={lang} />;
    case "profit":
      return <ProfitViz lang={lang} />;
    case "fraud":
      return <FraudViz lang={lang} />;
    case "timetravel":
      return <TimeTravel lang={lang} compact={!large} />;
    case "scale":
      return <ScaleViz lang={lang} />;
    case "bandwidth":
      return <BandwidthViz lang={lang} />;
    case "edge":
      return <EdgeMap lang={lang} tall={large} />;
    case "speed":
      return <SpeedViz lang={lang} />;
    case "team":
      return <TeamFeed lang={lang} />;
  }
}
