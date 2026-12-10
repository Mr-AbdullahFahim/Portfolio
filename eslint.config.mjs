import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    rules: {
      // Mount-time detection (pointer type, reduced motion, sessionStorage) is intentional here.
      "react-hooks/set-state-in-effect": "off",
    },
  },
];

export default eslintConfig;
