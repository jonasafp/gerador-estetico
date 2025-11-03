import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import LandingTemplate from "../templates/LandingTemplate";
import DashboardTemplate from "../templates/DashboardTemplate";
import EcommerceTemplate from "../templates/EcommerceTemplate";
import { motion, AnimatePresence } from "framer-motion";

export default function PreviewRenderer() {
  const { theme, template } = useContext(ThemeContext);

  // apply CSS vars to :root so templates can use them via var(--...)
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.colors || {}).forEach(([k, v]) => {
      root.style.setProperty(`--color-${k}`, v);
    });
    if (theme.typography?.fontFamily) {
      root.style.setProperty("--font-family", theme.typography.fontFamily);
      document.body.style.fontFamily = theme.typography.fontFamily;
    }
    if (theme.borderRadius) root.style.setProperty("--radius", theme.borderRadius);
  }, [theme]);

  const containerStyle = {
    background: theme.mode === "dark" ? theme.colors.background : theme.colors.background,
    color: theme.colors.text
  };

  return (
    <div className="w-full h-full">
      <div className="mb-4 text-sm text-gray-500">Preview — tema: <span className="font-medium">{theme.name}</span></div>

      <motion.div
        key={theme.id + "_" + template}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35 }}
        className="rounded-lg shadow-lg p-6"
        style={containerStyle}
      >
        <AnimatePresence mode="wait">
          {template === "landing" && <LandingTemplate theme={theme} />}
          {template === "dashboard" && <DashboardTemplate theme={theme} />}
          {template === "ecommerce" && <EcommerceTemplate theme={theme} />}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
