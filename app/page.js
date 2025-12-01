import ChristmasLights from "../components/ChristmasLights";

export default function Page() {
  return (
    <main className="page">
      <header className="nav">
        <div className="brand">big Christmas tree</div>
        <ChristmasLights />
      </header>

      <section className="hero" aria-label="Hyper-realistic decorated Christmas tree">
        <div className="treeWrap">
          <img
            className="tree"
            src="https://images.unsplash.com/photo-1513639725746-c5d3e861f32a?q=80&w=2000&auto=format&fit=crop"
            alt="A hyper-realistic, elegant, decorated Christmas tree with lights and ornaments"
            width="1200"
            height="1600"
            loading="eager"
          />
          <div className="softGlow" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
