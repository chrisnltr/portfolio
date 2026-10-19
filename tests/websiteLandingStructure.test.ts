import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  websiteLandingAboutFacts,
  websiteLandingCostGroups,
  websiteLandingDeliverables,
  websiteLandingFaqItems,
  websiteLandingHeroMedia,
  websiteLandingMoreWork,
  websiteLandingProcessSteps,
  websiteLandingReference,
  websiteLandingSoftware,
  websiteLandingTestimonials,
} from "~/data/websiteLanding";
import { contactPath } from "~/data/navigation";
import { projects } from "~/data/projects";
import { isTurnstileConfigError } from "~/utils/turnstile";

const read = (path: string) => readFileSync(resolve(path), "utf8");

const landingPageSource = read("pages/website-erstellen-lassen.vue");
const heroSource = read("components/landing/WebsiteLandingHero.vue");
const referenceSource = read("components/landing/WebsiteProjectsSection.vue");
const scopeSource = read("components/landing/WebsiteProblemScopeSection.vue");
const softwareSource = read("components/landing/WebsiteSoftwareSection.vue");
const processSource = read("components/landing/WebsiteProcessSection.vue");
const faqSource = read("components/landing/WebsiteFaqSection.vue");
const finalCtaSource = read("components/landing/WebsiteFinalCta.vue");
const mainHeader = read("components/layout/MainHeader.vue");
const homeSource = read("pages/index.vue");

const PRIMARY_CTA = "Kostenloses Erstgespräch anfragen";

describe("website landing structure", () => {
  it("orders sections: hero → reference → scope → software → about/process → FAQ → final", () => {
    const order = [
      "<WebsiteLandingHero",
      "<WebsiteProjectsSection",
      "<WebsiteProblemScopeSection",
      "<WebsiteSoftwareSection",
      "<WebsiteProcessSection",
      "<WebsiteFaqSection",
      "<WebsiteFinalCta",
      "<MainFooter",
    ].map((tag) => landingPageSource.indexOf(tag));
    expect(order.every((index) => index > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("keeps the established anchors for ads sitelinks and in-page navigation", () => {
    expect(referenceSource).toContain('id="website-projekte"');
    expect(scopeSource).toContain('id="leistungen"');
    expect(softwareSource).toContain('id="software"');
    expect(processSource).toContain('id="ablauf"');
    expect(faqSource).toContain('id="faq"');
  });

  it("uses one primary CTA label linking to the website-preselected funnel", () => {
    for (const source of [heroSource, referenceSource, scopeSource, finalCtaSource]) {
      expect(source).toContain("useWebsiteContactLink");
      expect(source).toContain("contactTo");
      expect(source).toContain(PRIMARY_CTA);
    }
    expect(contactPath).toBe("/kontakt");
    expect(read("utils/marketingAttribution.ts")).toContain('projekt: "website"');
  });

  it("tracks every landing CTA with a distinct placement", () => {
    expect(heroSource).toContain('trackWebsiteCta(track, "hero")');
    expect(referenceSource).toContain('trackWebsiteCta(track, "projects")');
    expect(scopeSource).toContain('trackWebsiteCta(track, "pricing")');
    expect(softwareSource).toContain('trackWebsiteCta(track, "software", "software")');
    expect(finalCtaSource).toContain('trackWebsiteCta(track, "final")');
    expect(mainHeader).toContain('trackWebsiteCta(track, "header")');
  });

  it("routes the software add-on to the funnel with software preselected", () => {
    expect(softwareSource).toContain("softwareContactTo");
    expect(read("utils/marketingAttribution.ts")).toContain('projekt: "software"');
  });

  it("shows real released work in the hero, no illustration placeholder", () => {
    expect(heroSource).toContain("websiteLandingHeroMedia");
    expect(heroSource).not.toContain("WebsiteHeroVisual");
    expect(heroSource).toContain('fetchpriority="high"');
    for (const image of [websiteLandingHeroMedia.desktop, websiteLandingHeroMedia.mobile]) {
      expect(existsSync(resolve("public", image.src.slice(1)))).toBe(true);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
      expect(image.alt.length).toBeGreaterThan(20);
    }
    const ls = projects.find((project) => project.slug === "ls-aktivstall");
    expect(ls?.status).toBe("live");
  });

  it("leads with the live LS Aktivstall reference as situation → contribution → result", () => {
    expect(websiteLandingReference.id).toBe("ls-aktivstall");
    expect(websiteLandingReference.steps.map((step) => step.id)).toEqual([
      "situation",
      "contribution",
      "result",
    ]);
  });

  it("labels further work with its real project status (no placeholder media)", () => {
    for (const item of websiteLandingMoreWork) {
      const project = projects.find((entry) => entry.slug === item.id);
      expect(item.status).toBe(project?.content.statusLabel);
    }
    expect(referenceSource).not.toContain("placeholder");
    expect(referenceSource).not.toContain("In Entwicklung");
  });

  it("describes Hardware Management as training project, not as client reference", () => {
    const hardware = websiteLandingSoftware.references.find(
      (item) => item.id === "hardware-management",
    );
    expect(hardware?.context).toContain("Abschlussprojekt");
    const stall = websiteLandingSoftware.references.find(
      (item) => item.id === "stallzentrale",
    );
    expect(stall?.context).toBe("Pilotbetrieb");
    expect(existsSync(resolve("public", websiteLandingSoftware.image.src.slice(1)))).toBe(true);
  });

  it("separates scope, extras and running costs without publishing prices", () => {
    expect(websiteLandingDeliverables).toHaveLength(5);
    expect(websiteLandingCostGroups.map((group) => group.id)).toEqual([
      "drivers",
      "extras",
      "running",
    ]);
    const allText = JSON.stringify([websiteLandingCostGroups, websiteLandingFaqItems]);
    expect(allText).not.toMatch(/\d\s?€|\bEUR\b|ab \d/);
  });

  it("shows the process as four visible steps (no tabs, no autoplay)", () => {
    expect(websiteLandingProcessSteps.map((step) => step.id)).toEqual([
      "request",
      "call",
      "offer",
      "build",
    ]);
    for (const step of websiteLandingProcessSteps) {
      expect(step.you.length).toBeGreaterThan(10);
      expect(step.me.length).toBeGreaterThan(10);
    }
    expect(processSource).not.toContain('role="tablist"');
    expect(processSource).not.toContain("setInterval");
    expect(websiteLandingAboutFacts.map((fact) => fact.id)).toContain("training");
  });

  it("answers the key objections in the FAQ with unique ids", () => {
    const ids = websiteLandingFaqItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ["cost", "running-costs", "duration", "existing", "content", "editing", "remote", "features"]) {
      expect(ids).toContain(id);
    }
    expect(faqSource).toContain(":aria-expanded=");
    expect(faqSource).toContain(":aria-controls=");
    expect(faqSource).toContain("prefers-reduced-motion");
  });

  it("does not highlight 'Startseite' on the landing header", () => {
    expect(mainHeader).toContain("landingNavItems");
    expect(mainHeader).toContain('v-if="isWebsiteLandingPage"');
    expect(mainHeader).toContain("websiteContactQuery");
  });

  it("keeps testimonials disabled until approvals exist", () => {
    expect(websiteLandingTestimonials.every((item) => item.isDraft)).toBe(true);
    expect(landingPageSource).toMatch(/<!--[\s\S]*<TestimonialsSection \/>[\s\S]*-->/);
  });

  it("does not alter the homepage composition", () => {
    expect(homeSource).not.toContain("WebsiteFaqSection");
    expect(homeSource).not.toContain("WebsiteFinalCta");
    expect(homeSource).toContain("HeroSection");
    expect(homeSource).toContain("ServicesSection");
  });
});

describe("contact funnel safeguards", () => {
  const funnel = read("components/contact/ContactFunnel.vue");
  const api = read("server/api/contact.post.ts");

  it("fires success tracking only after the API call resolved", () => {
    const fetchIndex = funnel.indexOf('$fetch("/api/contact"');
    const catchReturn = funnel.indexOf("return;", funnel.indexOf("} catch (err: unknown)"));
    const successIndex = funnel.indexOf('track("contact_form_submit_success"');
    expect(fetchIndex).toBeGreaterThan(-1);
    expect(successIndex).toBeGreaterThan(catchReturn);
    expect(catchReturn).toBeGreaterThan(fetchIndex);
  });

  it("guards against double submission synchronously", () => {
    expect(funnel).toContain("if (loading.value || submitted.value || !turnstileSiteKey.value) return;");
  });

  it("keeps privacy checkbox, honeypot and Turnstile in the form", () => {
    expect(funnel).toContain('id="funnel-privacy"');
    expect(funnel).toContain("honeypotId");
    expect(funnel).toContain("ContactTurnstileWidget");
    expect(funnel).toContain("validationPrivacyRequired");
  });

  it("does not require a budget to contact", () => {
    expect(funnel).not.toContain("validationBudgetRequired");
    expect(funnel).toContain("budgetNotProvided");
  });

  it("limits the local mail test adapter to dev builds", () => {
    expect(api).toContain("import.meta.dev ? process.env.CONTACT_MAIL_TRANSPORT : undefined");
    expect(api).toContain("verifyTurnstileToken");
    expect(api.indexOf("verifyTurnstileToken(\n")).toBeLessThan(api.indexOf("devTransport ==="));
  });

  it("classifies Turnstile configuration errors (e.g. 110200 unauthorized hostname)", () => {
    expect(isTurnstileConfigError("110200")).toBe(true);
    expect(isTurnstileConfigError("110100")).toBe(true);
    expect(isTurnstileConfigError("600010")).toBe(false);
    expect(isTurnstileConfigError(undefined)).toBe(false);
  });

  it("offers a direct email fallback when Turnstile is unavailable", () => {
    const widget = read("components/contact/TurnstileWidget.vue");
    expect(widget).toContain('emit("error"');
    expect(widget).toContain('"script-load"');
    expect(funnel).toContain('@error="onTurnstileError"');
    expect(funnel).toContain("mailFallbackHref");
    expect(funnel).toContain("turnstileUnavailableBody");
  });

  it("logs Turnstile rejections with codes only", () => {
    expect(api).toContain('"error-codes"');
    expect(api).toContain("Turnstile verification rejected");
  });
});
