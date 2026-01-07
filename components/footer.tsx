export function Footer() {
  return (
    <footer className="py-16 px-6 lg:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Logo & Tagline */}
          <div className="md:col-span-4">
            <p className="font-serif text-2xl tracking-wide text-foreground mb-4">Karthik S Gowda</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Storyteller who uses React instead of pen. Building applications that matter.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-7">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Navigate</p>
            <nav className="flex flex-col gap-3">
              <a href="#about" className="text-sm text-foreground hover:text-accent transition-colors">
                About
              </a>
              <a href="#skills" className="text-sm text-foreground hover:text-accent transition-colors">
                Skills
              </a>
              <a href="#journey" className="text-sm text-foreground hover:text-accent transition-colors">
                Journey
              </a>
              <a href="#contact" className="text-sm text-foreground hover:text-accent transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Connect</p>
            <nav className="flex flex-col gap-3">
              <a href="https://linkedin.com" className="text-sm text-foreground hover:text-accent transition-colors">
                LinkedIn
              </a>
              <a href="https://github.com" className="text-sm text-foreground hover:text-accent transition-colors">
                GitHub
              </a>
              <a href="https://twitter.com" className="text-sm text-foreground hover:text-accent transition-colors">
                Twitter
              </a>
            </nav>
          </div>

          {/* Quick Fact */}
          <div className="md:col-span-2">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Fun Fact</p>
            <p className="text-sm text-foreground">Code at 3 AM. Karate at dawn. Coffee always.</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Karthik S Gowda. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">Built with passion, caffeine, and code</p>
        </div>
      </div>
    </footer>
  )
}
