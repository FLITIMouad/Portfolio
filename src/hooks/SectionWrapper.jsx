export default function SectionWrapper(Component, id) {
  return function PortfolioSection() {
    return (
      <section id={id} className="wrap section-block">
        <Component />
      </section>
    );
  };
}
