import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Research Consultant",
    bio: "PhD in Applied Statistics with 10+ years guiding doctoral candidates through quantitative research design and data analysis.",
    initials: "SM",
    color: "bg-primary/10 text-primary"
  },
  {
    name: "Prof. James Okafor",
    role: "Academic Writing Specialist",
    bio: "Former university lecturer and published author specialising in research paper structuring, literature reviews, and journal submissions.",
    initials: "JO",
    color: "bg-accent/10 text-accent"
  },
  {
    name: "Dr. Aisha Rahman",
    role: "Data Analysis Expert",
    bio: "PhD in Biostatistics with deep expertise in SPSS, R, and Python. Specialises in mixed-methods research for MPhil and PhD theses.",
    initials: "AR",
    color: "bg-primary/10 text-primary"
  },
  {
    name: "Dr. Carlos Mendez",
    role: "Thesis & Dissertation Advisor",
    bio: "PhD supervisor with 15 years of experience supporting research students from proposal through to final defence across multiple disciplines.",
    initials: "CM",
    color: "bg-accent/10 text-accent"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">Our Team</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">Experts behind your success</h3>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Our team of experienced academics and researchers brings real-world scholarly expertise to every project we undertake.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group flex flex-col bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl ${member.color} flex items-center justify-center text-xl font-bold mb-6 transition-transform duration-300 group-hover:scale-110`}>
                {member.initials}
              </div>
              <h4 className="text-lg font-semibold text-foreground leading-tight mb-1">{member.name}</h4>
              <p className="text-sm font-medium text-primary mb-4">{member.role}</p>
              <p className="text-sm text-muted-foreground font-light leading-relaxed flex-1">{member.bio}</p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-border">
                <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-white transition-colors duration-200">
                  <Linkedin className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-white transition-colors duration-200">
                  <Mail className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
