const images = [
  '/diverse-classroom.png',
  '/computer-lab-facility.jpg',
  '/library-books-study.jpg',
  '/laboratory-equipment-science.jpg',
  '/seminar-hall-lecture.jpg',
  '/student-activities-event.jpg'
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-premium hover:shadow-lift transition-all"
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
