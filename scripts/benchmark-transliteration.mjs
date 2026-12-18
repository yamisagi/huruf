import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import { performance } from "node:perf_hooks";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

// Resolve `@/*` and extensionless TypeScript imports without modifying src/ or app/
registerHooks({
  resolve(specifier, context, nextResolve) {
    let targetPath = null;

    if (specifier.startsWith("@/")) {
      targetPath = path.join(ROOT_DIR, specifier.slice(2));
    } else if (specifier.startsWith("./") || specifier.startsWith("../")) {
      const parentPath = context.parentURL ? fileURLToPath(context.parentURL) : __dirname;
      const candidate = path.resolve(path.dirname(parentPath), specifier);
      if (!path.extname(candidate)) {
        targetPath = candidate;
      }
    }

    if (targetPath) {
      const candidates = [
        targetPath,
        `${targetPath}.ts`,
        `${targetPath}.tsx`,
        path.join(targetPath, "index.ts"),
      ];
      for (const file of candidates) {
        if (existsSync(file)) {
          return nextResolve(pathToFileURL(file).href, context);
        }
      }
    }

    return nextResolve(specifier, context);
  },
});

const { transliterateToOttoman } = await import("../src/lib/ottomanTransliteration.ts");
const { analyzeArabicLetters, analyzePerson } = await import("../src/lib/ebcedEngine.ts");

/**
 * Error taxonomy:
 * - MISSING_EN_VARIANT: English/international spelling of a curated Arabic/Ottoman name missing from dictionary
 * - MISSING_ARABIC_EMPHATIC: Missing classical Arabic letters (ع/ح/ص/ط/خ/ق/ث/ذ/ض/ظ/آ) due to fallback
 * - WRONG_DIGRAPH: English digraphs broken apart (ph->په, th->ته, ch->جه, sh->سه)
 * - WRONG_J_C: `j` mapped to `ژ` instead of `ج`, or hard `c` mapped to `ج` instead of `ك`
 * - SILENT_E: Silent trailing `e` in English mapped to `ه`
 * - VOWEL_ORTHOGRAPHY: Missing Ottoman initial `ا` before front vowels (`İ/E/Ö/Ü`) or English vowel-shift mismatch
 */
const TEST_CASES = [
  // 1. Curated Turkish/Ottoman names (12)
  { input: "Ahmet", category: "Curated TR", expectedArabic: "احمد" },
  { input: "Mehmet", category: "Curated TR", expectedArabic: "محمد" },
  { input: "Ali", category: "Curated TR", expectedArabic: "علي" },
  { input: "Ömer", category: "Curated TR", expectedArabic: "عمر" },
  { input: "Mustafa", category: "Curated TR", expectedArabic: "مصطفى" },
  { input: "Zeynep", category: "Curated TR", expectedArabic: "زينب" },
  { input: "Ayşe", category: "Curated TR", expectedArabic: "عائشه" },
  { input: "Fatma", category: "Curated TR", expectedArabic: "فاطمه" },
  { input: "Yusuf", category: "Curated TR", expectedArabic: "يوسف" },
  { input: "İbrahim", category: "Curated TR", expectedArabic: "ابراهيم" },
  { input: "Osman", category: "Curated TR", expectedArabic: "عثمان" },
  { input: "Hatice", category: "Curated TR", expectedArabic: "خديجه" },

  // 2. English/international spellings of classical/Arabic names (16)
  { input: "Muhammad", category: "EN Variant", expectedArabic: "محمد", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Mohammed", category: "EN Variant", expectedArabic: "محمد", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Omar", category: "EN Variant", expectedArabic: "عمر", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Aisha", category: "EN Variant", expectedArabic: "عائشه", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC", "WRONG_DIGRAPH"] },
  { input: "Ayesha", category: "EN Variant", expectedArabic: "عائشه", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC", "WRONG_DIGRAPH"] },
  { input: "Yousef", category: "EN Variant", expectedArabic: "يوسف", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "Youssef", category: "EN Variant", expectedArabic: "يوسف", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "Zainab", category: "EN Variant", expectedArabic: "زينب", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "Ibrahim", category: "EN Variant", expectedArabic: "ابراهيم", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "Fatima", category: "EN Variant", expectedArabic: "فاطمه", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Khadija", category: "EN Variant", expectedArabic: "خديجه", errorHint: ["MISSING_EN_VARIANT", "WRONG_DIGRAPH", "WRONG_J_C"] },
  { input: "Adam", category: "EN Variant", expectedArabic: "آدم", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "Noah", category: "EN Variant", expectedArabic: "نوح", errorHint: ["MISSING_EN_VARIANT", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Sarah", category: "EN Variant", expectedArabic: "ساره", errorHint: ["MISSING_EN_VARIANT", "VOWEL_ORTHOGRAPHY"] },
  { input: "Mary", category: "EN Variant", expectedArabic: "مريم", errorHint: ["MISSING_EN_VARIANT"] },
  { input: "David", category: "EN Variant", expectedArabic: "داود", errorHint: ["MISSING_EN_VARIANT"] },

  // 3. Turkish double names (6)
  { input: "Ahmet Emre", category: "TR Double", expectedArabic: "احمد امره" },
  { input: "Zeynep Elif", category: "TR Double", expectedArabic: "زينب الف" },
  { input: "Ömer Faruk", category: "TR Double", expectedArabic: "عمر فاروق" },
  { input: "Yunus Emre", category: "TR Double", expectedArabic: "يونس امره" },
  { input: "Mehmet Ali", category: "TR Double", expectedArabic: "محمد علي" },
  { input: "Mustafa Kemal", category: "TR Double", expectedArabic: "مصطفى كمال" },

  // 4. Pure Turkish names (mixed curated & non-curated fallback) (12)
  { input: "Alparslan", category: "Pure TR", expectedArabic: "آلپارسلان", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "Bilge", category: "Pure TR", expectedArabic: "بيلگه", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "Kaan", category: "Pure TR", expectedArabic: "قاآن" },
  { input: "Tuğba", category: "Pure TR", expectedArabic: "طوبى" },
  { input: "Eren", category: "Pure TR", expectedArabic: "ارن" },
  { input: "Duru", category: "Pure TR", expectedArabic: "دورو", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "Bozkurt", category: "Pure TR", expectedArabic: "بوزقورت", errorHint: ["MISSING_ARABIC_EMPHATIC"] },
  { input: "Çağrı", category: "Pure TR", expectedArabic: "چاغري", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "Göktuğ", category: "Pure TR", expectedArabic: "گوكتوغ" },
  { input: "Yağız", category: "Pure TR", expectedArabic: "ياغيز", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "İlke", category: "Pure TR", expectedArabic: "ايلكه", errorHint: ["VOWEL_ORTHOGRAPHY"] },
  { input: "Burcu", category: "Pure TR", expectedArabic: "بورجو", errorHint: ["VOWEL_ORTHOGRAPHY"] },

  // 5. English/Western names with digraphs & silent letters (12)
  { input: "Sophia", category: "EN Digraph/Silent", expectedArabic: "صوفيا", errorHint: ["WRONG_DIGRAPH", "MISSING_ARABIC_EMPHATIC"] },
  { input: "Christopher", category: "EN Digraph/Silent", expectedArabic: "كريستوفر", errorHint: ["WRONG_DIGRAPH", "WRONG_J_C"] },
  { input: "Catherine", category: "EN Digraph/Silent", expectedArabic: "كاترين", errorHint: ["WRONG_DIGRAPH", "WRONG_J_C", "SILENT_E"] },
  { input: "Charlotte", category: "EN Digraph/Silent", expectedArabic: "شارلوت", errorHint: ["WRONG_DIGRAPH", "SILENT_E"] },
  { input: "Philip", category: "EN Digraph/Silent", expectedArabic: "فيليپ", errorHint: ["WRONG_DIGRAPH"] },
  { input: "Thomas", category: "EN Digraph/Silent", expectedArabic: "توماس", errorHint: ["WRONG_DIGRAPH"] },
  { input: "James", category: "EN Digraph/Silent", expectedArabic: "جيمز", errorHint: ["WRONG_J_C", "VOWEL_ORTHOGRAPHY"] },
  { input: "Luke", category: "EN Digraph/Silent", expectedArabic: "لوك", errorHint: ["SILENT_E"] },
  { input: "Kate", category: "EN Digraph/Silent", expectedArabic: "كيت", errorHint: ["SILENT_E", "VOWEL_ORTHOGRAPHY"] },
  { input: "Chloe", category: "EN Digraph/Silent", expectedArabic: "كلوي", errorHint: ["WRONG_DIGRAPH", "WRONG_J_C", "SILENT_E"] },
  { input: "Hannah", category: "EN Digraph/Silent", expectedArabic: "حنه", errorHint: ["MISSING_ARABIC_EMPHATIC", "VOWEL_ORTHOGRAPHY"] },
  { input: "Joseph", category: "EN Digraph/Silent", expectedArabic: "جوزف", errorHint: ["WRONG_J_C", "WRONG_DIGRAPH"] },

  // 6. Native English & European names (16)
  { input: "Oliver", category: "EN/EU Names", expectedArabic: "اوليور" },
  { input: "Olivia", category: "EN/EU Names", expectedArabic: "اوليويا" },
  { input: "Liam", category: "EN/EU Names", expectedArabic: "ليام" },
  { input: "Leo", category: "EN/EU Names", expectedArabic: "ليو" },
  { input: "Theo", category: "EN/EU Names", expectedArabic: "ثيو" },
  { input: "Mateo", category: "EN/EU Names", expectedArabic: "ماتيو" },
  { input: "Zoe", category: "EN/EU Names", expectedArabic: "زوي" },
  { input: "Grace", category: "EN/EU Names", expectedArabic: "گريس" },
  { input: "Alice", category: "EN/EU Names", expectedArabic: "اليس" },
  { input: "Rose", category: "EN/EU Names", expectedArabic: "روز" },
  { input: "Louise", category: "EN/EU Names", expectedArabic: "لويز" },
  { input: "Monique", category: "EN/EU Names", expectedArabic: "مونيك" },
  { input: "Dominique", category: "EN/EU Names", expectedArabic: "دومينيك" },
  { input: "Beau", category: "EN/EU Names", expectedArabic: "بو" },
  { input: "Schmidt", category: "EN/EU Names", expectedArabic: "شميدت" },
  { input: "George", category: "EN/EU Names", expectedArabic: "جورج" },
];

function stripHamzaVariantForEbced(str) {
  return str.replace(/[آأإٱء]/g, "ا");
}

function classifyErrors(testCase, actualArabic) {
  if (actualArabic === testCase.expectedArabic) return [];
  const tags = new Set(testCase.errorHint ?? []);

  const lower = testCase.input.toLowerCase();
  if (/ph|th|ch|sh|kh/.test(lower) && (actualArabic.includes("په") || actualArabic.includes("ته") || actualArabic.includes("جه") || actualArabic.includes("سه") || actualArabic.includes("كه"))) {
    tags.add("WRONG_DIGRAPH");
  }
  if (lower.includes("j") && actualArabic.includes("ژ")) {
    tags.add("WRONG_J_C");
  }
  if (/c[^h]|^c/.test(lower) && actualArabic.includes("ج") && testCase.expectedArabic.includes("ك")) {
    tags.add("WRONG_J_C");
  }
  if (lower.endsWith("e") && actualArabic.endsWith("ه") && !testCase.expectedArabic.endsWith("ه")) {
    tags.add("SILENT_E");
  }
  if (/[عحصطخقثذضظ]/.test(testCase.expectedArabic) && !/[عحصطخقثذضظ]/.test(actualArabic)) {
    tags.add("MISSING_ARABIC_EMPHATIC");
  }
  if (tags.size === 0) {
    tags.add("VOWEL_ORTHOGRAPHY");
  }
  return [...tags];
}

const results = TEST_CASES.map((tc) => {
  const lang = tc.category.startsWith("EN") ? "en" : "tr";
  const tr = transliterateToOttoman(tc.input, lang);
  const actualAnalysis = analyzeArabicLetters(tr.arabic);
  const expectedAnalysis = analyzeArabicLetters(tc.expectedArabic);

  const exactArabicMatch = tr.arabic === tc.expectedArabic;
  const ebcedMatch = actualAnalysis.total === expectedAnalysis.total;
  const normalizedArabicMatch =
    stripHamzaVariantForEbced(tr.arabic) === stripHamzaVariantForEbced(tc.expectedArabic);

  const errors = ebcedMatch && normalizedArabicMatch ? [] : classifyErrors(tc, tr.arabic);

  return {
    ...tc,
    actualArabic: tr.arabic,
    isCurated: tr.isCurated,
    actualEbced: actualAnalysis.total,
    expectedEbced: expectedAnalysis.total,
    ebcedDelta: actualAnalysis.total - expectedAnalysis.total,
    exactArabicMatch,
    ebcedMatch,
    pass: ebcedMatch && normalizedArabicMatch,
    errors,
  };
});

// Summary by category
const categories = [...new Set(TEST_CASES.map((t) => t.category))];
console.log("=== HURUF TRANSLITERATION & EBCED BASELINE REPORT ===");
console.log(`Total cases: ${results.length}`);
console.log("");
console.log("Category Breakdown:");
for (const cat of categories) {
  const items = results.filter((r) => r.category === cat);
  const exactPasses = items.filter((r) => r.exactArabicMatch).length;
  const ebcedPasses = items.filter((r) => r.ebcedMatch).length;
  const curatedCount = items.filter((r) => r.isCurated).length;
  console.log(
    `- ${cat.padEnd(18)} | Total: ${String(items.length).padStart(2)} | Curated: ${String(curatedCount).padStart(2)} | Exact Arabic: ${exactPasses}/${items.length} (${Math.round((exactPasses / items.length) * 100)}%) | Ebced Match: ${ebcedPasses}/${items.length} (${Math.round((ebcedPasses / items.length) * 100)}%)`
  );
}

const totalEbcedPass = results.filter((r) => r.ebcedMatch).length;
const totalExactPass = results.filter((r) => r.exactArabicMatch).length;
console.log(
  `- ${"OVERALL".padEnd(18)} | Total: ${String(results.length).padStart(2)} | Curated: ${results.filter((r) => r.isCurated).length} | Exact Arabic: ${totalExactPass}/${results.length} (${Math.round((totalExactPass / results.length) * 100)}%) | Ebced Match: ${totalEbcedPass}/${results.length} (${Math.round((totalEbcedPass / results.length) * 100)}%)`
);

// Error category counts
const errorBuckets = new Map();
for (const r of results) {
  for (const err of r.errors) {
    if (!errorBuckets.has(err)) errorBuckets.set(err, []);
    errorBuckets.get(err).push(r);
  }
}

console.log("\nFailure Patterns:");
for (const [err, items] of [...errorBuckets.entries()].sort((a, b) => b[1].length - a[1].length)) {
  const examples = items
    .slice(0, 4)
    .map((x) => `${x.input}: got "${x.actualArabic}" (${x.actualEbced}) vs exp "${x.expectedArabic}" (${x.expectedEbced})`)
    .join(" | ");
  console.log(`- ${err} (${items.length} cases): ${examples}`);
}

console.log("\nDetailed Mismatches:");
for (const r of results.filter((x) => !x.ebcedMatch || !x.exactArabicMatch)) {
  console.log(
    `[${r.category}] ${r.input.padEnd(14)} | curated=${String(r.isCurated).padEnd(5)} | got="${r.actualArabic}" (${r.actualEbced}) | exp="${r.expectedArabic}" (${r.expectedEbced}) | delta=${r.ebcedDelta >= 0 ? "+" : ""}${r.ebcedDelta} | tags=${r.errors.join(",")}`
  );
}

// Performance benchmark (1000 iterations over all test cases)
const ITERATIONS = 1000;

// Warmup
for (let i = 0; i < 50; i++) {
  for (const tc of TEST_CASES) {
    transliterateToOttoman(tc.input);
    analyzePerson(tc.input);
  }
}

const t0 = performance.now();
for (let i = 0; i < ITERATIONS; i++) {
  for (const tc of TEST_CASES) {
    transliterateToOttoman(tc.input);
  }
}
const t1 = performance.now();

const t2 = performance.now();
for (let i = 0; i < ITERATIONS; i++) {
  for (const tc of TEST_CASES) {
    analyzePerson(tc.input);
  }
}
const t3 = performance.now();

const totalOps = ITERATIONS * TEST_CASES.length;
const trTotalMs = t1 - t0;
const engineTotalMs = t3 - t2;

// Also measure 1000 single-call runs (average per 1000 calls)
const singleCallTrMsPer1000 = (trTotalMs / totalOps) * 1000;
const singleCallEngineMsPer1000 = (engineTotalMs / totalOps) * 1000;

console.log("\n=== PERFORMANCE BENCHMARK ===");
console.log(`Cases per iteration: ${TEST_CASES.length}, Iterations: ${ITERATIONS} (${totalOps} ops)`);
console.log(
  `transliterateToOttoman : ${trTotalMs.toFixed(2)} ms total (${( (trTotalMs * 1000) / totalOps ).toFixed(3)} us/op | ${singleCallTrMsPer1000.toFixed(2)} ms per 1000 calls)`
);
console.log(
  `analyzePerson (full)   : ${engineTotalMs.toFixed(2)} ms total (${( (engineTotalMs * 1000) / totalOps ).toFixed(3)} us/op | ${singleCallEngineMsPer1000.toFixed(2)} ms per 1000 calls)`
);
