import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { featuredProjects } from '../mockData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-[#C1E8FF]/20 dark:from-[#021024] dark:to-[#052659]/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4 transition-colors">
            Featured Projects
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA] transition-colors">
            Explore our portfolio of modern digital solutions delivered for clients across industries.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] bg-white dark:bg-[#052659]/70 backdrop-blur-sm"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden bg-[#C1E8FF]/20 dark:bg-[#021024]/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021024]/90 via-[#021024]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              <CardHeader>
                <CardDescription className="text-[#5483B3] dark:text-[#7DA0CA] font-medium mb-2 transition-colors">
                  {project.category}
                </CardDescription>
                <CardTitle className="text-xl text-[#021024] dark:text-[#C1E8FF] group-hover:text-[#5483B3] dark:group-hover:text-[#7DA0CA] transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-[#052659] dark:text-[#7DA0CA] mb-4 transition-colors">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-[#C1E8FF]/40 dark:bg-[#5483B3]/30 text-[#052659] dark:text-[#C1E8FF] hover:bg-[#5483B3]/40 dark:hover:bg-[#7DA0CA]/40 transition-all duration-300 border border-[#5483B3]/20"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;