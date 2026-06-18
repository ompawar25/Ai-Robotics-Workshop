function Testimonials() {
  const testimonials = [
    {
      name: "Aarav, Age 12",
      feedback: "I loved building my first robot and learning AI concepts.",
    },
    {
      name: "Siya, Age 11",
      feedback: "The workshop was fun, interactive, and easy to follow.",
    },
    {
      name: "Vihaan, Age 13",
      feedback: "I gained confidence in coding and robotics projects.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">
        What Students Say
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <p className="text-gray-600 mb-4">
              "{item.feedback}"
            </p>
            <h3 className="font-bold">{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;