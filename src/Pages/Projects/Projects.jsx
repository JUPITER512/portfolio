import { ProjectCards } from "@components/ProjectsCards";
import { Section } from "@components/Section";

const Projects = () => {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work."
      subtitle="Full-stack apps, dashboards and tools I've designed and built. Click a card for the full story."
    >
      <ProjectCards />
    </Section>
  );
};

export default Projects;
