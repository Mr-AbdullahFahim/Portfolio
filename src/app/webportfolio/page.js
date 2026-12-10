import PageHeader from "../components/PageHeader";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import { pageCopy } from "@/data/site";

export const metadata = { title: "Technical Projects", description: pageCopy.projects.body };

export default function TechnicalPortfolio() {
  return (
    <>
      <PageHeader title={pageCopy.projects.title} body={pageCopy.projects.body} />
      <ProjectsGrid />
    </>
  );
}
