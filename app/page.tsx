import { Interests } from "./interests";
import { Banner } from "./banner";
import { TechStacks } from "./tech-stacks";
import { ProjectsTable } from "./projects-table";
import { Comments } from "@/components/comments";

export default function Home() {
  return (
    <div className="pb-10 flex flex-col gap-20 overflow-y-auto overflow-x-hidden [&_span]:font-light page-padding">
      {/* Header */}
      <Banner />

      {/* Tech Stacks */}
      <TechStacks />
      <Interests />

      {/* Projects */}
      <ProjectsTable />

      <Comments />
    </div>
  );
}
