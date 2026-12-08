const steps = [
  {
    title: "Pick your bucket",
    text: "Shrimp, mussels, clams, chicken, lobster or crab. Corn and potatoes come with every bucket.",
  },
  {
    title: "Choose your sauce",
    text: "Cajun, Garlic Butter, Lemon Pepper, or our signature OG Sauce.",
  },
  {
    title: "Pick your heat",
    text: "Mild, Medium, Hot or Extra Hot. We cook it fresh to order.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-10 text-center text-4xl uppercase text-ink sm:text-5xl">How It Works</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-card p-7">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-red font-heading text-lg font-bold text-white">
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
