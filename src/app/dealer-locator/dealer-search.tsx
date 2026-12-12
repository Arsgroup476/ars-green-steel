"use client";

import dynamic from "next/dynamic";

// Split the interactive locator at the client boundary so the assistance page skips its JavaScript.
const DealerSearch = dynamic(() =>
  import("@/components/dealer-locator-experience").then((module) => module.DealerLocatorExperience),
);

export default DealerSearch;
