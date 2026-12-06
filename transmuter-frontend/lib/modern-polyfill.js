// Next.js always ships polyfill-module.js. This replacement keeps URL.canParse
// for Safari 16.4 and drops the Baseline methods Lighthouse flags as legacy JS.
if (!("canParse" in URL)) {
  URL.canParse = function canParse(url, base) {
    try {
      return !!new URL(url, base);
    } catch {
      return false;
    }
  };
}
