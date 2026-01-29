"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectCard({ project }: any) {
  return (
    <motion.div whileHover={{ opacity: 0.9 }} className="group">
      <Link href={`/work/${project.slug}`}>
        <img src={project.cover} alt={project.title} className="w-full object-cover" />
        <p className="mt-4 text-sm tracking-widest opacity-0 group-hover:opacity-70 transition-opacity duration-700">
          {project.title}
        </p>
      </Link>
    </motion.div>
  );
}
