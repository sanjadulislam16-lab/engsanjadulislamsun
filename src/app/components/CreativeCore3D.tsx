import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Code2, Database, Film, Layers3, ServerCog, Sparkles } from "lucide-react";

const nodes = [
  {
    className: "pipeline-node-frontend",
    icon: Code2,
    number: "01",
    title: "Frontend",
    detail: "Interfaces & interaction",
  },
  {
    className: "pipeline-node-api",
    icon: ServerCog,
    number: "02",
    title: "API",
    detail: "Logic & communication",
  },
  {
    className: "pipeline-node-data",
    icon: Database,
    number: "03",
    title: "Database",
    detail: "Structured information",
  },
  {
    className: "pipeline-node-motion",
    icon: Sparkles,
    number: "04",
    title: "Motion",
    detail: "Movement & rhythm",
  },
  {
    className: "pipeline-node-after-effects",
    icon: Layers3,
    number: "05",
    title: "After Effects",
    detail: "Compositing & graphics",
  },
  {
    className: "pipeline-node-editing",
    icon: Film,
    number: "06",
    title: "Video Editing",
    detail: "Story & final delivery",
  },
];

export function CreativeCore3D() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const rotateY = useTransform(smoothX, [-1, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);

  return (
    <section className="creative-core-entry relative -mt-16 overflow-hidden pb-28 pt-36">
      <div className="creative-core-backdrop" aria-hidden="true" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#c084fc]/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 flex items-end justify-between gap-8"
        >
          <div>
            <p className="mb-3 text-xs text-[#c084fc]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {"// one connected creative system"}
            </p>
            <h2
              className="max-w-3xl text-white"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "clamp(1.75rem, 4vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.12,
              }}
            >
              From full-stack systems to moving stories.
            </h2>
          </div>
          <p className="hidden max-w-sm text-right text-sm leading-6 text-[#ad9fbd] md:block">
            A visual map of how code, data, design and motion connect in my workflow—from the first idea to the final
            shipped experience.
          </p>
        </motion.div>

        <div
          className="creative-pipeline-shell"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
            pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
          }}
          onPointerLeave={() => {
            pointerX.set(0);
            pointerY.set(0);
          }}
        >
          <div className="pipeline-grid" />
          <div className="pipeline-light pipeline-light-one" />
          <div className="pipeline-light pipeline-light-two" />

          <motion.div className="creative-pipeline-world" style={{ rotateX, rotateY }}>
            <svg className="pipeline-connections" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pipeline-line" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.12" />
                  <stop offset="50%" stopColor="#c084fc" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#f8f5ff" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <path d="M500 310 L205 145" />
              <path d="M500 310 L795 145" />
              <path d="M500 310 L145 345" />
              <path d="M500 310 L855 345" />
              <path d="M500 310 L260 520" />
              <path d="M500 310 L740 520" />
              <circle cx="500" cy="310" r="165" />
              <circle cx="500" cy="310" r="235" />
            </svg>

            <div className="pipeline-core" aria-label="Creative workflow core">
              <div className="pipeline-core-orbit pipeline-core-orbit-one" />
              <div className="pipeline-core-orbit pipeline-core-orbit-two" />
              <div className="pipeline-core-globe">
                <span className="pipeline-core-kicker">Idea</span>
                <strong>Build</strong>
                <span>Move</span>
                <small>Ship</small>
              </div>
            </div>

            {nodes.map(({ className, icon: Icon, number, title, detail }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 130, damping: 17 }}
                whileHover={{ scale: 1.08, z: 45 }}
                className={`pipeline-node ${className}`}
              >
                <span className="pipeline-node-number">{number}</span>
                <div className="pipeline-node-icon">
                  <Icon size={17} />
                </div>
                <div>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="pipeline-caption">
            <span>Idea</span>
            <i />
            <span>Code</span>
            <i />
            <span>Data</span>
            <i />
            <span>Motion</span>
            <i />
            <span>Story</span>
            <i />
            <span>Ship</span>
          </div>
        </div>
      </div>
    </section>
  );
}
