import { FaGamepad, FaUsers } from "react-icons/fa";
import { SiAmazon, SiBattledotnet, SiEa, SiEpicgames, SiGogdotcom, SiLinux, SiSteam, SiUbisoft } from "react-icons/si";

/** Turn a react-icons component into a plain SVG string for the DOM overlay. */
function svg(Icon: any, title: string) {
  const el = Icon({}), kids = [el.props.children].flat(3).filter(Boolean);
  const paths = kids.map((k: any) => `<path d="${k.props.d}"/>`).join("");
  return `<svg viewBox="${el.props.attr?.viewBox ?? "0 0 24 24"}" fill="white" width="16" height="16"><title>${title}</title>${paths}</svg>`;
}

export const ICONS: Record<string, string> = {
  steam: svg(SiSteam, "Steam"), legendary: svg(SiEpicgames, "Epic"), gog: svg(SiGogdotcom, "GOG"),
  nile: svg(SiAmazon, "Amazon"), pad: svg(FaGamepad, "Full controller support"),
  family: svg(FaUsers, "Family shared"), ea: svg(SiEa, "EA"), battlenet: svg(SiBattledotnet, "Battle.net"),
  ubisoft: svg(SiUbisoft, "Ubisoft"), linux: svg(SiLinux, "Non-Steam"),
};
