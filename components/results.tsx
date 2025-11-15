const toppers = [
  { name: 'Arjun Sharma', rank: 'AIR 1', exam: 'JEE Advanced', gender: 'male' },
  { name: 'Priya Verma', rank: 'AIR 45', exam: 'NEET', gender: 'female' },
  { name: 'Rahul Singh', rank: 'AIR 12', exam: 'JEE Advanced', gender: 'male' },
  { name: 'Isha Patel', rank: '100%', exam: 'Board Exams', gender: 'female' },
]

export default function Results() {
  const getImagePrompt = (name: string, gender: string, exam: string) => {
    const genderDescriptor = gender === 'female' ? 'young Indian woman, girl' : 'young Indian man, boy'
    return `professional portrait of ${name}, ${genderDescriptor}, preparing for ${exam} exam, achievement focused, confident, determined, Indian student, high quality professional photo`
  }

  return (
    <section id="results" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Top Achievers
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {toppers.map((topper, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-premium overflow-hidden hover:shadow-lift transition-all text-center"
            >
              <div className="gradient-blue h-48 flex items-center justify-center">
                <img
                  src={`/professional-portrait.png?height=200&width=200&query=${encodeURIComponent(getImagePrompt(topper.name, topper.gender, topper.exam))}`}
                  alt={topper.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-primary mb-1">
                  {topper.name}
                </h3>
                <p className="text-gold font-bold text-xl mb-2">
                  {topper.rank}
                </p>
                <p className="text-sm text-foreground">
                  {topper.exam}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-premium p-12 text-center">
          <p className="text-5xl font-bold text-gold mb-2">92%</p>
          <p className="text-2xl font-bold text-primary">
            Selection Rate Every Year
          </p>
        </div>
      </div>
    </section>
  )
}
