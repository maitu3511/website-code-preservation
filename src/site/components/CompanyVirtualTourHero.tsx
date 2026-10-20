import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ChevronDown, MapPin, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';

// Exact 16 architectural images representing all 16 scenes of SMD Nexa Solution
import smdGateImg from '../assets/images/smd_campus_main_gate_1791183648283.jpg';
import smdDoorsImg from '../assets/images/smd_entrance_glass_doors_1791183661127.jpg';
import smdLobbyImg from '../assets/images/smd_reception_lobby_1791183684479.jpg';
import smdReceptionWallImg from '../assets/images/smd_reception_wall_1791184008257.jpg';
import smdCorridorImg from '../assets/images/smd_office_corridor_1791183698693.jpg';
import smdHrCabinImg from '../assets/images/smd_hr_cabin_1791184021316.jpg';
import smdDevBayImg from '../assets/images/smd_engineering_workstations_1791183711392.jpg';
import smdBoardroomImg from '../assets/images/smd_boardroom_1791184039750.jpg';
import smdNexaBrewImg from '../assets/images/smd_nexa_brew_1791184052714.jpg';
import smdCollabZoneImg from '../assets/images/smd_collab_zone_1791184069321.jpg';
import smdFounderSuiteImg from '../assets/images/smd_founder_suite_1791184087946.jpg';
import smdTerraceCafeImg from '../assets/images/smd_terrace_cafe_1791184103264.jpg';
import smdMandirImg from '../assets/images/smd_spiritual_mandir_1791184119370.jpg';
import smdServerVaultImg from '../assets/images/smd_server_vault_1791184132528.jpg';
import smdVrRoboticsImg from '../assets/images/smd_vr_robotics_lab_1791184149744.jpg';
import smdAiHubImg from '../assets/images/smd_ai_command_hub_1791183722732.jpg';

interface Scene {
  id: string;
  name: string;
  shortLabel: string;
  location: string;
  image: string;
}

export const SCENES: Scene[] = [
  {
    id: 'campus-gate',
    name: 'Main Campus Entrance Gate & Guard Post',
    shortLabel: '1. Campus Gate',
    location: 'Exterior Campus • Halol HQ',
    image: smdGateImg,
  },
  {
    id: 'glass-doors',
    name: 'Corporate Entrance Glass Portal',
    shortLabel: '2. Entrance Doors',
    location: 'Main Facade • SMD Nexa Portal',
    image: smdDoorsImg,
  },
  {
    id: 'reception-wall',
    name: 'Italian Marble Desk & 3D Glowing Logo Wall',
    shortLabel: '3. Logo Wall',
    location: 'Reception Concierge • Welcome Desk',
    image: smdReceptionWallImg,
  },
  {
    id: 'mandir',
    name: 'SMD Spiritual Center & Sacred Mandir',
    shortLabel: '4. Mandir',
    location: 'Spiritual Center • Private Sanctuary',
    image: smdMandirImg,
  },
  {
    id: 'engineering-bay',
    name: 'Open Software Engineering Bay & Workstations',
    shortLabel: '5. Dev Bay',
    location: 'Tech Floor • Developer Pods',
    image: smdDevBayImg,
  },
  {
    id: 'tech-corridor',
    name: 'Executive Tech Corridor & Glass Cabins',
    shortLabel: '6. Office Corridor',
    location: 'Floor 1 • Corporate Wing',
    image: smdCorridorImg,
  },
  {
    id: 'founder-suite',
    name: 'Founder & Managing Director Penthouse Suite',
    shortLabel: '7. Founder Suite',
    location: 'Executive Penthouse • Founder Suite',
    image: smdFounderSuiteImg,
  },
  {
    id: 'hr-suite',
    name: 'HR & People Operations Glass Cabin',
    shortLabel: '8. HR Suite',
    location: 'Executive Wing • Private Office',
    image: smdHrCabinImg,
  },
  {
    id: 'boardroom',
    name: 'Client Presentation Boardroom Suite',
    shortLabel: '9. Boardroom',
    location: 'Conference Floor • Boardroom',
    image: smdBoardroomImg,
  },
  {
    id: 'ai-command-hub',
    name: 'Central AI Command Center & Deep Tech Core',
    shortLabel: '10. AI Command Hub',
    location: 'Central AI Operations • Command Core',
    image: smdAiHubImg,
  },
  {
    id: 'reception-atrium',
    name: 'Double-Height Grand Atrium & Reception',
    shortLabel: '11. Atrium Lobby',
    location: 'Ground Floor • Reception Lobby',
    image: smdLobbyImg,
  },
  {
    id: 'vr-robotics',
    name: 'Metaverse VR, Robotics & Media Lab',
    shortLabel: '12. VR & Robotics',
    location: 'R&D Innovation Lab • Robotics Hub',
    image: smdVrRoboticsImg,
  },
  {
    id: 'server-vault',
    name: 'AI Data Center & Server Vault',
    shortLabel: '13. Server Vault',
    location: 'Core Tech Vault • Data Center',
    image: smdServerVaultImg,
  },
  {
    id: 'collab-zone',
    name: 'Innovation Collaboration Zone & Lounge',
    shortLabel: '14. Collab Zone',
    location: 'Agile Wing • Design Thinking Pod',
    image: smdCollabZoneImg,
  },
  {
    id: 'nexa-brew',
    name: 'Nexa Brew Cafeteria & Skyline Dining Lounge',
    shortLabel: '15. Nexa Brew',
    location: 'Upper Mezzanine • Cafeteria',
    image: smdNexaBrewImg,
  },
  {
    id: 'terrace-cafe',
    name: 'Terrace Café & Rooftop Collaboration Deck',
    shortLabel: '16. Terrace Café',
    location: 'Rooftop Deck • Skyline Garden',
    image: smdTerraceCafeImg,
  },
];

export const CompanyVirtualTourHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeAutoIndex, setActiveAutoIndex] = useState(0);
  const [isAutoTouring, setIsAutoTouring] = useState(false);

  // Substantially longer height (1200vh) so scrolling is slow, gradual and immersive
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky-smooth spring damper with low stiffness for slow, cinema-grade transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 24,
    restDelta: 0.0005,
  });

  // Calculate active scene index from scroll progress
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const idx = Math.min(
        SCENES.length - 1,
        Math.max(0, Math.floor(latest * SCENES.length))
      );
      setCurrentSceneIndex(idx);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Optional Auto-Tour player: glides slowly every 5 seconds if enabled
  useEffect(() => {
    if (!isAutoTouring) return;
    const interval = setInterval(() => {
      setActiveAutoIndex((prev) => {
        const next = (prev + 1) % SCENES.length;
        handleJumpToScene(next);
        return next;
      });
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoTouring]);

  const handleJumpToScene = (index: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = containerTop + containerHeight * (index / (SCENES.length - 1));
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const handlePrevScene = () => {
    const nextIdx = Math.max(0, currentSceneIndex - 1);
    handleJumpToScene(nextIdx);
  };

  const handleNextScene = () => {
    const nextIdx = Math.min(SCENES.length - 1, currentSceneIndex + 1);
    handleJumpToScene(nextIdx);
  };

  // Scroll hint fades immediately when user starts scrolling
  const hintOpacity = useTransform(smoothProgress, [0, 0.02], [1, 0]);
  const progressPercent = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const activeScene = SCENES[currentSceneIndex] || SCENES[0];

  return (
    <div
      ref={containerRef}
      className="relative h-[1200vh] bg-black"
    >
      {/* Sticky Fullscreen Viewport: 100% pure unobstructed view of SMD Nexa Solution */}
      <div className="sticky top-0 h-screen w-full overflow-hidden select-none bg-black">
        {/* Render all 16 scenes with slow, gradual cross-fades */}
        {SCENES.map((scene, idx) => {
          const total = SCENES.length;
          const start = (idx - 0.5) / total;
          const center = idx / total;
          const end = (idx + 0.8) / total;

          // Safe clamping for first and last scenes
          const inStart = Math.max(0, start);
          const inEnd = Math.min(1, end);

          // Calculate opacity for this specific scene based on smooth progress
          return (
            <SceneLayer
              key={scene.id}
              scene={scene}
              index={idx}
              currentSceneIndex={currentSceneIndex}
              smoothProgress={smoothProgress}
              inStart={inStart}
              center={center}
              inEnd={inEnd}
              isFirst={idx === 0}
              isLast={idx === total - 1}
            />
          );
        })}

        {/* Ultra-subtle cinematic vignette */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/65 via-transparent to-black/25" />

        {/* Bottom Walkthrough Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-30">
          <motion.div
            style={{ width: progressPercent }}
            className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
          />
        </div>
      </div>
    </div>
  );
};

// Sub-component for individual scene layers with slow smooth zoom & cross-dissolve
interface SceneLayerProps {
  scene: Scene;
  index: number;
  currentSceneIndex: number;
  smoothProgress: any;
  inStart: number;
  center: number;
  inEnd: number;
  isFirst: boolean;
  isLast: boolean;
}

const SceneLayer: React.FC<SceneLayerProps> = ({
  scene,
  index,
  currentSceneIndex,
  smoothProgress,
  inStart,
  center,
  inEnd,
  isFirst,
  isLast,
}) => {
  // Only mount image once nearby to keep initial page load blazing fast
  const [hasLoaded, setHasLoaded] = useState(index <= 1);

  useEffect(() => {
    if (Math.abs(index - currentSceneIndex) <= 2) {
      setHasLoaded(true);
    }
  }, [index, currentSceneIndex]);

  // Walk-in timeline: each scene owns one equal slice of the scroll.
  // 0%–75% of its slice: slow steady walk forward (scale 1.0 -> 1.25), fully visible.
  // 75%–100%: we "step through" into the next room — scale pushes to 1.6 while fading out,
  // and the next room fades in from 1.0 underneath.
  const total = SCENES.length;
  const segStart = index / total;
  const seg = 1 / total;
  const HOLD = 0.75;

  const opacity = useTransform(smoothProgress, (p: number) => {
    const t = (p - segStart) / seg; // 0..1 within this scene
    if (isLast && t >= 0) return 1;
    if (t >= 0 && t <= HOLD) return 1;
    if (t > HOLD && t <= 1) return 1 - (t - HOLD) / (1 - HOLD);
    // Fade in during the previous scene's step-through window
    if (!isFirst && t < 0 && t >= HOLD - 1) return (t - (HOLD - 1)) / (1 - HOLD);
    if (isFirst && t < 0) return 1;
    return 0;
  });

  const scale = useTransform(smoothProgress, (p: number) => {
    const t = (p - segStart) / seg;
    if (t <= 0) return 1.0;
    if (t <= HOLD) return 1.0 + (t / HOLD) * 0.25;
    if (t <= 1) return 1.25 + ((t - HOLD) / (1 - HOLD)) * 0.35;
    return 1.6;
  });

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
    >
      {hasLoaded && (
        <img
          src={scene.image}
          alt={scene.name}
          loading={index <= 1 ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      )}
    </motion.div>
  );
};
