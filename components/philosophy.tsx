"use client"

import { useEffect, useRef, useState } from "react"

export function Philosophy() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-32 lg:py-40 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Content */}
          <div className="lg:order-2">
            <p
              className={`text-xs tracking-[0.3em] uppercase text-accent mb-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              About Me
            </p>

            <h2
              className={`font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-foreground mb-8 text-balance transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Where Discipline Meets Code
            </h2>

            <div
              className={`space-y-6 text-muted-foreground leading-relaxed transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p>
                You know what karate and coding have in common? Both require you to fail a hundred times before you nail
                that perfect form – or that perfect function.
              </p>
              <p>
                My story doesn't start with a computer. It starts on a karate mat in Mysore, where I learned that the
                difference between a white belt and a black belt is simply refusing to give up. That kid who practiced
                the same kick a thousand times? He's the same person who now debugs code until it's flawless.
              </p>
              <p>
                The discipline of an athlete. The strategy of a cricket captain. The leadership of a club president. The
                curiosity of an eternal student. I bring my whole self to my work because great technology isn't built
                in isolation—it's built by people who understand people.
              </p>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border transition-all duration-1000 delay-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div>
                <p className="font-serif text-3xl md:text-4xl text-accent">8.58</p>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mt-2">CGPA</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-accent">5+</p>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mt-2">Projects</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl text-accent">3</p>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mt-2">Months Internship</p>
              </div>
            </div>
          </div>

          {/* Left Column - Image/Quote */}
          <div
            className={`relative transition-all duration-1000 lg:order-1 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="bg-card rounded-lg p-8 border border-border">
              <p className="text-muted-foreground leading-relaxed italic mb-6">
                "Code is poetry. Every function is a verse, every application is a story, and every bug is just a plot
                twist waiting to be resolved."
              </p>
              <p className="text-sm font-sans text-foreground">— Karthik S Gowda</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
