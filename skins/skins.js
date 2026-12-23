// Skins shown on the page. One entry per skin, files live in skins/<folder>/.
// colors: [left, right], used to light up buttons, sticks and triggers.
// marking: optional, what the page offers to hide (the "name" and "number" layers).
// layers: only "base" is required. Without "pressed" and sticks, the grey parts/ are tinted with colors.
window.SKINS = [
  {
    id: 'kdl-noir', name: 'KDL noir', author: 'kevindjf', colors: ['#FF1E8C', '#FFD100'], marking: '« KDL » et le numéro 45',
    layers: {
      base: 'kdl/base-home.webp', logo: 'kdl/logo-home.webp', number: 'kdl/number-45-home.webp', name: 'kdl/name.webp',
      pressed: 'kdl/pressed.webp', 'stick-l': 'kdl/stick-l.webp', 'stick-r': 'kdl/stick-r.webp',
      'l2-print': 'kdl/l2-kdl.webp', 'r2-print': 'kdl/r2-kdl.webp',
    },
  },
  {
    id: 'kdl-blanc', name: 'KDL blanc', author: 'kevindjf', colors: ['#FF1E8C', '#FFD100'], marking: '« KDL » et le numéro 45',
    layers: {
      base: 'kdl/base-away.webp', logo: 'kdl/logo-away.webp', number: 'kdl/number-45-away.webp', name: 'kdl/name.webp',
      pressed: 'kdl/pressed.webp', 'stick-l': 'kdl/stick-l.webp', 'stick-r': 'kdl/stick-r.webp',
      'l2-print': 'kdl/l2-kdl.webp', 'r2-print': 'kdl/r2-kdl.webp',
    },
  },
  {
    id: 'kc-eternal', name: 'KC Eternal', author: 'kevindjf', colors: ['#54B0FF', '#C496FF'], marking: 'le logo KC au centre',
    layers: {
      base: 'kc/base-kcorp.webp', logo: 'kc/logo-kcorp.svg', name: 'kc/logo-kcorp.svg',
      pressed: 'kc/pressed-kcorp.webp', 'stick-l': 'kc/stick-l-kcorp.webp', 'stick-r': 'kc/stick-r-kcorp.webp',
      'l2-print': 'kc/l2-kcorp.webp', 'r2-print': 'kc/r2-kcorp.webp',
    },
  },
  {
    id: 'kc-rouge', name: 'KC Rouge', author: 'kevindjf', colors: ['#E83E42', '#F6EEEA'], marking: 'le logo KC au centre',
    layers: {
      base: 'kc/base-kcorp-red.webp', logo: 'kc/logo-kcorp.svg', name: 'kc/logo-kcorp.svg',
      pressed: 'kc/pressed-kcorp-red.webp', 'stick-l': 'kc/stick-l-kcorp-red.webp', 'stick-r': 'kc/stick-r-kcorp-red.webp',
      'l2-print': 'kc/trigger-kcorp-red.webp', 'r2-print': 'kc/trigger-kcorp-red.webp',
    },
  },
  { id: 'noir', name: 'Noir', author: 'kevindjf', colors: ['#FFFFFF', '#FFFFFF'], layers: { base: 'noir/base.webp' } },
  { id: 'blanc', name: 'Blanc', author: 'kevindjf', colors: ['#3D8BFF', '#3D8BFF'], layers: { base: 'blanc/base.webp' } },
];
