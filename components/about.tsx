export default function About() {
  return (
    <section id="aboutus" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About ABC Institute
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/professional-institute-building-exterior.jpg"
              alt="Institute"
              className="rounded-2xl shadow-premium"
            />
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
              <p className="text-foreground leading-relaxed">
                To provide world-class education and coaching that empowers students to achieve their academic and career goals.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
              <p className="text-foreground leading-relaxed">
                To be recognized as a leading educational institute known for excellence, innovation, and student success.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center p-4 bg-gold-light rounded-xl">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-foreground font-medium">Years of Excellence</p>
              </div>
              <div className="text-center p-4 bg-gold-light rounded-xl">
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-foreground font-medium">Students Trained</p>
              </div>
              <div className="text-center p-4 bg-gold-light rounded-xl">
                <p className="text-3xl font-bold text-primary">95%</p>
                <p className="text-sm text-foreground font-medium">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
