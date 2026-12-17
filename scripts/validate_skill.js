#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-customer-persona",
  "title": "AI Customer Persona - Build research-backed buyer personas, Jobs-to-be-Done profiles, and empathy maps | Phác họa chân dung khách hàng mục tiêu, động lực mua hàng và bản đồ thấu cảm",
  "description": "Build research-backed buyer personas, Jobs-to-be-Done profiles, and empathy maps. Phác họa chân dung khách hàng mục tiêu, động lực mua hàng và bản đồ thấu cảm. Target: Product & Marketing Teams / Đội sản phẩm, Marketing.",
  "prompts": [
    "Defining Ideal Customer Profiles (ICP) and buyer personas for a new product, GTM launch, or market expansion",
    "Translating raw customer interviews, reviews, or support tickets into structured JTBD insights",
    "Aligning product, sales, and marketing teams around real objections, buying criteria, and messaging hooks"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
