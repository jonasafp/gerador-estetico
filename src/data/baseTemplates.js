// estrutura simples das seções que cada template deve ter (pode ser extendida)
const baseTemplates = {
  landing: {
    hero: true,
    features: 3,
    cta: true
  },
  dashboard: {
    sidebar: true,
    widgets: 3,
    charts: 1
  },
  ecommerce: {
    productGrid: true,
    filters: true,
    cartButton: true
  }
};

export default baseTemplates;
