const courses = [
  {
    name: 'JEE Advanced',
    duration: '2 Years',
    fee: '₹2,50,000',
    description: 'Comprehensive preparation for JEE Advanced with expert faculty and mock tests.'
  },
  {
    name: 'NEET Preparation',
    duration: '2 Years',
    fee: '₹2,00,000',
    description: 'Complete medical entrance exam coaching with proven success rate.'
  },
  {
    name: 'Board Exam Coaching',
    duration: '1 Year',
    fee: '₹1,50,000',
    description: 'In-depth board exam preparation covering all subjects comprehensively.'
  },
  {
    name: 'Foundation Course',
    duration: '3 Years',
    fee: '₹1,80,000',
    description: 'Build strong fundamentals for competitive exams starting early.'
  },
  {
    name: 'Olympiad Training',
    duration: '1 Year',
    fee: '₹1,20,000',
    description: 'Specialized coaching for science and math olympiads.'
  },
  {
    name: 'CA Foundation',
    duration: '4 Months',
    fee: '₹80,000',
    description: 'Professional accounting certification foundation course.'
  }
]

export default function Courses() {
  return (
    <section id="courses" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Courses
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-premium hover:shadow-lg shadow-lift p-8 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-primary mb-3">
                {course.name}
              </h3>
              <div className="space-y-3 mb-6 text-sm text-foreground">
                <p className="flex justify-between">
                  <span className="font-semibold">Duration:</span>
                  <span>{course.duration}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-semibold">Fee:</span>
                  <span className="text-gold font-bold">{course.fee}</span>
                </p>
              </div>
              <p className="text-foreground leading-relaxed mb-6">
                {course.description}
              </p>
              <button className="w-full py-2 bg-primary text-white font-bold rounded-lg hover:bg-opacity-90 transition-all">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
