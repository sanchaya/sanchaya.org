import curated from './projects.json';
import imported from './project-catalog.json';
import type { Project } from '../types';
export const projects = (imported.length ? imported : curated) as Project[];
export const projectPaths = () => projects.flatMap(project =>
  [project.slug, ...(project.aliases || [])].map(slug => ({params:{slug},props:{project, alias:slug !== project.slug}})));
