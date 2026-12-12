const SCENES = [
  { id: 'scene-1', title: 'Opening' },
  { id: 'scene-2', title: 'Starry Night' },
  { id: 'scene-3', title: 'Garden of Love' },
  { id: 'scene-4', title: 'Love Letter' },
  { id: 'scene-5', title: 'Memories' },
  { id: 'scene-6', title: 'Finale' },
];

export default function ScrollNav({ activeScene }) {
  const scrollToScene = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="scroll-indicator" id="scrollNav" aria-label="Scene navigation">
      {SCENES.map((scene, idx) => (
        <button
          key={scene.id}
          type="button"
          className={`scroll-dot ${activeScene === idx ? 'active' : ''}`}
          title={scene.title}
          aria-label={`Jump to ${scene.title}`}
          onClick={() => scrollToScene(scene.id)}
        />
      ))}
    </nav>
  );
}
