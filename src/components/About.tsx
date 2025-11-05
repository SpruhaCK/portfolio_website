const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="space-y-6 text-foreground/80 leading-relaxed">
            <p className="text-lg">
              I am a curious and hands-on CS student who enjoys turning ideas into real, working projects. I learn best by
              building and love exploring new tools through practical experience. I am always eager to grow, take on new
              challenges, and create things that make a difference.
            </p>
            
            <p className="text-lg">
              My journey in tech began with a curiosity about how things work, which evolved into 
              a career focused on innovation and continuous learning. I believe in writing clean, 
              maintainable code and creating products that make a difference.
            </p>
            
            <p className="text-lg">
              When I'm not coding, you'll find me exploring new technologies, participating in hackathons, or listening to music on Spotify.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
