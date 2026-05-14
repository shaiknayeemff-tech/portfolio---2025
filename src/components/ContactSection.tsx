import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Download, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const contactInfo = {
  email: "shaikabdul3133@gmail.com",
  phone: "+91 9381160221", 
  location: "Hyderabad, Telangana, India",
  portfolio: "nayeem-portfolio-old.netlify.app"
};

const socialLinks = [
  {
    name: "LinkedIn",
    username: "@nayeem1403",
    url: "https://linkedin.com/in/nayeem1403",
    icon: Linkedin,
    color: "from-blue-600 to-blue-700"
  },
  {
    name: "GitHub", 
    username: "@Nayeem-stud",
    url: "https://github.com/Nayeem-stud",
    icon: Github,
    color: "from-gray-700 to-gray-900"
  },
  {
    name: "Portfolio",
    username: "Old Portfolio",
    url: "https://nayeem-portfolio-old.netlify.app",
    icon: ExternalLink,
    color: "from-green-600 to-green-700"
  }
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const openLink = (url: string) => {
    window.open(url.startsWith('http') ? url : `https://${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailClick = () => {
    window.open(`mailto:${contactInfo.email}`, '_self');
  };

  const handlePhoneClick = () => {
    window.open(`tel:${contactInfo.phone}`, '_self');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSendEmail = () => {
    const subject = `Message from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailtoLink = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_self');
  };

  return (
    <section id="contact" className="px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Follow the Artist</h2>
          <p className="text-xl text-muted-foreground">
            Let's connect and build something amazing together!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
            
            <div className="space-y-4 mb-8">
              <Card 
                className="group bg-spotify-card border-0 rounded-lg p-4 hover:bg-spotify-hover transition-all duration-300 cursor-pointer"
                onClick={handleEmailClick}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium break-all">{contactInfo.email}</p>
                  </div>
                </div>
              </Card>

              <Card 
                className="group bg-spotify-card border-0 rounded-lg p-4 hover:bg-spotify-hover transition-all duration-300 cursor-pointer"
                onClick={handlePhoneClick}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium">{contactInfo.phone}</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-spotify-card border-0 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">{contactInfo.location}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Social Links */}
            <h4 className="text-lg font-semibold text-foreground mb-4">Connect on Social Media</h4>
            <div className="grid grid-cols-1 gap-2 md:gap-3">
              {socialLinks.map((social, index) => (
                <Card 
                  key={index}
                  className="group bg-spotify-card border-0 rounded-lg p-4 hover:bg-spotify-hover transition-all duration-300 cursor-pointer"
                  onClick={() => openLink(social.url)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center`}>
                      <social.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                        {social.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{social.username}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form / Quick Actions */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Quick Message</h3>
            
            <Card className="bg-spotify-card border-0 rounded-lg p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Your Name</label>
                  <Input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name" 
                    className="bg-spotify-darker border-0 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Your Email</label>
                  <Input 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email" 
                    className="bg-spotify-darker border-0 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Message</label>
                  <Textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or just say hi!" 
                    rows={4}
                    className="bg-spotify-darker border-0 text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>
                
                <Button 
                  variant="spotify" 
                  size="lg" 
                  className="w-full"
                  onClick={handleSendEmail}
                >
                  <Mail className="h-5 w-5" />
                  Send Email
                </Button>
              </div>
            </Card>

            {/* Download Resume */}
            <Card className="bg-spotify-card border-0 rounded-lg p-6 mt-6">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-foreground mb-2">Download Resume</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get a detailed overview of my experience and skills
                </p>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={() => window.open('https://drive.google.com/file/d/1f-YTV6HL9J5OAPB1M8ZazZXehHwtGmaY/view', '_blank')}
                >
                  <Download className="h-5 w-5" />
                  Download PDF
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-spotify-gray-dark">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Designed & Developed with <Heart className="h-4 w-4 text-red-500" /> by Shaik Abdul Nayeem
          </p>
        </div>
      </div>
    </section>
  );
}
