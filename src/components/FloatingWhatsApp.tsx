import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  const whatsappNumber = "2349164425994";
  const message = "Hello Royalty Elevated, I would like to make an inquiry.";
  
  const handleChat = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleChat}
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] p-4 rounded-full shadow-lg shadow-black/20 text-white"
    >
      <MessageCircle size={32} />
    </motion.button>
  );
}
