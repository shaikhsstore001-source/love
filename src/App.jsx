import { useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import ScrollNav from './components/ScrollNav';
import Scene1Opening from './components/Scene1Opening';
import Scene2StarryNight from './components/Scene2StarryNight';
import Scene3Garden from './components/Scene3Garden';
import Scene4LoveLetter from './components/Scene4LoveLetter';
import Scene5Memories from './components/Scene5Memories';
import Scene6Finale from './components/Scene6Finale';

const SCENE_IDS = ['scene-1', 'scene-2', 'scene-3', 'scene-4', 'scene-5', 'scene-6'];

export default function App() {
  const [activeScene, setActiveScene] = useState(0);
  const [moonTrigger, setMoonTrigger] = useState(0);

  useEffect(() => {
    const scenes = SCENE_IDS.map((id) => document.getElementById(id)).filter(Boolean);

    const sceneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SCENE_IDS.indexOf(entry.target.id);
            if (idx !== -1) setActiveScene(idx);
            if (entry.target.id === 'scene-2') {
              setMoonTrigger((prev) => prev + 1);
            }
          }
        });
      },
      { threshold: 0.45 }
    );

    scenes.forEach((s) => sceneObserver.observe(s));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.04 }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    return () => {
      sceneObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollNav activeScene={activeScene} />
      <Scene1Opening />
      <Scene2StarryNight moonTrigger={moonTrigger} />
      <Scene3Garden />
      <Scene4LoveLetter />
      <Scene5Memories />
      <Scene6Finale />
    </>
  );
}
