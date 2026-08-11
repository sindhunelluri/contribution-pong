const fs = require("fs");

const svg = `
<svg
  width="900"
  height="400"
  viewBox="0 0 900 400"
  xmlns="http://www.w3.org/2000/svg">

  <!-- Background -->
  <rect
    width="900"
    height="400"
    rx="24"
    fill="#0d1117"/>

  <!-- Title -->
  <text
    x="450"
    y="45"
    text-anchor="middle"
    fill="#FF8C00"
    font-size="26"
    font-family="Arial, sans-serif"
    font-weight="bold">
    🏓 SINDHU'S CONTRIBUTION PONG
  </text>

  <!-- Subtitle -->
  <text
    x="450"
    y="70"
    text-anchor="middle"
    fill="#9ca3af"
    font-size="14"
    font-family="Arial, sans-serif">
    Code • Contribute • Build • Repeat
  </text>

  <!-- Game border -->
  <rect
    x="35"
    y="90"
    width="830"
    height="240"
    rx="12"
    fill="none"
    stroke="#8E2DE2"
    stroke-width="3"/>

  <!-- Center line -->
  <line
    x1="450"
    y1="95"
    x2="450"
    y2="325"
    stroke="#ffffff"
    stroke-opacity="0.18"
    stroke-width="3"
    stroke-dasharray="10 10"/>

  <!-- Left paddle -->
  <rect
    x="55"
    y="165"
    width="14"
    height="90"
    rx="7"
    fill="#FF8C00">

    <animate
      attributeName="y"
      values="120;210;145;230;165;120"
      dur="4s"
      repeatCount="indefinite"/>
  </rect>

  <!-- Right paddle -->
  <rect
    x="831"
    y="145"
    width="14"
    height="90"
    rx="7"
    fill="#8E2DE2">

    <animate
      attributeName="y"
      values="220;120;190;110;145;220"
      dur="4s"
      repeatCount="indefinite"/>
  </rect>

  <!-- Ball -->
  <circle
    cx="450"
    cy="210"
    r="10"
    fill="#ffffff">

    <animate
      attributeName="cx"
      values="450;780;450;100;450"
      dur="3s"
      repeatCount="indefinite"/>

    <animate
      attributeName="cy"
      values="210;120;285;150;210"
      dur="3s"
      repeatCount="indefinite"/>
  </circle>

  <!-- Contribution blocks -->
  <rect x="200" y="350" width="12" height="12" rx="2" fill="#2d333b"/>
  <rect x="220" y="350" width="12" height="12" rx="2" fill="#9e6a03"/>
  <rect x="240" y="350" width="12" height="12" rx="2" fill="#FF8C00"/>
  <rect x="260" y="350" width="12" height="12" rx="2" fill="#8E2DE2"/>
  <rect x="280" y="350" width="12" height="12" rx="2" fill="#c084fc"/>
  <rect x="300" y="350" width="12" height="12" rx="2" fill="#8E2DE2"/>

  <!-- Bottom text -->
  <text
    x="450"
    y="385"
    text-anchor="middle"
    fill="#9ca3af"
    font-size="13"
    font-family="Arial, sans-serif">
    🟧 Contributions keep the rally alive 🚀
  </text>

</svg>
`;

fs.writeFileSync("pong.svg", svg);

console.log("🏓 Contribution Pong generated successfully!");