import TechStackLogos from "@/assets/images/techstacks.svg?react";

export function TechStacks() {
  return (
    <section className="relative flex flex-col items-center gap-6 py-12 max-sm:py-9 text-center [&_svg_*]:fill-muted">
      <TechStackLogos
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-1/2 -z-10 size-72 max-sm:size-64"
      />
      <h2 className="text-5xl max-xs:text-4xl font-semibold">技术栈</h2>
      <span className="text-lg max-sm:text-base">对技术的热爱驱动我探索的热情。</span>
    </section>
  );
}
