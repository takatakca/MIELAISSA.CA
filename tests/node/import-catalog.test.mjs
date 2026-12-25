import test from "node:test";
import assert from "node:assert/strict";
import { normalizeCatalogue } from "../../scripts/node/import-catalog.mjs";

test("HTML entities are decoded in names, alt text and attributes", () => {
  const [p] = normalizeCatalogue([
    {
      id: 1,
      slug: "miel",
      name: "Miel d&#8217;oranger &amp; thym &inconnu; &#99999999;",
      images: [
        { src: "https://mielaissa.ca/wp-content/uploads/a.jpg", alt: "Pot d&#x2019;or" },
      ],
      attributes: [{ name: "Format &amp; poids", options: ["250&nbsp;g"] }],
    },
  ]);
  assert.equal(p.name, "Miel d\u2019oranger & thym &inconnu; &#99999999;");
  assert.equal(p.images[0].alt, "Pot d\u2019or");
  assert.deepEqual(p.attributes, [{ name: "Format & poids", options: ["250 g"] }]);
});
