import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: " Oracle Certified Foundations Associate",
    issuer: "Oracle",
    date: "Oct 2025",
    icon: Award,
  },
  {
    id: 2,
    title: " AWS AI and ML Scholars",
    issuer: "Udacity",
    date: "Aug 2025",
    icon: Award,
  },
  {
    id: 3,
    title: " HackerRank SQL Basics",
    issuer: "HackerRank",
    date: "Jul 2025",
    icon: Award,
  },
  {
    id: 4,
    title: " Finlatics Machine Learning Program",
    issuer: "Finlatics",
    date: "Feb 2025",
    icon: Award,
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="text-primary">Certificates</span> & Achievements
        </h2>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <Card 
              key={cert.id} 
              className="p-6 bg-card hover:border-primary transition-colors duration-300 cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                  <cert.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm">{cert.issuer}</p>
                  <p className="text-accent text-sm mt-2">{cert.date}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
