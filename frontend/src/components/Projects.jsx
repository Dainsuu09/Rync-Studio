import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { featuredProjects } from '../mockData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-[#021024]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#021024] dark:text-[#C1E8FF] mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-[#052659] dark:text-[#7DA0CA]">
            Explore our portfolio of modern digital solutions delivered for clients across industries.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-[#052659]"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021024]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <CardHeader>
                <CardDescription className="text-[#5483B3] font-medium mb-2">
                  {project.category}
                </CardDescription>
                <CardTitle className="text-xl text-[#021024] dark:text-[#C1E8FF] group-hover:text-[#5483B3] dark:group-hover:text-[#7DA0CA] transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-[#052659] dark:text-[#7DA0CA] mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-[#C1E8FF]/30 dark:bg-[#5483B3]/20 text-[#052659] dark:text-[#C1E8FF] hover:bg-[#5483B3]/30"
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