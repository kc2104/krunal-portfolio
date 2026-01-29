"use client";
import { motion } from "framer-motion";
import { projects } from "@/lib/projects";
import { fadeUp } from "@/lib/motion";
import ProjectCard from "./ProjectCard";

export default function Gallery() {
  return (
    <section className="px-8 md:px-24 space-y-40">
      {projects.map(project => (
        <motion.div key={project.slug} variants={fadeUp} initial="hidden" whileInView="visible">
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </section>
  );
}
