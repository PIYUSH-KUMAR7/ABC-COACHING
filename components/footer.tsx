export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                <span className="text-primary font-bold">ABC</span>
              </div>
              <span className="font-bold text-lg">ABC Institute</span>
            </div>
            <p className="text-blue-100 text-sm">
              Shaping future careers through excellence in education.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-100 text-sm">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Courses</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Courses</h4>
            <ul className="space-y-2 text-blue-100 text-sm">
              <li><a href="#" className="hover:text-white transition">JEE Advanced</a></li>
              <li><a href="#" className="hover:text-white transition">NEET</a></li>
              <li><a href="#" className="hover:text-white transition">Board Exams</a></li>
              <li><a href="#" className="hover:text-white transition">Foundation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-blue-100 bg-opacity-20 flex items-center justify-center hover:bg-opacity-40 transition"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-blue-400 pt-8 text-center text-blue-100">
          <p>&copy; 2025 ABC Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
