import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { WelcomeScreen, welcomeCopy } from "../src/welcome/WelcomeScreen";

describe("S01 welcome markup", () => {
  const html = renderToStaticMarkup(<WelcomeScreen startHref="/business" />);

  test("Thai page with the logo, one h1 and the pilot scope", () => {
    expect(html).toContain('lang="th"');
    expect(html).toContain('alt="BMA Ready"');
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain(welcomeCopy.title);
    expect(html).toContain(welcomeCopy.scopeStrong);
  });

  test("the single primary action starts S02 without preselecting any fact", () => {
    expect(html).toContain(`href="/business"`);
    expect(html).toContain(welcomeCopy.start);
    expect(html).not.toMatch(/href="\/business\?/);
    expect(html).not.toContain("<form");
  });

  test("privacy note is shown and the catalogue link stays hidden until S19 exists", () => {
    expect(html).toContain(welcomeCopy.privacy);
    expect(html).not.toContain(welcomeCopy.browse);
    expect(renderToStaticMarkup(<WelcomeScreen startHref="/b" browseHref="/services" />)).toContain(
      welcomeCopy.browse,
    );
  });
});
