import Reveal from "./Reveal";

export default function Philosophy() {
  return (
    <section id="collection" className="mx-auto grid max-w-6xl gap-16 px-6 py-32 md:grid-cols-2 md:px-10 md:py-56">
      <Reveal><h2 className="font-serif text-5xl font-light leading-[1.02] md:text-8xl">Some things are felt, never seen.</h2></Reveal>
      <Reveal delay={0.3} className="self-end">
        <p className="max-w-md font-serif text-xl leading-loose text-beige">A fragrance is the most personal thing you wear. It arrives before you do and lingers after you leave, and it holds a memory no one else can read. It asks for no explanation. It is simply, quietly, yours.</p>
      </Reveal>
    </section>
  );
}
