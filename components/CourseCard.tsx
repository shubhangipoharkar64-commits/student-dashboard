"use client";

import { motion } from "framer-motion";
import {
  Layers,
  FileCode,
  Sparkles,
  Code,
} from "lucide-react";
interface CourseCardProps {
  title: string;
  progress: number;
  iconName:string;
}

export default function CourseCard({
  title,
  progress,
  iconName,
}: CourseCardProps) { 
  const icons = {
  Layers,
  FileCode,
  Sparkles,
  Code,
};

const Icon =
  icons[iconName as keyof typeof icons] || Layers;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="glass rounded-3xl p-6 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300"
    >
      <div className="mb-4">
  <Icon size={28} />
</div>
      <h3 className="font-semibold text-lg">
        {title}
      </h3>

      <p className="mt-3">
        Progress: {progress}%
      </p>

      <div className="w-full bg-zinc-800 h-3 rounded-full mt-4 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1 }}
          className="bg-white h-3 rounded-full"
        />
      </div>
    </motion.article>
  );
}