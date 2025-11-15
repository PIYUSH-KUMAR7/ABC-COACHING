import { BookOpen, DollarSign, BarChart3, Clock, FileText, Trophy } from 'lucide-react'

const features = [
  { icon: BookOpen, title: 'Expert Faculty', desc: 'Highly qualified and experienced educators' },
  { icon: DollarSign, title: 'Affordable Fees', desc: 'Best pricing without compromising quality' },
  { icon: BarChart3, title: 'Weekly Test Series', desc: 'Regular assessments to track progress' },
  { icon: Clock, title: 'Daily Doubt Sessions', desc: 'Round-the-clock doubt clearing support' },
  { icon: FileText, title: 'Complete Notes', desc: 'Comprehensive study materials provided' },
  { icon: Trophy, title: 'Top Results', desc: '92% selection rate every year' }
]

export default function WhyChooseUs() {
  return (
    <section id="whychooseus" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Choose Us
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-premium p-8 text-center hover:shadow-lift transition-all"
              >
                <div className="w-16 h-16 rounded-full gradient-blue flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
