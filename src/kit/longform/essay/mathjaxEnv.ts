/**
 * Must execute before mathjax-full/js/components/version.js is evaluated so
 * browser bundles (Remotion Rspack) do not fall back to eval('require').
 */
(globalThis as unknown as { PACKAGE_VERSION?: string }).PACKAGE_VERSION = "3.2.2";
