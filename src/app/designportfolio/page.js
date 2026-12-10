import PageHeader from "../components/PageHeader";
import DesignGallery from "../components/design/DesignGallery";
import { pageCopy } from "@/data/site";

export const metadata = { title: "Design Gallery", description: pageCopy.design.body };

export default function Designportfolio() {
  return (
    <>
      <PageHeader title={pageCopy.design.title} body={pageCopy.design.body} />
      <DesignGallery />
    </>
  );
}
