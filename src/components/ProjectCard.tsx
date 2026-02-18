import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  number: string;
  title: string;
  subtitle: string;
  overview: string;
  techTags: string[];
  highlights: string[];
  link?: { url: string; label: string };
  image?: { src: string; alt: string };
  images?: Array<{ src: string; alt: string }>;
  imageLayout?: "grid" | "stack";
}

const ProjectCard = ({
  number,
  title,
  subtitle,
  overview,
  techTags,
  highlights,
  link,
  image,
  images,
  imageLayout = "grid",
}: ProjectCardProps) => {
  const imageList = images ?? (image ? [image] : []);
  const imageContainerClass =
    imageList.length <= 1 || imageLayout === "stack"
      ? "grid grid-cols-1"
      : "grid grid-cols-1 sm:grid-cols-2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-colors group h-full flex flex-col"
    >
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-primary">{number}</span>
          <span className="text-xs text-muted-foreground font-mono">{subtitle}</span>
        </div>
        {link && (
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
          >
            {link.label} <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">{overview}</p>
        {imageList.length > 0 && (
          <div className={`mb-5 gap-3 ${imageContainerClass}`}>
            {imageList.map((img) => (
              <figure key={img.src} className="h-56 md:h-64 rounded-md border border-border bg-secondary/30 overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {techTags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-sm bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <ul className="space-y-1.5">
          {highlights.map((h) => (
            <li key={h} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
