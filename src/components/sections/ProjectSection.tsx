import Image from 'next/image';
import { loadProjects } from '@/lib/content/loadProjects';

export async function ProjectSection() {
  const projects = loadProjects();

  if (projects.length === 0) return null;

  return (
    <section className="py-16">
      <div className="mb-10">
        <h2 className="text-2xl font-medium mb-2">Selected Projects</h2>
      </div>
      
      <div className="flex flex-col gap-24">
        {projects.map((data, idx) => (
          <div key={data.id} className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`order-2 flex flex-col gap-4 ${idx % 2 !== 0 ? 'md:order-2' : 'md:order-1'}`}>
              <h3 className="text-2xl font-medium">{data.title}</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                {data.description}
              </p>
              
              {data.technologies && data.technologies.length > 0 && (
                <div className="flex gap-2 flex-wrap mt-2">
                  {data.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 text-xs bg-neutral-100 dark:bg-neutral-900 rounded-full text-neutral-600 dark:text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              
              {data.link && (
                <a 
                  href={data.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-4 text-sm font-medium underline underline-offset-4 hover:text-neutral-500 transition-colors"
                >
                  View Project \u2192
                </a>
              )}
            </div>
            
            <div className={`order-1 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 aspect-video relative ${idx % 2 !== 0 ? 'md:order-1' : 'md:order-2'}`}>
              {data.coverImage && (
                <Image 
                  src={data.coverImage} 
                  alt={data.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
