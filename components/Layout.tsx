
import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- Helper Components defined outside Layout ---

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => {
  // Handle Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-gray-900 border border-gray-700 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 text-gray-300 prose prose-invert prose-sm md:prose-base max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
};


const modalContent: Record<string, { title: string; content: React.ReactNode }> = {
    'About': { title: 'About Us', content: <p>This FOIA Request Generator is a tool designed to empower journalists, researchers, and the general public to easily access government records. We believe in the power of transparency to foster accountability and a more informed citizenry.</p> },
    'Contact': { title: 'Contact Information', content: <p>For inquiries, please reach out to us at <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a>. Visit our primary website at <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">doodax.com</a>.</p> },
    'Guide': { title: 'How-To Guide', content: <div><p>Using this tool is simple:</p><ol><li>Fill in your personal information in the 'Requester Info' section.</li><li>Specify the federal agency and its address.</li><li>Provide a clear and specific description of the documents you are requesting. The more detailed, the better.</li><li>If you believe you qualify for a fee waiver (e.g., if you are a journalist or the information is in the public interest), check the box and provide a strong justification.</li><li>Select your preferred format for the documents.</li><li>Click 'Generate Formal FOIA Request'.</li><li>Review the generated text, copy it, and send it to the relevant agency's FOIA office.</li></ol></div> },
    'Privacy Policy': { title: 'Privacy Policy', content: <p>We respect your privacy. This application is entirely client-side. No information you enter is stored, saved, or transmitted to our servers. All processing happens directly in your browser.</p> },
    'Terms of Service': { title: 'Terms of Service', content: <p>This tool is provided 'as is' without any warranties. The generated document is a template and does not constitute legal advice. You are responsible for ensuring the accuracy of your request and for complying with all applicable laws. We are not liable for any outcome of your FOIA request.</p> },
    'DMCA': { title: 'DMCA Policy', content: <p>We respect intellectual property rights. If you believe any content on this site infringes upon your copyright, please contact us at <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a> with a valid DMCA complaint.</p> },
};


// --- Main Layout Component ---

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const draw = useCallback((ctx: CanvasRenderingContext2D, particles: any[]) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    particles.forEach(p => {
      ctx.beginPath();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > ctx.canvas.width) p.vx = -p.vx;
      if (p.y < 0 || p.y > ctx.canvas.height) p.vy = -p.vy;
    });

    requestAnimationFrame(() => draw(ctx, particles));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const setup = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const colors = ['#FFFFFF', '#add8e6', '#e6e6fa', '#f0e68c'];
        const particles = Array.from({ length: 400 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: Math.random() * 0.5 + 0.2,
        }));
        
        animationFrameId = requestAnimationFrame(() => draw(ctx, particles));
    }

    const handleResize = () => {
        cancelAnimationFrame(animationFrameId);
        setup();
    };
    
    setup();
    window.addEventListener('resize', handleResize);
    
    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
    };
  }, [draw]);


  const handleOpenModal = (modalName: string) => {
    setActiveModal(modalName);
  };
  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const navLinks = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

  return (
    <div className="relative min-h-screen">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-[-1]"></canvas>
      <div className="relative z-10 bg-black/10 backdrop-blur-sm min-h-screen flex flex-col">
        <header className="py-4 px-4 sm:px-6 lg:px-8 border-b border-white/10 sticky top-0 bg-black/30 backdrop-blur-lg z-20">
          <nav className="container mx-auto flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
            {navLinks.map(link => (
                <button 
                    key={link} 
                    onClick={() => handleOpenModal(link)}
                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                    {link}
                </button>
            ))}
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        <footer className="w-full py-6 text-center text-gray-400 text-sm border-t border-white/10 bg-black/30">
          <p>
            Powered by{' '}
            <a 
              href="https://github.com/hsinidev" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-bold hover:underline" 
              style={{ color: '#FFD700' }}
            >
              HSINI MOHAMED
            </a>
          </p>
          <p className="mt-1">
            <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">doodax.com</a> |{' '}
            <a href="mailto:hsini.web@gmail.com" className="hover:text-white hover:underline">hsini.web@gmail.com</a>
          </p>
        </footer>
      </div>

      {activeModal && modalContent[activeModal] && (
        <Modal title={modalContent[activeModal].title} onClose={handleCloseModal}>
            {modalContent[activeModal].content}
        </Modal>
      )}
    </div>
  );
};

export default Layout;
