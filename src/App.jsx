import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars, MapPin, Calendar, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

function App() {
  const triggerConfetti = () => {
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#c9a473', '#e8d5d1', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#c9a473', '#e8d5d1', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      const phoneNumber = "593987376637";
      const message = encodeURIComponent("Confirmo mi asistencia, gracias por la invitacion");
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    }, 2500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 1, staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="app-container">
      <motion.div 
        className="glass-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h2 className="title-cursive">Mi Bautizo</h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="subtitle">Estás invitado</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <img src="/camila.jpeg" alt="Camila" className="media-avatar" />
          <h1 className="name">Camila Guano</h1>
        </motion.div>

        <motion.div variants={itemVariants} className="details-section">
          <div className="detail-row">
            <span className="detail-label">Mamá</span>
            <span className="detail-value">Leidy Guano</span>
          </div>

          <div className="detail-row" style={{ marginTop: '15px' }}>
            <span className="detail-label">Padrinos</span>
            <div className="padrinos-value">
              <span className="detail-value">Esteban Guano</span>
              <Heart size={16} color="#c9a473" style={{ margin: '0 5px' }} />
              <span className="detail-value">Jessica Chasiluisa</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="event-info-section">
          <div className="event-card-container">
            <div className="event-card">
              <div className="event-icon-wrapper">
                <Calendar size={24} color="#c9a473" />
              </div>
              <h3 className="event-title">Fecha</h3>
              <p className="event-text">Sábado, 2 de Mayo de 2026</p>
            </div>

            <div className="event-card">
              <div className="event-icon-wrapper">
                <Clock size={24} color="#c9a473" />
              </div>
              <h3 className="event-title">Hora</h3>
              <p className="event-text">5:00 PM</p>
            </div>
          </div>
          
          <div className="event-card-container" style={{ marginTop: '15px' }}>
            <div className="event-card">
              <div className="event-icon-wrapper">
                <MapPin size={24} color="#c9a473" />
              </div>
              <h3 className="event-title">Ceremonia</h3>
              <a 
                href="https://maps.app.goo.gl/ThYBxShCZDGdgDT46" 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-button"
              >
                Ver Ubicación
              </a>
            </div>

            <div className="event-card">
              <div className="event-icon-wrapper">
                <MapPin size={24} color="#c9a473" />
              </div>
              <h3 className="event-title">Festejo</h3>
              <a 
                href="https://maps.app.goo.gl/YhwHMREhmgYes2Rd7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-button"
              >
                Ver Ubicación
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="media-video-container">
          <video controls preload="metadata" playsInline poster="/camila.jpeg">
            <source src="/camila.mp4" type="video/mp4" />
            Tu navegador no soporta el formato de video.
          </video>
        </motion.div>

        <motion.div variants={itemVariants}>
          <button className="action-button" onClick={triggerConfetti}>
            <Stars size={20} />
            Confirmar Asistencia
          </button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="footer-text">
            ¡Nos encantaría contar con tu presencia en este día tan especial!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
