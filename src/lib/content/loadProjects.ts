import fs from 'fs';
import path from 'path';
import { ProjectSchema, ProjectData } from '@/types/content';

export function loadProjects(): ProjectData[] {
  const projectsDir = path.join(process.cwd(), 'content', 'projects');
  
  if (!fs.existsSync(projectsDir)) {
    return [];
  }

  const fileNames = fs.readdirSync(projectsDir).filter(name => name.endsWith('.json'));
  
  const projects = fileNames.map(fileName => {
    const id = fileName.replace(/\.json$/, '');
    const fullPath = path.join(projectsDir, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const data = JSON.parse(fileContents);
    
    const parsedData = ProjectSchema.parse(data);
    return {
      ...parsedData,
      id
    };
  });
  
  return projects;
}