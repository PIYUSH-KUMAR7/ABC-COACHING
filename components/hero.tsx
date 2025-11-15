export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 gradient-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              ABC Institute
            </h1>
            <p className="text-xl text-blue-100">
              Shaping Future, Building Careers
            </p>
            <p className="text-blue-100 leading-relaxed max-w-md">
              Excellence in education through expert faculty, comprehensive curriculum, and proven results. Join thousands of successful students.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-3 bg-white text-primary font-bold rounded-full hover:scale-105 transition-transform shadow-lg">
                Enroll Now
              </button>
              <button className="px-8 py-3 bg-text-gold text-white font-bold rounded-full hover:scale-105 transition-transform border-2 border-white">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:block">
            <img
              src="/modern-classroom-education-students-studying.jpg"
              alt="Classroom"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
