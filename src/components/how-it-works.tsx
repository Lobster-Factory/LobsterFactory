const steps = [
  {
    title: "Pick your bucket",
    text: "Shrimp, mussels, clams, chicken, lobster or crab.",
  },
  {
    title: "Choose two sides",
    text: "Corn, potatoes, boiled egg or steamed rice.",
  },
  {
    title: "Choose your sauce",
    text: "The OG Sauce, Cajun, Garlic Butter or Lemon Pepper.",
  },
  {
    title: "Pick your spice",
    text: "Mild, Medium, Hot or Extra Hot. Cooked fresh to order.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-10 text-center text-4xl uppercase text-ink sm:text-5xl">
          How It <span className="text-accent">Works</span>
        </h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-card p-7">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent font-heading text-lg font-bold text-black">
                {i + 1}
              </span>
              <h3 className="mb-2 text-2xl uppercase text-ink">{step.title}</h3>
              <p className="text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
