import { analytics } from "@/config/analytics";
import { site } from "@/config/site";

import { googleMapsHref, telegramHref, yandexMapsHref } from "./links";

const { yandexMetrikaId, googleTagManagerId } = analytics;
const siteHost = site.url.replace(/^https?:\/\//, "");

const metrika = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js?id=${yandexMetrikaId}","ym");ym(${yandexMetrikaId},"init",{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});`;

const tagManager = `(function(w,d,s,l,i){w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i;f.parentNode.insertBefore(j,f)})(window,document,"script","dataLayer","${googleTagManagerId}");`;

/** Код счётчиков для <head>. null — счётчики не настроены. */
export const analyticsScript =
  siteHost && (yandexMetrikaId || googleTagManagerId)
    ? `if(location.hostname==="${siteHost}"){window.dataLayer=window.dataLayer||[];${googleTagManagerId ? tagManager : ""}${yandexMetrikaId ? metrika : ""}}`
    : null;

/** Идентификаторы целей. Такие же должны быть в Метрике («JavaScript-событие»). */
type Goal = "call" | "telegram" | "whatsapp" | "map";

function goalForLink(href: string): Goal | null {
  if (href.startsWith("tel:")) return "call";
  if (href === telegramHref) return "telegram";
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href === googleMapsHref || href === yandexMapsHref) return "map";
  return null;
}

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  ym?: (id: number, method: "reachGoal", goal: Goal) => void;
};

/** Один обработчик на всю страницу: новые кнопки с такими ссылками учтутся сами. */
export function trackGoals() {
  const onClick = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    const goal = link && goalForLink(link.getAttribute("href") ?? "");
    if (!goal) return;
    const { ym, dataLayer } = window as AnalyticsWindow;
    ym?.(Number(yandexMetrikaId), "reachGoal", goal);
    dataLayer?.push({ event: goal });
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
