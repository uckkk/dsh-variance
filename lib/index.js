import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "方差";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "variance",
    description: "计算总体方差（默认）或样本方差。",
    parameters: {"numbers":{"type":"array","required":true,"items":{"type":"number"},"description":"numbers"},"sample":{"type":"boolean","description":"是否样本方差，默认 false。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const arr = a.numbers, mean = arr.reduce((s, x) => s + x, 0) / arr.length; const d = arr.reduce((s, x) => s + (x - mean) ** 2, 0); return { output: Math.round((d / (a.sample ? arr.length - 1 : arr.length)) * 1e6) / 1e6 }; })(args),
  }));
}

export { apply, inject, name };
