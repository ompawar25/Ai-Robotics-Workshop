function WorkshopDetails() {
  const details = [
    { title: "Age Group", value: "8–14 Years" },
    { title: "Duration", value: "4 Weeks" },
    { title: "Mode", value: "Online" },
    { title: "Fee", value: "₹2,999" },
    { title: "Start Date", value: "15 July 2026" },
  ];

  return (
    <section className="py-16 px-6">
      <h2 className="text-4xl font-bold text-center mb-10">
        Workshop Details
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {details.map((item, index) => (
          <div
            key={index}
            className="shadow-lg rounded-xl p-6 text-center bg-white"
          >
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="mt-2 text-gray-600">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WorkshopDetails;