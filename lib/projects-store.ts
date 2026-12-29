import { promises as fs } from "fs";
import path from "path";
import type { Project } from "@/data/projects";

type ProjectsDb = { projects: Project[] };

const DB_PATH = path.join(process.cwd(), "data", "db", "projects.json");

async function readDb(): Promise<ProjectsDb> {
  const raw = await fs.readFile(DB_PATH, "utf8");
  return JSON.parse(raw) as ProjectsDb;
}

async function writeDb(db: ProjectsDb): Promise<void> {
  const tmp = DB_PATH + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 2) + "\n", "utf8");
  await fs.rename(tmp, DB_PATH);
}

export async function getProjects(): Promise<Project[]> {
  const db = await readDb();
  return db.projects;
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.id === id);
}

export async function upsertProject(project: Project): Promise<void> {
  const db = await readDb();
  const idx = db.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) db.projects[idx] = project;
  else db.projects.push(project);
  await writeDb(db);
}

export async function deleteProject(id: string): Promise<void> {
  const db = await readDb();
  db.projects = db.projects.filter((p) => p.id !== id);
  await writeDb(db);
}
