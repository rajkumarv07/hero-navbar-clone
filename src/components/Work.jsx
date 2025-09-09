export default function Work() {
  const projects = ["BMW", "RIGI", "Nirmal Bang"];
  return (
    <section className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-12">Our Work</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((name) => (
          <div key={name} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="text-gray-600">Case Study & Design</p>
          </div>
        ))}
      </div>
    </section>
  );
}
