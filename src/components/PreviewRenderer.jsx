import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import LandingTemplate from "../templates/LandingTemplate";
import DashboardTemplate from "../templates/DashboardTemplate";
import EcommerceTemplate from "../templates/EcommerceTemplate";
import { motion, AnimatePresence } from "framer-motion";

export default function PreviewRenderer() {
  const { theme, template } = useContext(ThemeContext);

  // Atualiza as variáveis CSS do tema
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.colors || {}).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    if (theme.typography?.fontFamily)
      document.body.style.fontFamily = theme.typography.fontFamily;
  }, [theme]);

  // Configuração das animações
  const variants = {
    initial: { opacity: 0, scale: 0.97, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.98, y: -15, transition: { duration: 0.4, ease: "easeIn" } },
  };

  return (
    <div className="w-full h-full overflow-y-auto rounded-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={template + "_" + theme.id}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-full"
        >
          {template === "landing" && <LandingTemplate theme={theme} />}
          {template === "dashboard" && <DashboardTemplate theme={theme} />}
          {template === "ecommerce" && <EcommerceTemplate theme={theme} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
