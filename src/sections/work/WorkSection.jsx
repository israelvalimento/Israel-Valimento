import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Filter, LockKeyhole, RotateCw, X } from "lucide-preact";
import Picture from "../../components/Picture.jsx";

export default function WorkSection({ workSectionRef, workVisible, collectionOpen, setCollectionOpen, displayedProjects, selectedProjectId, setSelectedProjectId, filterOpen, setFilterOpen, activeType, chooseProjectType, projectTypes, selectedProject, descriptionRef, descriptionExpanded, setDescriptionExpanded, projects }) {
  return (
    <section
            class="work-section"
            id="work"
            aria-labelledby="work-title"
            ref={workSectionRef}
          >
            <div
              class={`work-section__inner${workVisible ? " work-section__inner--visible" : ""}`}
            >
              <header class="work-section__heading">
                <h2 id="work-title">
                  Selected work<span>.</span>
                </h2>
              </header>
              <div class="work-layout">
                <nav
                  class={`work-collection${collectionOpen ? " work-collection--open" : ""}`}
                  aria-label="Project collections"
                >
                  <h3 class="work-collection__heading">Project collections</h3>
                  <button
                    class="work-collection__toggle"
                    type="button"
                    aria-expanded={collectionOpen}
                    aria-controls="work-collection-list"
                    onClick={() => setCollectionOpen((open) => !open)}
                  >
                    Project collections
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <div class="work-collection__list" id="work-collection-list">
                    {displayedProjects.map((project) => (
                      <button
                        class={`work-collection__item${selectedProjectId === project.id ? " work-collection__item--active" : ""}`}
                        type="button"
                        aria-label={`Select ${project.name}`}
                        aria-pressed={selectedProjectId === project.id}
                        onClick={() => {
                          setSelectedProjectId(project.id);
                          setCollectionOpen(false);
                        }}
                        key={project.id}
                      >
                        <Picture
                          className="work-collection__thumbnail"
                          src={project.icon}
                          alt=""
                          aria-hidden="true"
                          width={208}
                          height={208}
                        />
                      </button>
                    ))}
                    {Array.from({ length: 20 }, (_, index) => (
                      <div
                        class="work-collection__item work-collection__item--placeholder"
                        aria-hidden="true"
                        key={`future-project-${index}`}
                      />
                    ))}
                  </div>
                  <div
                    class="work-sort"
                    role="group"
                    aria-label="Filter project collection"
                  >
                    <div class="work-filter">
                      <button
                        class="work-sort__filter"
                        type="button"
                        aria-label="Filter projects"
                        aria-expanded={filterOpen}
                        aria-controls="work-filter-options"
                        onClick={() => setFilterOpen(!filterOpen)}
                      >
                        <Filter aria-hidden="true" />
                      </button>
                      {filterOpen && (
                        <div
                          class="work-filter__options"
                          id="work-filter-options"
                          role="group"
                          aria-label="Project types"
                        >
                          {["All projects", ...projectTypes].map((type) => (
                            <button
                              class={
                                activeType === type
                                  ? "work-filter__option work-filter__option--active"
                                  : "work-filter__option"
                              }
                              type="button"
                              aria-pressed={activeType === type}
                              onClick={() => chooseProjectType(type)}
                              key={type}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div class="work-sort__control">
                      <span>{activeType}</span>
                    </div>
                  </div>
                </nav>
                <figure
                  class="work-preview"
                  aria-label={`Browser preview for ${selectedProject.name}`}
                >
                  <div class="work-preview__browser">
                    <div class="work-preview__tabbar" aria-hidden="true">
                      <span class="work-preview__tab">
                        <span>{selectedProject.name}</span>
                        <X />
                      </span>
                    </div>
                    <div class="work-preview__toolbar" aria-hidden="true">
                      <span class="work-preview__browser-controls">
                        <ChevronLeft />
                        <ChevronRight />
                        <RotateCw />
                      </span>
                      <span class="work-preview__address">
                        <LockKeyhole />
                        <span>
                          {selectedProject.liveUrl || "preview.local"}
                        </span>
                      </span>
                    </div>
                    <div class="work-preview__screen">
                      {selectedProject.previewImage ? (
                        <Picture
                          className="work-preview__media"
                          src={selectedProject.previewImage}
                          alt={`${selectedProject.name} website preview`}
                          width={672}
                          height={420}
                        />
                      ) : selectedProject.previewUrl ? (
                        <iframe
                          class="work-preview__media"
                          src={selectedProject.previewUrl}
                          title={`${selectedProject.name} website preview`}
                          loading="lazy"
                        />
                      ) : (
                        <div class="work-preview__empty">
                          <span>{selectedProject.name}</span>
                          <p>Add a screenshot or live preview URL here.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </figure>
                <article class="work-details" aria-live="polite">
                  <section class="work-details__group">
                    <h3>Tech stack used in here</h3>
                    <ul class="work-details__stack">
                      {selectedProject.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </section>
                  <section class="work-details__group">
                    <h3>Project details on here</h3>
                    <p class="work-details__category">
                      {selectedProject.category}
                    </p>
                    <p
                      ref={descriptionRef}
                      class={`work-details__description${descriptionExpanded ? " work-details__description--expanded" : ""}`}
                    >
                      {selectedProject.description}
                    </p>
                    {selectedProject.description.length >=
                      projects[0].description.length && (
                      <button
                        class="work-details__more"
                        type="button"
                        aria-expanded={descriptionExpanded}
                        onClick={() =>
                          setDescriptionExpanded((expanded) => !expanded)
                        }
                      >
                        {descriptionExpanded ? "See less" : "See more"}
                      </button>
                    )}
                  </section>
                  <div class="work-details__actions" aria-label="Project links">
                    {selectedProject.liveUrl ? (
                      <a
                        class="work-action"
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit site <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <button class="work-action" type="button" disabled>
                        Visit site <ArrowUpRight aria-hidden="true" />
                      </button>
                    )}
                    {selectedProject.githubUrl ? (
                      <a
                        class="work-action work-action--quiet"
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </div>
            </div>
          </section>
  );
}
