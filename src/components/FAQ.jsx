function FAQ() {
  const faqs = [
    {
      question: "Do students need coding experience?",
      answer: "No, beginners are welcome."
    },
    {
      question: "Are classes live?",
      answer: "Yes, all sessions are conducted live online."
    },
    {
      question: "Will certificates be provided?",
      answer: "Yes, every participant receives a certificate."
    }
  ];

  return (
    <section className="py-16 px-6">
      <h2 className="text-4xl font-bold text-center mb-10">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="mb-4 bg-white shadow rounded-lg p-4"
          >
            <summary className="font-semibold cursor-pointer">
              {faq.question}
            </summary>
            <p className="mt-3 text-gray-600">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;