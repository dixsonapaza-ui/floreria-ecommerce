import { useMemo } from "react";
import "./FloatingLeaves.css";

export default function FloatingLeaves() {
  // Diferentes tipos de hojas - más variedad
  const leafTypes = [
    "🍃", "🌿", "🍂", "🍁", "🌱", "🌾", 
    "🍃", "🌿", "🍂", "🌱", "🌾", "🍁",
    "🍃", "🌿", "🌱", "🍂", "🌾", "🍁",
    "🍃", "🌿", "🍂", "🌱", "🌾", "🍁"
  ];

  // Generar más hojas con posiciones completamente aleatorias y bien distribuidas - 80 hojas
  const leaves = useMemo(() => {
    const leavesArray = [];
    const totalLeaves = 80;
    
    // Crear distribución uniforme usando un enfoque de "fuerza bruta" aleatoria
    // pero asegurando que cubra todo el espacio
    for (let i = 0; i < totalLeaves; i++) {
      // Distribución completamente aleatoria en todo el espacio visible y más allá
      const initialX = Math.random() * 120 - 10; // -10% a 110% (un poco fuera de los bordes)
      const initialY = Math.random() * 250 - 10; // -10% a 240% (cubre mucho más que la pantalla)
      
      leavesArray.push({
        id: i,
        type: leafTypes[i % leafTypes.length],
        initialX: initialX,
        initialY: initialY,
        size: 40 + Math.random() * 130, // Tamaño entre 40-170px
        rotation: Math.random() * 360, // Rotación inicial
        speed: 0.2 + Math.random() * 0.8, // Velocidad de flotación
        delay: Math.random() * 10, // Delay de animación
      });
    }
    
    return leavesArray;
  }, []);

  return (
    <div className="floating-leaves-container">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="floating-leaf"
          style={{
            left: `${leaf.initialX}%`,
            top: `${leaf.initialY}%`,
            fontSize: `${leaf.size}px`,
            transform: `rotate(${leaf.rotation}deg)`,
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${12 + leaf.speed * 15}s`,
          }}
        >
          {leaf.type}
        </div>
      ))}
    </div>
  );
}

