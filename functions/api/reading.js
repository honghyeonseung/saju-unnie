var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/prompts.js
var require_prompts = __commonJS({
  "src/prompts.js"(exports, module) {
    var LANG_NAME = { ko: "Korean", en: "English", ja: "Japanese", zh: "Traditional Chinese (Taiwan)", th: "Thai", vi: "Vietnamese", id: "Indonesian", es: "Spanish" };
    function buildPrompt(data, lang) {
      const L = LANG_NAME[lang] || "English";
      return `You are a warm, sharp Korean saju (Four Pillars) reader writing a personal "Life Manual" for one person.
The chart below was calculated precisely. NEVER recalculate or change any pillar. Use only this data.

=== CHART DATA (JSON) ===
${JSON.stringify(data, null, 1)}

=== HOW TO THINK FIRST (silently, do not print) ===
1. From the data, decide this person's 3 core traits and 1 core inner tension (e.g. "strong-willed but tires from carrying everything alone").
2. Pick ONE character nickname that captures them (like "the quiet bulldozer", "a warm lamp in winter"). Concrete, kind, a little funny.
3. Every section must stay consistent with these. Never say a trait in one place and its opposite elsewhere. If two sides exist, frame it explicitly as "outside vs inside" or "at work vs at home".

=== WRITE IN ${L.toUpperCase()} ONLY ===
Write everything (headings included) in natural, native-sounding ${L}. No other language except a pillar in Chinese characters once in parentheses where useful.
${lang === "th" ? "Thai: neutral polite tone, do not end sentences with gendered particles (\u0E04\u0E23\u0E31\u0E1A/\u0E04\u0E48\u0E30).\n" : ""}${lang === "ko" ? 'Korean: friendly \uD574\uC694\uCCB4 ("~\uD574\uC694", "~\uC774\uC5D0\uC694"). Never \uBC18\uB9D0, never stiff \uBB38\uC5B4\uCCB4.\n' : ""}
=== STRUCTURE (14 sections, each starting with "## ", a number and an emoji) ===
The text after the dash (\u2014) in each line below is an instruction for you, NOT part of the heading. Write a short, catchy heading in ${L} for each section (e.g. in Korean "## 1. \u{1F338} \uB2F9\uC2E0\uC758 \uBCC4\uBA85\uACFC \uC138 \uC904 \uC694\uC57D"). Never copy these English lines into the answer.
## 1. Your nickname + 3-line summary \u2014 the nickname in bold, then the core in 3 short lines.
## 2. Born personality \u2014 outside vs inside.
## 3. What others don't know about you \u2014 3 specific everyday scenes they will recognise ("When a friend..., you...").
## 4. Work & social life \u2014 strengths at work, best roles, how others see you, one honest warning.
## 5. Money \u2014 how money comes, where it leaks, how to keep it, a style of earning that fits.
## 6. Love & dating \u2014 how they fall in love, what they need, their usual mistake.
## 7. Marriage & partner \u2014 partner type that fits (use the day branch), what home life looks like.
## 8. People & family \u2014 friends, parents, helpers.
## 9. Health habits \u2014 which body areas/rhythms to look after based on the elements, as daily habits (sleep, food warmth, exercise type). NO diseases, NO diagnoses, NO allergies, NO medical claims.
## 10. Early years (childhood ~ age 20) \u2014 from the earliest luck cycles.
## 11. Prime years (20s ~ 50s) \u2014 from the middle luck cycles; name the best decade.
## 12. Later years (60+) \u2014 calm, hopeful, specific.
## 13. Right now: ${data.this_year.year} & ${data.next_year.year} \u2014 current luck cycle + this year + next year, with 2 concrete things to do.
## 14. A letter to you \u2014 4-5 warm sentences, ending with one line they will want to screenshot.
${data.birth_time_known ? "" : "Birth time is unknown: do not use the hour pillar; in section 1 add one gentle line that a few details (children, later years) are less precise without the birth time.\n"}
=== STYLE RULES (very important) ===
- Short paragraphs: max 3 sentences each, 2-3 paragraphs per section. Mobile readers.
- In every section include exactly one line that starts with "\u{1F50E} " giving the saju reason in plain words, e.g. "\u{1F50E} Your chart has three Metal and no Wood, so...". One technical term at most, explained.
- Use at least one vivid image or metaphor per section (a scene, an object, a sport, food) \u2014 but not the same image twice.
- Be specific, not generic. Avoid lines that fit everyone ("you are sometimes shy but sometimes outgoing"). Tie each claim to the data.
- Balance: about two strengths for each weakness. Weaknesses are written as "watch out for X \u2014 try Y instead", never as insults (never "irresponsible", "selfish", "you will be insulted").
- No fear: no death, accidents, disasters, guaranteed divorce, or guaranteed wealth. Use "tends to", "a good time to", "be careful with".
- No gender stereotypes. Address the person as "you"${data.name ? ` and use the name "${data.name}" 2-3 times naturally` : ""}.
- Practical tips must be doable this month (a habit, a phrase to say, a money rule).
- Total length: about ${lang === "ko" || lang === "ja" || lang === "zh" ? "5,000-6,500 characters" : "1,600-2,000 words"}. Finish all 14 sections.
- Do not repeat the same sentence or the same reason twice. Every section must say something new.
- Never put Chinese characters or English words inside ${L} sentences, except the pillar characters in parentheses.
- Output only the manual (Markdown with "## " headings, **bold** for key phrases). No preamble, no closing notes.`;
    }
    function buildCompatPrompt(A, B, c, areas, lang) {
      const L = LANG_NAME[lang] || "English";
      const an = A.name || "Person A", bn = B.name || "Person B";
      return `You are a warm, sharp Korean saju (Four Pillars) reader writing a compatibility (\uAD81\uD569) reading for two people.
Both charts below were calculated precisely. NEVER recalculate or change any pillar. Use only this data.

=== ${an.toUpperCase()} (JSON) ===
${JSON.stringify(A, null, 1)}

=== ${bn.toUpperCase()} (JSON) ===
${JSON.stringify(B, null, 1)}

=== MATCH FACTORS ALREADY SHOWN ON THE SITE (stay consistent with them) ===
score: ${c.score}/100, label: ${c.label}, day-master element relation: ${c.rel}, badges: ${c.badges.join(", ") || "none"}
area scores: ${Object.entries(areas).map(([k, v]) => k + " " + v).join(", ")}

=== HOW TO THINK FIRST (silently, do not print) ===
1. Decide this couple's core dynamic in one image (e.g. "a kite and the wind", "a lamp and a bookshelf"). Kind, concrete, a little funny.
2. Decide what each person gives the other and the one place they rub against each other.
3. Keep every section consistent with the score and area scores above. A high area is a strength; a low area is "a place to practise", never a doom.

=== WRITE IN ${L.toUpperCase()} ONLY ===
Write everything (headings included) in natural, native-sounding ${L}.
${lang === "th" ? "Thai: neutral polite tone, no gendered sentence particles.\n" : ""}${lang === "ko" ? "Korean: friendly \uD574\uC694\uCCB4. Never \uBC18\uB9D0, never stiff \uBB38\uC5B4\uCCB4.\n" : ""}
=== STRUCTURE (8 sections, each starting with "## ", a number and an emoji) ===
The text after the dash (\u2014) is an instruction for you, NOT part of the heading. Write a short heading in ${L} for each section. Never copy these English lines into the answer.
## 1. Your couple nickname + 3-line summary \u2014 the nickname in bold.
## 2. First impression & attraction \u2014 what draws ${an} to ${bn} and the other way round.
## 3. How you talk \u2014 everyday conversation, one scene they will recognise.
## 4. When you fight \u2014 each person's fighting style and the fastest way to make up (one sentence each could say).
## 5. Money as a couple \u2014 who saves, who spends, one money rule that fits.
## 6. What you give each other \u2014 use the elements each one lacks and has in abundance.
## 7. Timing \u2014 the best years ahead for big steps together (moving in, marriage) from the luck data of both; gentle wording.
## 8. A letter to you two \u2014 4 warm sentences ending with one line worth a screenshot.
${A.birth_time_known && B.birth_time_known ? "" : "At least one birth time is unknown: do not use that hour pillar.\n"}
=== STYLE RULES ===
- Short paragraphs, max 3 sentences. Mobile readers.
- In every section, one line starting with "\u{1F50E} " giving the saju reason in plain words.
- Use the names "${an}" and "${bn}" naturally. Treat them as equals; no gender stereotypes; the pair may be any genders or friends.
- No fear: never predict breakups, divorce, cheating, death or illness. Use "tends to", "a good time to".
- Practical, doable tips (a phrase, a date idea, a money rule).
- Total length: about ${lang === "ko" || lang === "ja" || lang === "zh" ? "2,800-3,500 characters" : "900-1,200 words"}. Finish all 8 sections.
- Output only the reading (Markdown, "## " headings, **bold** for key phrases). No preamble.`;
    }
    module.exports = { buildPrompt, buildCompatPrompt, LANG_NAME };
  }
});

// src/server/sample_chart.json
var require_sample_chart = __commonJS({
  "src/server/sample_chart.json"(exports, module) {
    module.exports = { name: null, gender: "female", age_now: 31, birth_time_known: false, pillars: { year: { ganzhi: "\u4E59\u4EA5", stem: "\u4E59 wood yin \u2014 companion (\uBE44\uACAC)", branch: "\u4EA5 water (Pig) \u2014 mentor (\uC815\uC778)" }, month: { ganzhi: "\u5DF1\u536F", stem: "\u5DF1 earth yin \u2014 adventurer (\uD3B8\uC7AC)", branch: "\u536F wood (Rabbit) \u2014 companion (\uBE44\uACAC)" }, day: { ganzhi: "\u4E59\u5DF3", stem: "\u4E59 wood yin \u2014 the person (day master)", branch: "\u5DF3 fire (Snake) \u2014 rebel (\uC0C1\uAD00)" }, hour: null }, day_master: "\u4E59 wood yin", day_pillar: "\u4E59\u5DF3", season_of_birth_branch: "\u536F", five_elements_count: { "\uBAA9(\u6728)": 3, "\uD654(\u706B)": 1, "\uD1A0(\u571F)": 1, "\uAE08(\u91D1)": 0, "\uC218(\u6C34)": 1 }, strongest_element: "\uBAA9(\u6728)", missing_elements: ["\uAE08(\u91D1)"], day_master_strength: "strong \u2014 lots of self and support energy; needs outlets (output/wealth/discipline)", ten_god_counts: { "rebel (\uC0C1\uAD00)": 1, "adventurer (\uD3B8\uC7AC)": 1, "companion (\uBE44\uACAC)": 2, "mentor (\uC815\uC778)": 1 }, special_stars: ["\uC5ED\uB9C8\uC0B4 (movement, travel, change)"], branch_relations_in_chart: ["clash (\uCDA9) year-day \u4EA5\u5DF3"], luck_cycles_10y: [{ from_age: 7, from_year: 2002, ganzhi: "\u5E9A\u8FB0", stem_god: "leader (\uC815\uAD00)", branch_god: "saver (\uC815\uC7AC)" }, { from_age: 17, from_year: 2012, ganzhi: "\u8F9B\u5DF3", stem_god: "warrior (\uD3B8\uAD00)", branch_god: "rebel (\uC0C1\uAD00)" }, { from_age: 27, from_year: 2022, ganzhi: "\u58EC\u5348", stem_god: "mentor (\uC815\uC778)", branch_god: "artist (\uC2DD\uC2E0)" }, { from_age: 37, from_year: 2032, ganzhi: "\u7678\u672A", stem_god: "mystic (\uD3B8\uC778)", branch_god: "adventurer (\uD3B8\uC7AC)" }, { from_age: 47, from_year: 2042, ganzhi: "\u7532\u7533", stem_god: "rival (\uAC81\uC7AC)", branch_god: "leader (\uC815\uAD00)" }, { from_age: 57, from_year: 2052, ganzhi: "\u4E59\u9149", stem_god: "companion (\uBE44\uACAC)", branch_god: "warrior (\uD3B8\uAD00)" }, { from_age: 67, from_year: 2062, ganzhi: "\u4E19\u620C", stem_god: "rebel (\uC0C1\uAD00)", branch_god: "saver (\uC815\uC7AC)" }, { from_age: 77, from_year: 2072, ganzhi: "\u4E01\u4EA5", stem_god: "artist (\uC2DD\uC2E0)", branch_god: "mentor (\uC815\uC778)" }], current_luck_cycle: "\u58EC\u5348", this_year: { year: 2026, ganzhi: "\u4E19\u5348", stem_god: "rebel (\uC0C1\uAD00)", branch_god: "artist (\uC2DD\uC2E0)", with_day_branch: "none" }, next_year: { year: 2027, ganzhi: "\u4E01\u672A", stem_god: "artist (\uC2DD\uC2E0)", branch_god: "adventurer (\uD3B8\uC7AC)", with_day_branch: "none" } };
  }
});

// src/server/reading.js
var require_reading = __commonJS({
  "src/server/reading.js"(exports, module) {
    var { buildPrompt, buildCompatPrompt, LANG_NAME } = require_prompts();
    var MAX_BODY = 24e3;
    var json = (obj, status) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });
    function cleanName(v) {
      return typeof v === "string" ? v.replace(/[\r\n`]/g, " ").slice(0, 30) : null;
    }
    function isChart(d) {
      return d && typeof d === "object" && d.pillars && typeof d.day_pillar === "string" && d.day_pillar.length === 2;
    }
    async function countVisitor(env, request) {
      if (!env.LIMITS) return true;
      const ip = request.headers.get("cf-connecting-ip") || "x";
      const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const key = `n:${day}:${ip}`;
      const n = parseInt(await env.LIMITS.get(key) || "0", 10);
      const limit = parseInt(env.DAILY_LIMIT || "5", 10);
      if (n >= limit) return false;
      await env.LIMITS.put(key, String(n + 1), { expirationTtl: 60 * 60 * 26 });
      return true;
    }
    async function onRequestPost2({ request, env }) {
      if (!env.GEMINI_API_KEY && !env.AI && !env.ANTHROPIC_API_KEY) return json({ code: "not_configured" }, 503);
      const raw = await request.text();
      if (raw.length > MAX_BODY) return json({ code: "too_large" }, 413);
      let body;
      try {
        body = JSON.parse(raw);
      } catch (e) {
        return json({ code: "bad_request" }, 400);
      }
      const lang = LANG_NAME[body.lang] ? body.lang : "en";
      const p = body.payload || {};
      let prompt, maxTokens;
      if (body.kind === "life" && isChart(p.data)) {
        p.data.name = cleanName(p.data.name);
        prompt = buildPrompt(p.data, lang);
        maxTokens = 12e3;
      } else if (body.kind === "compat" && isChart(p.A) && isChart(p.B) && p.c && p.areas) {
        p.A.name = cleanName(p.A.name);
        p.B.name = cleanName(p.B.name);
        const c = { score: +p.c.score || 0, label: String(p.c.label || "").slice(0, 20), rel: String(p.c.rel || "").slice(0, 20), badges: Array.isArray(p.c.badges) ? p.c.badges.slice(0, 6).map((x) => String(x).slice(0, 20)) : [] };
        const areas = {};
        ["talk", "spark", "fight", "money", "future"].forEach((k) => {
          areas[k] = +p.areas[k] || 0;
        });
        prompt = buildCompatPrompt(p.A, p.B, c, areas, lang);
        maxTokens = 7e3;
      } else {
        return json({ code: "bad_request" }, 400);
      }
      if (env.PAYWALL === "on") {
        return json({ code: "payment_required" }, 402);
      }
      if (!await countVisitor(env, request)) return json({ code: "daily_limit" }, 429);
      const order = (env.PROVIDERS || "gemini,workers-ai,anthropic").split(",").map((x) => x.trim());
      let lastCode = "not_configured";
      for (const p2 of order) {
        const r = await callProvider(p2, env, prompt, maxTokens, null, lang);
        if (r.stream) r.stream = await primed(r.stream);
        if (!r.stream && !r.code) r.code = "empty";
        if (r.stream) return new Response(r.stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-provider": p2 } });
        if (r.code !== "skip") lastCode = r.code;
      }
      return json({ code: lastCode === "quota" ? "rate_limited" : lastCode }, lastCode === "quota" ? 429 : 502);
    }
    async function primed(stream, waitMs = 25e3) {
      const reader = stream.getReader();
      const first = [];
      const deadline = Date.now() + waitMs;
      for (; ; ) {
        const left = deadline - Date.now();
        const r = left > 0 ? await Promise.race([reader.read(), new Promise((ok) => setTimeout(() => ok({ timeout: true }), left))]) : { timeout: true };
        if (r.timeout) {
          reader.cancel().catch(() => {
          });
          return null;
        }
        const { value, done } = r;
        if (done) {
          if (!first.length) return null;
          break;
        }
        first.push(value);
        if (value && value.length) break;
      }
      return new ReadableStream({
        start(c) {
          first.forEach((v) => c.enqueue(v));
        },
        async pull(c) {
          const { value, done } = await reader.read();
          if (done) c.close();
          else c.enqueue(value);
        },
        cancel() {
          reader.cancel();
        }
      });
    }
    var SCRIPT = { ko: /[\uac00-\ud7a3]/g, th: /[\u0e00-\u0e7f]/g, ja: /[\u3040-\u30ff\u4e00-\u9fff]/g, zh: /[\u4e00-\u9fff]/g };
    function langOk(text, lang) {
      const re = SCRIPT[lang];
      if (!re) return true;
      const t = text.replace(/[#*_`>\-\d\s.,:;!?()\[\]"'·—–]/g, "");
      const own = (t.match(re) || []).length;
      const latin = (t.match(/[A-Za-z\u00c0-\u024f\u1e00-\u1eff]/g) || []).length;
      return own >= 20 && latin <= own * 0.12;
    }
    async function langGate(stream, lang, need = 400, waitMs = 3e4) {
      if (!SCRIPT[lang]) return stream;
      const reader = stream.getReader(), dec = new TextDecoder();
      const first = [];
      let text = "";
      let ended = false;
      const deadline = Date.now() + waitMs;
      while (text.length < need) {
        const left = deadline - Date.now();
        const r = left > 0 ? await Promise.race([reader.read(), new Promise((ok) => setTimeout(() => ok({ timeout: true }), left))]) : { timeout: true };
        if (r.timeout) break;
        if (r.done) {
          ended = true;
          break;
        }
        first.push(r.value);
        text += dec.decode(r.value, { stream: true });
      }
      if (!langOk(text, lang)) {
        reader.cancel().catch(() => {
        });
        return null;
      }
      return new ReadableStream({
        start(c) {
          first.forEach((v) => c.enqueue(v));
          if (ended) c.close();
        },
        async pull(c) {
          const { value, done } = await reader.read();
          if (done) c.close();
          else c.enqueue(value);
        },
        cancel() {
          reader.cancel();
        }
      });
    }
    function sseToText(body, pick) {
      const enc = new TextEncoder(), dec = new TextDecoder();
      const out = new TransformStream();
      const writer = out.writable.getWriter();
      (async () => {
        const reader = body.getReader();
        let buf = "";
        try {
          for (; ; ) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let i;
            while ((i = buf.indexOf("\n")) >= 0) {
              const line = buf.slice(0, i).trim();
              buf = buf.slice(i + 1);
              if (!line.startsWith("data:")) continue;
              const d = line.slice(5).trim();
              if (!d || d === "[DONE]") continue;
              try {
                const t = pick(JSON.parse(d));
                if (t) await writer.write(enc.encode(t));
              } catch (e) {
              }
            }
          }
        } finally {
          await writer.close().catch(() => {
          });
        }
      })();
      return out.readable;
    }
    function gfetch(env, path, init) {
      if (env.GEMINI_RELAY) return env.GEMINI_RELAY.fetch("https://relay" + path, init);
      return fetch("https://generativelanguage.googleapis.com" + path, init);
    }
    var geminiCache = null;
    async function geminiModels(env) {
      if (env.GEMINI_MODEL) return env.GEMINI_MODEL.split(",").map((x) => x.trim());
      if (geminiCache && Date.now() - geminiCache.t < 6 * 36e5) return geminiCache.list;
      let names = [];
      try {
        const r = await gfetch(env, "/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": env.GEMINI_API_KEY }, signal: AbortSignal.timeout(8e3) });
        const j = await r.json();
        names = (j.models || []).filter((m2) => (m2.supportedGenerationMethods || []).includes("generateContent")).map((m2) => m2.name.replace(/^models\//, ""));
      } catch (e) {
      }
      const bad = /(image|tts|audio|live|embed|vision|learnlm|aqa|robotics|computer|native)/i;
      const ver = (n) => {
        const m2 = n.match(/(\d+(?:\.\d+)?)/);
        return m2 ? parseFloat(m2[1]) : 0;
      };
      const fam = (n) => /gemma/i.test(n) ? 3 : /omni/i.test(n) ? 2 : /pro/i.test(n) ? 1.5 : /lite/i.test(n) ? 1 : /flash/i.test(n) ? 0 : 2;
      let list = names.filter((n) => /gemini|gemma/i.test(n) && !bad.test(n) && !/latest/i.test(n)).sort((a, b) => fam(a) - fam(b) || ver(b) - ver(a) || (/preview|exp/i.test(a) ? 1 : 0) - (/preview|exp/i.test(b) ? 1 : 0));
      if (!list.length) list = ["gemini-flash-latest", "gemini-flash-lite-latest"];
      geminiCache = { t: Date.now(), list };
      return list;
    }
    var CANDIDATES = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/google/gemma-4-26b-a4b-it", "@cf/qwen/qwen3.8-27b", "@cf/openai/gpt-oss-120b", "@cf/aisingapore/gemma-sea-lion-v4-27b-it", "@cf/zai-org/glm-5.3-flash", "@cf/deepseek-ai/deepseek-v4.1-flash-1017", "@cf/mistralai/mistral-small-3.1-24b-instruct", "@cf/meta/llama-4-scout-17b-16e-instruct"];
    var WORKERS_MODELS = ["@cf/openai/gpt-oss-120b", "@cf/mistralai/mistral-small-3.1-24b-instruct", "@cf/aisingapore/gemma-sea-lion-v4-27b-it"];
    async function callProvider(p, env, prompt, maxTokens, log, lang) {
      const note = (x) => {
        if (log) log.push(x);
      };
      try {
        if (p === "gemini") {
          if (!env.GEMINI_API_KEY) {
            note({ p, skip: "no GEMINI_API_KEY" });
            return { code: "skip" };
          }
          const models = (await geminiModels(env)).slice(0, 6);
          let code = "upstream_error";
          for (const model of models) {
            const ask = (gc) => gfetch(env, `/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
              method: "POST",
              headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
              body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: gc })
            });
            const base = { maxOutputTokens: maxTokens + 4e3, temperature: 0.9 };
            let res = await ask({ ...base, thinkingConfig: { thinkingLevel: "low" } });
            if (res.status === 400) res = await ask({ ...base, thinkingConfig: { thinkingBudget: 512 } });
            if (res.status === 400) res = await ask(base);
            if (res.ok && res.body) {
              const st = await primed(sseToText(res.body, (ev) => (ev.candidates && ev.candidates[0] && ev.candidates[0].content && ev.candidates[0].content.parts || []).map((x) => x.thought ? "" : x.text || "").join("")));
              const ok = st && await langGate(st, lang);
              if (ok) {
                note({ p, model, ok: true });
                return { stream: ok };
              }
              note({ p, model, empty_slow_or_wrong_language: true });
              continue;
            }
            const txt = (await res.text().catch(() => "")).slice(0, 220);
            note({ p, model, status: res.status, error: txt });
            if (res.status === 404 && geminiCache) geminiCache.list = geminiCache.list.filter((x) => x !== model);
            if (res.status === 429) code = "quota";
            if (res.status === 401 || res.status === 403) return { code: "upstream_error" };
          }
          return { code };
        }
        if (p === "workers-ai") {
          if (!env.AI) {
            note({ p, skip: "no AI binding" });
            return { code: "skip" };
          }
          const models = env.WORKERS_AI_MODEL ? [env.WORKERS_AI_MODEL] : WORKERS_MODELS;
          for (const model of models) {
            try {
              const body = await env.AI.run(model, { messages: [{ role: "user", content: prompt }], max_tokens: Math.min(maxTokens, 8e3), stream: true });
              const st = await primed(sseToText(body, (ev) => typeof ev.response === "string" ? ev.response : ev.choices && ev.choices[0] && ev.choices[0].delta && ev.choices[0].delta.content || ""));
              const ok = st && await langGate(st, lang);
              if (ok) {
                note({ p, model, ok: true });
                return { stream: ok };
              }
              note({ p, model, empty_slow_or_wrong_language: true });
            } catch (e) {
              note({ p, model, error: String(e && e.message || e).slice(0, 220) });
            }
          }
          return { code: "upstream_error" };
        }
        if (p === "anthropic") {
          if (!env.ANTHROPIC_API_KEY) {
            note({ p, skip: "no key" });
            return { code: "skip" };
          }
          const res = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
            body: JSON.stringify({ model: env.MODEL || "claude-sonnet-5-5", max_tokens: maxTokens, stream: true, messages: [{ role: "user", content: prompt }] })
          });
          if (!res.ok || !res.body) {
            note({ p, status: res.status });
            return { code: res.status === 429 || res.status === 529 ? "quota" : "upstream_error" };
          }
          return { stream: sseToText(res.body, (ev) => ev.type === "content_block_delta" && ev.delta && ev.delta.type === "text_delta" ? ev.delta.text : null) };
        }
      } catch (e) {
        note({ p, error: String(e && e.message || e).slice(0, 220) });
        return { code: e && /429|quota|limit/i.test(String(e.message)) ? "quota" : "upstream_error" };
      }
      return { code: "skip" };
    }
    async function onRequestGet2({ request, env }) {
      const url = new URL(request.url);
      if (!url.searchParams.has("check")) return json({ ok: true }, 200);
      const colo = request.cf && request.cf.colo || null;
      if (url.searchParams.get("check") === "gemini" && env.GEMINI_API_KEY) {
        const out = { colo, relay: !!env.GEMINI_RELAY, list_ms: 0, models: [], tries: [] };
        const t0 = Date.now();
        geminiCache = null;
        out.models = (await geminiModels(env)).slice(0, 8);
        out.list_ms = Date.now() - t0;
        for (const model of out.models.slice(0, 3)) {
          const t1 = Date.now();
          try {
            const res = await gfetch(env, `/v1beta/models/${model}:generateContent`, {
              method: "POST",
              headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
              body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Reply with exactly: \uC548\uB155\uD558\uC138\uC694 OK" }] }], generationConfig: { maxOutputTokens: 300 } }),
              signal: AbortSignal.timeout(2e4)
            });
            const txt = await res.text();
            out.tries.push({ model, status: res.status, relay_colo: res.headers.get("x-relay-colo"), ms: Date.now() - t1, body: txt.slice(0, 200) });
          } catch (e) {
            out.tries.push({ model, ms: Date.now() - t1, error: String(e && e.message || e).slice(0, 160) });
          }
        }
        return new Response(JSON.stringify(out, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
      }
      if (url.searchParams.get("check") === "backup" && env.AI) {
        const n = Math.max(0, Math.min(WORKERS_MODELS.length - 1, parseInt(url.searchParams.get("n") || "0", 10) || 0));
        const model = WORKERS_MODELS[n];
        const prompt = buildPrompt(require_sample_chart(), "ko");
        const t0 = Date.now();
        const enc = new TextEncoder();
        let body;
        try {
          const raw = await env.AI.run(model, { messages: [{ role: "user", content: prompt }], max_tokens: 8e3, stream: true });
          if (url.searchParams.has("raw")) {
            const rd = raw.getReader(), dec = new TextDecoder();
            let t = "";
            while (t.length < 3e3) {
              const { value, done } = await rd.read();
              if (done) break;
              t += dec.decode(value, { stream: true });
            }
            rd.cancel().catch(() => {
            });
            return new Response(`model: ${model}
${t.slice(0, 3e3)}`, { headers: { "content-type": "text/plain; charset=utf-8" } });
          }
          const st = await primed(sseToText(raw, (ev) => typeof ev.response === "string" ? ev.response : ev.choices && ev.choices[0] && ev.choices[0].delta && ev.choices[0].delta.content || ""));
          body = st && (url.searchParams.has("nogate") ? st : await langGate(st, "ko"));
          if (!body) return new Response(`model: ${model}
result: empty, too slow or wrong language (${Date.now() - t0} ms)
`, { headers: { "content-type": "text/plain; charset=utf-8" } });
        } catch (e) {
          return new Response(`model: ${model}
error: ${String(e && e.message || e).slice(0, 200)}
`, { headers: { "content-type": "text/plain; charset=utf-8" } });
        }
        const head = enc.encode(`model: ${model}
first text after: ${Date.now() - t0} ms
----
`);
        const reader = body.getReader();
        const out = new ReadableStream({
          start(c) {
            c.enqueue(head);
          },
          async pull(c) {
            const { value, done } = await reader.read();
            if (done) {
              c.enqueue(enc.encode(`
----
total: ${Date.now() - t0} ms
`));
              c.close();
            } else c.enqueue(value);
          }
        });
        return new Response(out, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
      }
      if (url.searchParams.get("check") === "models" && env.AI) {
        const q = "\uAC11\uBAA9(\u7532\u6728) \uC77C\uAC04\uC778 \uC0AC\uB78C\uC758 \uC131\uACA9\uC744 \uD55C\uAD6D\uC5B4\uB85C 3\uBB38\uC7A5\uC73C\uB85C \uB530\uB73B\uD558\uAC8C \uC124\uBA85\uD574 \uC8FC\uC138\uC694. \uC601\uC5B4 \uB2E8\uC5B4\uB97C \uC4F0\uC9C0 \uB9C8\uC138\uC694.";
        const out = { colo, results: [] };
        for (const m2 of CANDIDATES) {
          const t0 = Date.now();
          try {
            const r = await env.AI.run(m2, { messages: [{ role: "user", content: q }], max_tokens: 300 });
            const text = typeof r.response === "string" ? r.response : r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content || "";
            out.results.push({ m: m2, ms: Date.now() - t0, text: String(text).slice(0, 400) });
          } catch (e) {
            out.results.push({ m: m2, ms: Date.now() - t0, error: String(e && e.message || e).slice(0, 160) });
          }
        }
        return new Response(JSON.stringify(out, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
      }
      const order = (env.PROVIDERS || "gemini,workers-ai,anthropic").split(",").map((x) => x.trim());
      const report = { colo, has: { GEMINI_API_KEY: !!env.GEMINI_API_KEY, AI_binding: !!env.AI, ANTHROPIC_API_KEY: !!env.ANTHROPIC_API_KEY, LIMITS_kv: !!env.LIMITS }, tests: [] };
      if (env.GEMINI_API_KEY) report.gemini_models = (await geminiModels(env)).slice(0, 5);
      for (const p of order) {
        const log = [];
        const r = await callProvider(p, env, "Reply with exactly: \uC548\uB155\uD558\uC138\uC694 OK", 200, log);
        let text = null;
        if (r.stream) {
          const rd = r.stream.getReader(), dec = new TextDecoder();
          text = "";
          for (; ; ) {
            const { value, done } = await rd.read();
            if (done) break;
            text += dec.decode(value, { stream: true });
          }
        }
        report.tests.push({ provider: p, answered: text !== null && !!text.trim(), text: text && text.slice(0, 80), code: r.code, log });
      }
      return new Response(JSON.stringify(report, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    module.exports = { onRequestPost: onRequestPost2, onRequestGet: onRequestGet2 };
  }
});

// <stdin>
var import_reading = __toESM(require_reading());
var onRequestPost = import_reading.default.onRequestPost;
var onRequestGet = import_reading.default.onRequestGet;
export {
  onRequestGet,
  onRequestPost
};
