import { inject, pageview } from "@vercel/analytics";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createVercelPageviewController,
  pageviewKey,
  sanitizeVercelUrl,
  type VercelPageviewLocation,
} from "../utils/vercelAnalyticsPageviews";

function location(
  path: string,
  fullPath = path,
  params: Record<string, string | string[]> = {},
): VercelPageviewLocation {
  return { path, fullPath, params };
}

function setup() {
  const inject = vi.fn();
  const sendPageview = vi.fn();
  const controller = createVercelPageviewController({ inject, sendPageview });
  return { controller, inject, sendPageview };
}

describe("Vercel Analytics pageviews", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("queues a manual pageview through the installed official API", () => {
    const scripts: Array<{
      src: string;
      dataset: Record<string, string>;
      defer: boolean;
    }> = [];
    vi.stubGlobal("window", {});
    vi.stubGlobal("document", {
      head: {
        querySelector: () => null,
        appendChild: (script: (typeof scripts)[number]) => scripts.push(script),
      },
      createElement: () => ({ src: "", dataset: {}, defer: false }),
    });

    inject({
      mode: "production",
      framework: "nuxt",
      disableAutoTrack: true,
    });
    pageview({ route: "/kontakt", path: "/kontakt" });

    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.src).toBe("/_vercel/insights/script.js");
    expect(scripts[0]?.dataset.disableAutoTrack).toBe("1");
    expect(window.vaq).toEqual([
      ["pageview", { route: "/kontakt", path: "/kontakt" }],
    ]);
  });

  it("sends exactly one initial pageview after Nuxt hydration", () => {
    const { controller, inject, sendPageview } = setup();
    const home = location("/");

    controller.setConsent(true, true, home);
    expect(inject).toHaveBeenCalledTimes(1);
    expect(sendPageview).not.toHaveBeenCalled();

    controller.markNuxtReady(home);
    controller.markNuxtReady(home);
    controller.setConsent(true, true, home);

    expect(inject).toHaveBeenCalledTimes(1);
    expect(sendPageview).toHaveBeenCalledTimes(1);
    expect(sendPageview).toHaveBeenLastCalledWith(home);
  });

  it("sends one pageview for every completed client navigation", () => {
    const { controller, sendPageview } = setup();
    const home = location("/");
    const landing = location("/website-erstellen-lassen");
    const contact = location("/kontakt", "/kontakt?projekt=website");
    const caseStudy = location(
      "/projekte/crispy-billiards",
      "/projekte/crispy-billiards",
      { slug: "crispy-billiards" },
    );

    controller.setConsent(true, true, home);
    controller.markNuxtReady(home);
    controller.navigationCompleted(landing);
    controller.navigationCompleted(contact);
    controller.navigationCompleted(caseStudy);

    expect(sendPageview.mock.calls.map(([route]) => route.fullPath)).toEqual([
      "/",
      "/website-erstellen-lassen",
      "/kontakt?projekt=website",
      "/projekte/crispy-billiards",
    ]);
  });

  it("deduplicates hydration, repeated consent syncs and duplicate hooks", () => {
    const { controller, inject, sendPageview } = setup();
    const landing = location("/website-erstellen-lassen");
    const contact = location("/kontakt", "/kontakt?projekt=website");

    controller.setConsent(true, true, landing);
    controller.setConsent(true, true, landing);
    controller.markNuxtReady(landing);
    controller.markNuxtReady(landing);
    controller.navigationCompleted(landing);
    controller.navigationCompleted(contact);
    controller.navigationCompleted(contact);

    expect(inject).toHaveBeenCalledTimes(1);
    expect(sendPageview).toHaveBeenCalledTimes(2);
  });

  it("waits for initial consent and emits the current route immediately after opt-in", () => {
    const { controller, inject, sendPageview } = setup();
    const landing = location("/website-erstellen-lassen");
    const contact = location("/kontakt", "/kontakt?projekt=website");

    controller.setConsent(true, false, landing);
    controller.markNuxtReady(landing);
    controller.navigationCompleted(contact);

    expect(inject).not.toHaveBeenCalled();
    expect(sendPageview).not.toHaveBeenCalled();

    controller.setConsent(true, true, contact);
    controller.setConsent(true, true, contact);

    expect(inject).toHaveBeenCalledTimes(1);
    expect(sendPageview).toHaveBeenCalledTimes(1);
    expect(sendPageview).toHaveBeenCalledWith(contact);
  });

  it("stops on revocation and starts a fresh consent window on later opt-in", () => {
    const { controller, inject, sendPageview } = setup();
    const home = location("/");
    const landing = location("/website-erstellen-lassen");
    const contact = location("/kontakt", "/kontakt?projekt=website");

    controller.setConsent(true, true, home);
    controller.markNuxtReady(home);
    controller.setConsent(true, false, home);
    controller.navigationCompleted(landing);

    expect(sendPageview).toHaveBeenCalledTimes(1);

    controller.setConsent(true, true, contact);

    expect(inject).toHaveBeenCalledTimes(2);
    expect(sendPageview).toHaveBeenCalledTimes(2);
    expect(sendPageview).toHaveBeenLastCalledWith(contact);
  });

  it("does not touch Google Ads or form-conversion APIs", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag, dataLayer: [] });
    const { controller } = setup();
    const contact = location("/kontakt", "/kontakt?projekt=website");

    controller.setConsent(true, true, contact);
    controller.markNuxtReady(contact);

    expect(gtag).not.toHaveBeenCalled();
  });

  it("does not count in-page anchor jumps as new pageviews", () => {
    const { controller, sendPageview } = setup();
    const landing = location("/website-erstellen-lassen");
    controller.setConsent(true, true, landing);
    controller.markNuxtReady(landing);
    controller.navigationCompleted(
      location("/website-erstellen-lassen", "/website-erstellen-lassen#leistungen"),
    );
    controller.navigationCompleted(
      location("/website-erstellen-lassen", "/website-erstellen-lassen#faq"),
    );
    expect(sendPageview).toHaveBeenCalledTimes(1);
    expect(pageviewKey("/a?x=1#b")).toBe("/a?x=1");
  });

  it("strips click ids and unknown query keys from Vercel URLs", () => {
    expect(
      sanitizeVercelUrl(
        "https://chrisnoltemeier.de/kontakt?projekt=website&gclid=abc&utm_source=google&email=a%40b.de#x",
      ),
    ).toBe("https://chrisnoltemeier.de/kontakt?projekt=website&utm_source=google");
    expect(sanitizeVercelUrl("https://chrisnoltemeier.de/danke")).toBe(
      "https://chrisnoltemeier.de/danke",
    );
    expect(sanitizeVercelUrl("not a url")).toBe("not a url");
  });
});
