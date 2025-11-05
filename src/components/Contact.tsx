import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Github, Twitter } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// const socialLinks = [
//   { icon: Mail, label: "Email", href: "mailto:spru0911@gmail.com" },
//   { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
//   { icon: Github, label: "GitHub", href: "https://github.com" },
//   { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
// ];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>
        
        <div className="flex justify-center">
          <Card className="p-8 bg-card max-w-lg w-full">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-secondary border-border resize-none"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Send Message
              </Button>
            </form>
          </Card>
          {/* <Card className="p-8 bg-card">
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <p className="text-muted-foreground">
                Mumbai,<br />
                India
              </p>
            </Card> */}

          {/* <div className="space-y-6">
            <Card className="p-8 bg-card">
              <h3 className="text-2xl font-bold mb-6">Connect With Me</h3>
              <div className="space-y-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-lg bg-secondary hover:bg-primary/20 transition-colors duration-200 group"
                  >
                    <social.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-medium">{social.label}</span>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-8 bg-card">
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <p className="text-muted-foreground">
                Mumbai,<br />
                India
              </p>
            </Card>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;


// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import emailjs from "emailjs-com";
// import { useState } from "react";
// import { toast } from "sonner";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     emailjs.send(
//       "YOUR_SERVICE_ID", 
//       "YOUR_TEMPLATE_ID", 
//       {
//         from_name: formData.name,
//         from_email: formData.email,
//         message: formData.message,
//         to_email: "sk@gmail.com", // receiver email
//       },
//       "YOUR_PUBLIC_KEY"
//     )
//     .then(() => {
//       toast.success("Message sent successfully!");
//       setFormData({ name: "", email: "", message: "" });
//     })
//     .catch((error) => {
//       toast.error("Failed to send message!");
//       console.error(error);
//     });
//   };

//   return (
//     <section id="contact" className="py-24 bg-secondary/30 flex justify-center">
//       <div className="container mx-auto px-6 flex justify-center">
//         <Card className="p-10 bg-card max-w-lg w-full">
//           <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
//             Get In <span className="text-primary">Touch</span>
//           </h2>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <Input
//               placeholder="Your Name"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               required
//               className="bg-secondary border-border"
//             />

//             <Input
//               type="email"
//               placeholder="Your Email"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//               required
//               className="bg-secondary border-border"
//             />

//             <Textarea
//               placeholder="Your Message"
//               value={formData.message}
//               onChange={(e) =>
//                 setFormData({ ...formData, message: e.target.value })
//               }
//               required
//               rows={5}
//               className="bg-secondary border-border resize-none"
//             />

//             <Button
//               type="submit"
//               className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
//             >
//               Send Message
//             </Button>
//           </form>
//         </Card>
//       </div>
//     </section>
//   );
// };

// export default Contact;
