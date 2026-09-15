import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <a
            href="#"
            className="font-display text-2xl font-bold text-foreground hover:text-primary transition-colors"
          >
            DK<span className="text-gradient">.</span>
          </a>

          <p className="text-muted-foreground font-body text-sm flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Devendra Kashyap
          </p>

          <p className="text-muted-foreground font-body text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
