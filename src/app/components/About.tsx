import { motion } from "motion/react";
import { GraduationCap, MapPin, Phone, Mail, Calendar, Cpu, Code2, Film, Layers3, PenTool, WandSparkles } from "lucide-react";

const glass = {
  background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(192,132,252,0.04) 100%)",
  backdropFilter: "blur(24px) saturate(1.8)",
  WebkitBackdropFilter: "blur(24px) saturate(1.8)",
  border: "1px solid rgba(192,132,252,0.15)",
  boxShadow: "0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
};

function InfoCard({
  icon: Icon,
  label,
  value,
  delay,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="flex items-start gap-3 p-4 rounded-2xl group relative overflow-hidden"
      style={glass}
    >
      {/* shimmer top */}
      <span className="absolute inset-x-4 top-0 h-px rounded-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.3), transparent)" }} />
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, rgba(192,132,252,0.2), rgba(109,40,217,0.15))",
          border: "1px solid rgba(192,132,252,0.25)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)",
        }}
      >
        <Icon size={16} className="text-[#c084fc]" />
      </div>
      <div>
        <p className="text-[#c084fc] text-xs mb-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {label}
        </p>
        <p className="text-white text-sm font-medium">{value}</p>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#6d28d9]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-[#c084fc] text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>01.</span>
          <h2 className="text-white" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700 }}>
            About Me
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#c084fc]/20 to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#ad9fbd] leading-relaxed mb-6"
              style={{ fontSize: "0.97rem" }}
            >
              আমি একজন Full Stack Web Developer, UI/UX Designer, Graphic
              Designer, Video Editor এবং Motion Designer। Code, visual design ও
              motion একসাথে ব্যবহার করে meaningful digital experiences তৈরি
              করতে ভালোবাসি। বর্তমানে Mangrove Institute of Science and
              Technology, Khulna-তে Diploma in Engineering নিয়ে পড়াশোনা করছি।
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[#ad9fbd] leading-relaxed mb-10"
              style={{ fontSize: "0.97rem" }}
            >
              I build complete web applications, design intuitive interfaces and
              create visual stories through graphic design, video editing and
              motion graphics. Adobe After Effects is part of my creative
              workflow for animation, compositing and polished motion design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="grid grid-cols-2 gap-3 mb-10"
            >
              {[
                { icon: Code2, label: "Full Stack Web Developer" },
                { icon: PenTool, label: "Graphic Designer" },
                { icon: Film, label: "Video Editor" },
                { icon: WandSparkles, label: "Motion Designer" },
                { icon: Layers3, label: "After Effects" },
              ].map(({ icon: Icon, label }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -3, rotateX: -2, rotateY: 3 }}
                  className={`flex items-center gap-3 rounded-2xl p-3 ${
                    label === "Full Stack Web Developer" ? "col-span-2" : ""
                  }`}
                  style={{
                    ...glass,
                    transformStyle: "preserve-3d",
                    perspective: 700,
                  }}
                >
                  <span className="grid size-8 place-items-center rounded-xl border border-[#c084fc]/25 bg-[#c084fc]/10 text-[#c084fc]">
                    <Icon size={15} />
                  </span>
                  <span
                    className="text-xs font-medium text-[#f8f5ff]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats — liquid glass */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-3 gap-4 mb-10"
            >
              {[
                { value: "15+", label: "Projects" },
                { value: "CST", label: "Diploma" },
                { value: "3+", label: "Years Coding" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="text-center p-4 rounded-2xl relative overflow-hidden"
                  style={glass}
                >
                  <span className="absolute inset-x-3 top-0 h-px rounded-full"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.4), transparent)" }} />
                  <div className="text-[#c084fc] mb-1" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.8rem", fontWeight: 800 }}>
                    {stat.value}
                  </div>
                  <div className="text-[#ad9fbd] text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="grid gap-3">
            <InfoCard icon={GraduationCap} label="Education" value="Diploma in Engineering" delay={0} />
            <InfoCard icon={Cpu} label="Institute" value="Mangrove Institute of Science and Technology, Khulna" delay={0.05} />
            <InfoCard icon={MapPin} label="Address" value="Jhikargacha, Jashore — Post Office 7420" delay={0.1} />
            <InfoCard icon={Phone} label="Phone" value="01608474429" delay={0.15} />
            <InfoCard icon={Mail} label="Email" value="eng.sanjadulislamsun@gmail.com" delay={0.2} />
            <InfoCard icon={Calendar} label="Status" value="Open to Freelance & Full-time Opportunities" delay={0.25} />
          </div>
        </div>
      </div>
    </section>
  );
}
