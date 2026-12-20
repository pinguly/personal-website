// SPDX-License-Identifier: CC-BY-SA-3.0
// Copyright (c) 2026 Nicolas Faross.
// Adapts "American Mathematical Society (numeric)" by the American Mathematical
// Society, with contributions by Lucian Chauvin and Patrick O'Brien.
// Source: https://github.com/citation-style-language/styles/blob/master/american-mathematical-society-numeric.csl
// Licence: https://creativecommons.org/licenses/by-sa/3.0/
// See THIRD_PARTY_NOTICES.md for the adaptation details and retained attribution.

import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { Cite, plugins } from "@citation-js/core";
import "@citation-js/plugin-bibtex";
import "@citation-js/plugin-csl";

// Adapt the upstream AMS bibliography to a venue-only line. Titles, authors,
// years and numbering belong to the existing template. Retain the additional
// series, article-number and publication-note details used by this site.
// Share field formatting between journals and conference proceedings.
const venueMacros = `
  <macro name="venue-volume">
    <group delimiter=" ">
      <label variable="volume" form="short"/>
      <text variable="volume"/>
    </group>
  </macro>
  <macro name="venue-pages">
    <group delimiter=" ">
      <label variable="page" form="short"/>
      <text variable="page"/>
    </group>
  </macro>`;

const venueBibliography = `
  <bibliography>
    <layout>
      <group delimiter=", ">
        <choose>
          <if type="article-journal">
            <group delimiter=", ">
              <text variable="container-title"/>
              <text macro="venue-volume"/>
              <group delimiter=" ">
                <label variable="issue" form="short"/>
                <text variable="issue"/>
              </group>
              <choose>
                <if variable="number">
                  <group delimiter=" ">
                    <text term="article-locator" text-case="capitalize-first"/>
                    <text variable="number"/>
                  </group>
                </if>
                <else>
                  <text macro="venue-pages"/>
                </else>
              </choose>
            </group>
          </if>
          <else-if type="chapter paper-conference" match="any">
            <group delimiter=", ">
              <group delimiter=" ">
                <text term="in"/>
                <text variable="container-title"/>
                <text macro="editor" prefix="(" suffix=")"/>
              </group>
              <text variable="collection-title"/>
              <text macro="venue-volume"/>
              <text macro="publisher"/>
              <text macro="venue-pages"/>
            </group>
          </else-if>
          <else-if type="thesis">
            <text variable="genre"/>
            <text variable="publisher"/>
          </else-if>
          <else>
            <text macro="edition"/>
            <text macro="locators"/>
            <text macro="publisher"/>
          </else>
        </choose>
        <text variable="status"/>
        <text variable="note"/>
      </group>
    </layout>
  </bibliography>`;

const styles = plugins.config.get("@csl").styles;

const badgeTypes = {
  "article-journal": "Journal",
  "paper-conference": "Conference",
  thesis: "Thesis",
  article: "Preprint",
  document: "Preprint",
  manuscript: "Preprint",
  report: "Preprint"
};

function displayName(name) {
  if (name.literal) return name.literal;
  const fullName = [
    name.given,
    name["dropping-particle"],
    name["non-dropping-particle"],
    name.family
  ].filter(Boolean).join(" ");
  return [fullName, name.suffix].filter(Boolean).join(", ");
}

export default async function () {
  const [bibtex, optionsText, amsStyle] = await Promise.all([
    readFile(new URL("./references.bib", import.meta.url), "utf8"),
    readFile(new URL("./publicationOptions.json", import.meta.url), "utf8"),
    readFile(new URL("../_includes/csl/american-mathematical-society-numeric.csl", import.meta.url), "utf8")
  ]);
  const venueStyle = amsStyle
    .replace(/\s+delimiter-precedes-last="[^"]*"/g, "")
    .replace(/<name\s+/g, '<name delimiter-precedes-last="never" ')
    .replace(/<macro\b/, `${venueMacros}\n  <macro`)
    .replace(/<bibliography\b[\s\S]*?<\/bibliography>/, venueBibliography);
  // Citation.js caches compiled styles by name across development rebuilds.
  // Include the complete style contents so formatting edits compile afresh.
  const styleName = `ams-venue-${createHash("sha256").update(venueStyle).digest("hex")}`;
  if (!styles.has(styleName)) styles.add(styleName, venueStyle);
  const options = JSON.parse(optionsText);
  // Keep the original BibTeX fields for identifiers not covered by CSL.
  const rawEntries = plugins.input.chain(bibtex, {
    forceType: "@bibtex/text",
    target: "@bibtex/entries+list"
  });
  const references = new Cite(rawEntries, {
    forceType: "@bibtex/entries+list",
    generateGraph: false
  }).data;
  const fieldsById = new Map(rawEntries.map(({ label, properties }) => [label, properties]));
  const ids = new Set();

  return references.map((reference) => {
    const id = reference.id;
    const fields = fieldsById.get(id);
    const year = Number(reference.issued?.["date-parts"]?.[0]?.[0]);
    const type = options[id]?.type ?? badgeTypes[reference.type];
    const arxiv = /^arxiv$/i.test(fields.archiveprefix ?? fields.eprinttype ?? "")
      ? fields.eprint
      : undefined;
    const doi = reference.DOI?.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "");
    const url = doi ? `https://doi.org/${doi}` : reference.URL ?? (arxiv ? `https://arxiv.org/abs/${arxiv}` : undefined);

    if (ids.has(id)) throw new Error(`Duplicate publication key: ${id}`);
    ids.add(id);
    if (!reference.title || !reference.author?.length || !Number.isInteger(year) || !year || !type || !url) {
      throw new Error(`Publication ${id} needs a title, author, year, supported type and DOI or URL.`);
    }

    const venueReference = { ...reference };
    // The template appends the year once, after the generated venue text.
    delete venueReference.issued;
    // Article numbers are citation locators, not journal issues or page ranges.
    if (fields.eid) venueReference.number = fields.eid;
    if (arxiv && !reference.publisher && !reference["container-title"]) {
      venueReference.publisher = `arXiv:${arxiv}`;
    }
    const venue = new Cite(venueReference).format("bibliography", {
      template: styleName,
      format: "text",
      lang: "en-US"
    }).trim();

    return {
      id,
      title: reference.title,
      authors: reference.author.map(displayName).join(", "),
      year,
      type,
      venue,
      url,
      selected: options[id]?.selected === true
    };
  });
}
