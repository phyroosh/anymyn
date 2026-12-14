import "./mathjaxEnv";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import { SVG } from "mathjax-full/js/output/svg.js";
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { AllPackages } from "mathjax-full/js/input/tex/AllPackages.js";
import type { LiteElement, LiteNode } from "mathjax-full/js/adaptors/lite/Element.js";

export type MathRenderNode =
  | {
      kind: "g";
      transform?: string;
      fill?: string;
      stroke?: string;
      children: MathRenderNode[];
    }
  | {
      kind: "path";
      d: string;
      glyphIndex: number;
      fill?: string;
      stroke?: string;
      transform?: string;
    }
  | {
      kind: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
      glyphIndex: number;
      fill?: string;
      stroke?: string;
      transform?: string;
    };

export interface MathSvgResult {
  viewBox: string;
  widthEx: number;
  heightEx: number;
  verticalAlignEx: number;
  glyphCount: number;
  rootTransform: string;
  children: MathRenderNode[];
}

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

const texInput = new TeX({ packages: AllPackages });
const svgOutput = new SVG({ fontCache: "none" });
const mathDocument = mathjax.document("", {
  InputJax: texInput,
  OutputJax: svgOutput,
});

const cache = new Map<string, MathSvgResult>();

const parseEx = (val: string | undefined, fallback: number): number => {
  if (!val) return fallback;
  const num = parseFloat(val.replace("ex", ""));
  return Number.isFinite(num) ? num : fallback;
};

const isLiteElement = (node: LiteNode): node is LiteElement =>
  node.kind !== "#text" && node.kind !== "#comment";

const attrMap = (el: LiteElement): Record<string, string> => {
  const rec: Record<string, string> = {};
  for (const item of adaptor.allAttributes(el)) {
    rec[item.name] = item.value;
  }
  return rec;
};

/**
 * Compile a TeX expression once into cached inline SVG vector paths with CMMI math italics.
 */
export function compileTeXToSvg(tex: string, display: boolean = true): MathSvgResult {
  const key = `${display ? "D" : "I"}:${tex}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const container = mathDocument.convert(tex, { display }) as LiteElement;
  const svgEl = adaptor
    .childNodes(container)
    .find((n): n is LiteElement => isLiteElement(n) && adaptor.kind(n) === "svg");

  if (!svgEl) {
    const empty: MathSvgResult = {
      viewBox: "0 -700 1000 900",
      widthEx: 1,
      heightEx: 1,
      verticalAlignEx: 0,
      glyphCount: 0,
      rootTransform: "scale(1,-1)",
      children: [],
    };
    cache.set(key, empty);
    return empty;
  }

  const attrs = attrMap(svgEl);
  const styleStr = attrs.style || "";
  const vaMatch = styleStr.match(/vertical-align:\s*([-\d.]+)ex/);

  let glyphIndex = 0;

  const walk = (el: LiteElement): MathRenderNode[] => {
    const out: MathRenderNode[] = [];
    for (const child of adaptor.childNodes(el)) {
      if (!isLiteElement(child)) continue;
      const tag = adaptor.kind(child);
      const a = attrMap(child);

      if (tag === "g") {
        const sub = walk(child);
        if (sub.length > 0) {
          out.push({
            kind: "g",
            transform: a.transform,
            fill: a.fill,
            stroke: a.stroke,
            children: sub,
          });
        }
      } else if (tag === "path" && a.d) {
        out.push({
          kind: "path",
          d: a.d,
          glyphIndex: glyphIndex++,
          fill: a.fill,
          stroke: a.stroke,
          transform: a.transform,
        });
      } else if (tag === "rect") {
        out.push({
          kind: "rect",
          x: parseFloat(a.x || "0"),
          y: parseFloat(a.y || "0"),
          width: parseFloat(a.width || "0"),
          height: parseFloat(a.height || "0"),
          glyphIndex: glyphIndex++,
          fill: a.fill,
          stroke: a.stroke,
          transform: a.transform,
        });
      } else {
        out.push(...walk(child));
      }
    }
    return out;
  };

  // MathJax wraps content inside a root <g transform="scale(1,-1)">
  const topG = adaptor
    .childNodes(svgEl)
    .find((n): n is LiteElement => isLiteElement(n) && adaptor.kind(n) === "g");

  const rootTransform = topG
    ? attrMap(topG).transform || "scale(1,-1)"
    : "scale(1,-1)";
  const children = topG ? walk(topG) : walk(svgEl);

  const result: MathSvgResult = {
    viewBox: attrs.viewBox || "0 -700 1000 900",
    widthEx: parseEx(attrs.width, 4),
    heightEx: parseEx(attrs.height, 2),
    verticalAlignEx: vaMatch ? parseFloat(vaMatch[1]) : 0,
    glyphCount: glyphIndex,
    rootTransform,
    children,
  };

  cache.set(key, result);
  return result;
}
