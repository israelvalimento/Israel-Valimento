import { useRef, useState } from "preact/hooks";
import Snowfall from "react-snowfall";
import { Me } from "./assets/index.js";
import { ResumeModal } from "./components/index.js";
import { projects, projectTypes } from "./data/projects.js";
import {
  useGhostField,
  useIntersectionReveal,
  useProjectDescription,
} from "./hooks/index.js";
import {
  AboutSection,
  ContactSection,
  HomeSection,
  SiteFooter,
  WorkSection,
} from "./sections/index.js";

export function preloadPortfolioAssets(onProgress = () => {}) {
  const images = [
    Me,
    ...projects.flatMap((project) => [project.icon, project.previewImage]),
  ].filter((source, index, sources) => source && sources.indexOf(source) === index);
  let loaded = 0;

  return Promise.all(
    images.map(
      (source) =>
        new Promise((resolve) => {
          const image = new Image();
          let complete = false;
          const finish = () => {
            if (complete) return;
            complete = true;
            loaded += 1;
            onProgress(loaded / images.length);
            resolve();
          };

          image.addEventListener("load", finish, { once: true });
          image.addEventListener("error", finish, { once: true });
          image.src = source;
          if (image.complete) finish();
        }),
    ),
  );
}

export default function Portfolio() {
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [activeType, setActiveType] = useState("All projects");
  const [filterOpen, setFilterOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const ghostFieldRef = useRef(null);
  const aboutPanelRef = useRef(null);
  const workSectionRef = useRef(null);
  const descriptionRef = useRef(null);
  const aboutVisible = useIntersectionReveal(aboutPanelRef, 0.15);
  const workVisible = useIntersectionReveal(workSectionRef, 0.12);
  const [descriptionExpanded, setDescriptionExpanded] = useProjectDescription(
    descriptionRef,
    selectedProjectId,
  );
  useGhostField(ghostFieldRef);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );
  const displayedProjects = projects.filter(
    (project) => activeType === "All projects" || project.type === activeType,
  );

  function chooseProjectType(type) {
    const matchingProjects = projects.filter(
      (project) => type === "All projects" || project.type === type,
    );
    setActiveType(type);
    if (!matchingProjects.some((project) => project.id === selectedProjectId)) {
      setSelectedProjectId(matchingProjects[0].id);
    }
    setFilterOpen(false);
  }

  return (
    <div class="site-shell">
      <main class="portfolio">
        <HomeSection />
        <AboutSection
          aboutPanelRef={aboutPanelRef}
          aboutVisible={aboutVisible}
        />
        <WorkSection
          workSectionRef={workSectionRef}
          workVisible={workVisible}
          collectionOpen={collectionOpen}
          setCollectionOpen={setCollectionOpen}
          displayedProjects={displayedProjects}
          selectedProjectId={selectedProjectId}
          setSelectedProjectId={setSelectedProjectId}
          filterOpen={filterOpen}
          setFilterOpen={setFilterOpen}
          activeType={activeType}
          chooseProjectType={chooseProjectType}
          projectTypes={projectTypes}
          selectedProject={selectedProject}
          descriptionRef={descriptionRef}
          descriptionExpanded={descriptionExpanded}
          setDescriptionExpanded={setDescriptionExpanded}
          projects={projects}
        />
        <ContactSection setResumeModalOpen={setResumeModalOpen} />
        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </main>
      <SiteFooter />
      <div class="ghost-field" ref={ghostFieldRef} aria-hidden="true" />
      <Snowfall
        color="#f3eee3"
        snowflakeCount={110}
        radius={[1, 3]}
        speed={[0.25, 0.7]}
        wind={[-0.1, 0.1]}
        opacity={[0.58, 0.58]}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: "var(--layer-snow)",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
