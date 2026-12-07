import { defaultSiteSettings, layoutDefaultOrders, type SiteSettings } from "./website-types";

export function resolveSectionOrder(settings: SiteSettings) {
  // Old settings saved Classic's order even when a different preset was chosen.
  return settings.sectionOrderMode !== "custom" &&
    settings.sectionOrder.join() === defaultSiteSettings.sectionOrder.join()
    ? layoutDefaultOrders[settings.layoutFamily]
    : settings.sectionOrder;
}
