function LearningOutcomes() {
  const outcomes = [
    "Understand AI fundamentals",
    "Learn Robotics basics",
    "Build AI-powered projects",
    "Develop coding skills",
    "Improve problem-solving",
    "Present a final project",
  ];

  return (
    <section className="py-16 px-6 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-10">
        Learning Outcomes
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {outcomes.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <p className="font-medium">✅ {item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LearningOutcomes;