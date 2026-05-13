import { useEffect, useRef } from "react";

const sceneMap = {
  devote: "dedication",
  desire: "heart",
  device: "machine",
  devise: "plan",
  preserve: "shield",
  reserve: "box",
  deserve: "medal",
  persevere: "climb",
  boring: "sleep",
  bored: "sleep",
  asset: "gem",
  organize: "calendar",
  responsibility: "briefcase",
  regarding: "link",
  referee: "whistle",
  referable: "link",
  reference: "letter",
  refer: "arrow",
  demand: "megaphone",
  rival: "race",
  charge: "invoice",
  rate: "chart",
  percentage: "pie",
  toll: "counter",
  reception: "desk",
  displaced: "moved",
  replaced: "swap",
  misplaced: "search",
  document: "document",
  economic: "coins",
  disagreeable: "storm",
  measure: "ruler",
  agenda: "agenda",
  "political reform": "podium",
  seldom: "moon",
  ballet: "ballet",
  incumbent: "seat",
  election: "ballot",
  perceived: "eye",
  deceptive: "mask",
  perceptive: "magnifier",
  perspicuous: "clarity",
  committee: "meeting",
  witness: "witness",
  summon: "bell",
  precautionary: "warning",
  presumptuous: "crown",
  preservative: "jar",
  additive: "drop",
  wrinkle: "wrinkle",
  declining: "downchart",
  vitality: "spark",
  brittle: "crack",
  diabetes: "blood",
  keen: "focus",
  elderly: "cane",
  disabled: "access",
  discouraged: "lowbattery",
  status: "stairs",
  opportunity: "door",
  employment: "job",
  hemisphere: "globe",
  underpopulated: "houses",
  rely: "hands",
  financial: "wallet",
  occupation: "tools",
  crumble: "blocks",
  advancement: "rocket",
  apparatus: "machine",
  surgeon: "surgeon",
  incision: "incision",
  slit: "slit",
  endoscope: "scope",
  mimic: "mirror",
  sensitivity: "signal",
  console: "console",
  instrument: "instrument",
};

const palettes = [
  ["#ffd166", "#073b4c", "#111111"],
  ["#9ad7d0", "#17446b", "#111111"],
  ["#f3a683", "#0f5132", "#111111"],
  ["#c6b5ff", "#332f70", "#111111"],
  ["#8ecae6", "#023047", "#111111"],
  ["#f7b2bd", "#3d405b", "#111111"],
];

function paletteFor(word) {
  const code = [...word.en].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palettes[code % palettes.length];
}

export default function WordIllustration({ word, compact = false }) {
  const canvasRef = useRef(null);
  const [accent, deep, ink] = paletteFor(word);
  const scene = sceneMap[word.en.toLowerCase()] ?? "idea";

  useEffect(() => {
    if (compact) return;

    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: true });
    if (!canvas || !gl) return;

    const vertexSource = `
      attribute vec2 position;
      varying vec2 uv;
      void main() {
        uv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;
    const fragmentSource = `
      precision mediump float;
      varying vec2 uv;
      uniform vec3 accent;
      uniform vec3 deep;
      void main() {
        float grain = sin(uv.x * 38.0) * sin(uv.y * 24.0) * 0.018;
        float glowA = 1.0 - smoothstep(0.0, 0.85, distance(uv, vec2(0.24, 0.28)));
        float glowB = 1.0 - smoothstep(0.0, 0.95, distance(uv, vec2(0.86, 0.78)));
        vec3 color = vec3(0.985);
        color = mix(color, accent, glowA * 0.26 + grain);
        color = mix(color, deep, glowB * 0.12);
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const makeShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, makeShader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, makeShader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    gl.uniform3fv(gl.getUniformLocation(program, "accent"), toRgb(accent));
    gl.uniform3fv(gl.getUniformLocation(program, "deep"), toRgb(deep));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }, [accent, compact, deep, word.en]);

  return (
    <span
      className={`word-art ${compact ? "word-art--compact" : ""}`}
      style={{ "--art-accent": accent, "--art-deep": deep, "--art-ink": ink }}
    >
      {!compact && <canvas ref={canvasRef} width="900" height="360" aria-hidden="true" />}
      <svg className="word-art-svg" viewBox="0 0 900 360" role="img" aria-label={`ภาพประกอบคำว่า ${word.en}`}>
        <BackgroundMarks />
        <Scene name={scene} />
      </svg>
    </span>
  );
}

function BackgroundMarks() {
  return (
    <g className="art-bg-marks">
      <circle cx="142" cy="86" r="13" />
      <circle cx="744" cy="78" r="20" />
      <rect x="84" y="246" width="72" height="12" rx="6" />
      <rect x="708" y="270" width="108" height="12" rx="6" />
    </g>
  );
}

function Scene({ name }) {
  switch (name) {
    case "dedication":
      return <Dedication />;
    case "heart":
      return <Heart />;
    case "machine":
      return <Machine />;
    case "plan":
      return <Plan />;
    case "shield":
      return <Shield />;
    case "box":
      return <Box />;
    case "medal":
      return <Medal />;
    case "climb":
      return <Climb />;
    case "sleep":
      return <Sleep />;
    case "gem":
      return <Gem />;
    case "calendar":
      return <Calendar />;
    case "briefcase":
      return <Briefcase />;
    case "link":
      return <LinkIcon />;
    case "whistle":
      return <Whistle />;
    case "letter":
      return <Letter />;
    case "arrow":
      return <ArrowScene />;
    case "megaphone":
      return <Megaphone />;
    case "race":
      return <Race />;
    case "invoice":
      return <Invoice />;
    case "chart":
      return <Chart />;
    case "pie":
      return <Pie />;
    case "counter":
      return <Counter />;
    case "desk":
      return <Desk />;
    case "moved":
      return <Moved />;
    case "swap":
      return <Swap />;
    case "search":
      return <SearchScene />;
    case "document":
      return <DocumentScene />;
    case "coins":
      return <Coins />;
    case "storm":
      return <Storm />;
    case "ruler":
      return <Ruler />;
    case "agenda":
      return <Agenda />;
    case "podium":
      return <Podium />;
    case "moon":
      return <Moon />;
    case "ballet":
      return <Ballet />;
    case "seat":
      return <Seat />;
    case "ballot":
      return <Ballot />;
    case "eye":
      return <Eye />;
    case "mask":
      return <Mask />;
    case "magnifier":
      return <Magnifier />;
    case "clarity":
      return <Clarity />;
    case "meeting":
      return <Meeting />;
    case "witness":
      return <Witness />;
    case "bell":
      return <Bell />;
    case "warning":
      return <Warning />;
    case "crown":
      return <Crown />;
    case "jar":
      return <Jar />;
    case "drop":
      return <Drop />;
    case "wrinkle":
      return <Wrinkle />;
    case "downchart":
      return <DownChart />;
    case "spark":
      return <Spark />;
    case "crack":
      return <Crack />;
    case "blood":
      return <Blood />;
    case "focus":
      return <Focus />;
    case "cane":
      return <Cane />;
    case "access":
      return <Access />;
    case "lowbattery":
      return <LowBattery />;
    case "stairs":
      return <Stairs />;
    case "door":
      return <Door />;
    case "job":
      return <Job />;
    case "globe":
      return <Globe />;
    case "houses":
      return <Houses />;
    case "hands":
      return <Hands />;
    case "wallet":
      return <Wallet />;
    case "tools":
      return <Tools />;
    case "blocks":
      return <Blocks />;
    case "rocket":
      return <Rocket />;
    case "surgeon":
      return <Surgeon />;
    case "incision":
      return <Incision />;
    case "slit":
      return <Slit />;
    case "scope":
      return <Scope />;
    case "mirror":
      return <Mirror />;
    case "signal":
      return <Signal />;
    case "console":
      return <Console />;
    case "instrument":
      return <Instrument />;
    default:
      return <Idea />;
  }
}

const IconFrame = ({ children }) => (
  <g className="scene scene-float">
    <ellipse className="scene-shadow" cx="450" cy="306" rx="170" ry="18" />
    {children}
  </g>
);

function Idea() {
  return (
    <IconFrame>
      <circle className="fill-accent" cx="450" cy="146" r="72" />
      <path className="line-heavy" d="M410 226h80M422 254h56M426 146c0-18 12-34 30-39 24-7 48 11 48 36 0 15-8 25-20 35-9 8-15 18-15 32h-38c0-18-7-29-17-39-8-8-12-16-12-25z" />
    </IconFrame>
  );
}

function Dedication() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 66l28 70 74 6-56 48 17 73-63-39-63 39 17-73-56-48 74-6z" />
      <path className="line-heavy" d="M348 278c48-28 154-28 204 0M450 66v158" />
    </IconFrame>
  );
}

function Heart() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 258S326 190 354 108c17-51 78-48 96-10 18-38 79-41 96 10 28 82-96 150-96 150z" />
      <path className="line-heavy" d="M390 151h44l16-34 28 68 18-34h46" />
    </IconFrame>
  );
}

function Machine() {
  return (
    <IconFrame>
      <rect className="fill-light" x="326" y="96" width="248" height="150" rx="22" />
      <circle className="fill-accent stroke-ink" cx="394" cy="171" r="34" />
      <circle className="fill-deep" cx="506" cy="171" r="34" />
      <path className="line-heavy" d="M326 267h248M394 137v68M360 171h68M506 137v68M472 171h68" />
    </IconFrame>
  );
}

function Plan() {
  return (
    <IconFrame>
      <rect className="fill-light" x="318" y="74" width="264" height="196" rx="18" />
      <path className="line-heavy" d="M370 125h160M370 178h92M506 178h24M370 230h160M392 112l-28 26-14-14M392 217l-28 26-14-14" />
      <circle className="fill-accent" cx="506" cy="178" r="26" />
    </IconFrame>
  );
}

function Shield() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 62l112 40v78c0 70-48 116-112 138-64-22-112-68-112-138v-78z" />
      <path className="line-heavy" d="M392 176l38 38 82-92" />
    </IconFrame>
  );
}

function Box() {
  return (
    <IconFrame>
      <path className="fill-light" d="M334 134l116-58 116 58-116 58z" />
      <path className="fill-accent" d="M334 134v120l116 58V192z" />
      <path className="fill-deep" d="M566 134v120l-116 58V192z" />
      <path className="line-heavy" d="M334 134l116 58 116-58M450 192v120" />
    </IconFrame>
  );
}

function Medal() {
  return (
    <IconFrame>
      <path className="fill-deep" d="M396 60h108l-28 92h-52z" />
      <circle className="fill-accent stroke-ink" cx="450" cy="194" r="72" />
      <path className="line-heavy" d="M450 154l14 28 31 5-22 22 5 31-28-15-28 15 5-31-22-22 31-5z" />
    </IconFrame>
  );
}

function Climb() {
  return (
    <IconFrame>
      <path className="fill-deep" d="M316 286l136-220 136 220z" />
      <path className="fill-accent" d="M452 66l44 72h-88z" />
      <path className="line-light" d="M380 274c28-42 55-63 84-86s42-52 46-88" />
      <circle className="fill-accent stroke-ink" cx="438" cy="190" r="18" />
    </IconFrame>
  );
}

function Sleep() {
  return (
    <IconFrame>
      <rect className="fill-light" x="324" y="154" width="250" height="86" rx="18" />
      <path className="fill-deep" d="M344 120h150c44 0 80 36 80 80v8H344z" />
      <path className="line-heavy" d="M360 128h58M530 84h58M550 84l-54 72h70" />
    </IconFrame>
  );
}

function Gem() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M360 92h180l54 70-144 130-144-130z" />
      <path className="line-heavy" d="M360 92l90 200 90-200M306 162h288M405 92l-36 70M495 92l36 70" />
    </IconFrame>
  );
}

function Calendar() {
  return (
    <IconFrame>
      <rect className="fill-light" x="328" y="82" width="244" height="206" rx="18" />
      <path className="fill-accent" d="M328 118h244v48H328z" />
      <path className="line-heavy" d="M386 62v56M514 62v56M382 202h44M478 202h44M382 246h44M478 246h44" />
    </IconFrame>
  );
}

function Briefcase() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="316" y="126" width="268" height="150" rx="22" />
      <path className="fill-accent" d="M398 94h104v52H398z" />
      <path className="line-light" d="M316 178h268M424 94V72h52v22" />
    </IconFrame>
  );
}

function LinkIcon() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M414 124l-54 54c-26 26-26 68 0 94s68 26 94 0l42-42M486 124l42-42c26-26 68-26 94 0s26 68 0 94l-54 54M404 226l92-92" />
    </IconFrame>
  );
}

function Whistle() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M336 132h210c30 0 54 24 54 54s-24 54-54 54H404c-38 0-68-30-68-68z" />
      <circle className="fill-light stroke-ink" cx="416" cy="186" r="34" />
      <path className="line-heavy" d="M544 132l44-44M576 98l36 36" />
    </IconFrame>
  );
}

function Letter() {
  return (
    <IconFrame>
      <rect className="fill-light" x="310" y="96" width="280" height="180" rx="18" />
      <path className="fill-accent" d="M310 112l140 94 140-94v44l-140 94-140-94z" />
      <path className="line-heavy" d="M310 112l140 94 140-94" />
    </IconFrame>
  );
}

function ArrowScene() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="350" cy="180" r="54" />
      <circle className="fill-accent stroke-ink" cx="550" cy="180" r="54" />
      <path className="line-heavy" d="M404 180h106M510 136l54 44-54 44" />
    </IconFrame>
  );
}

function Megaphone() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M326 166l178-76v180l-178-76z" />
      <rect className="fill-deep" x="316" y="156" width="62" height="48" rx="10" />
      <path className="line-heavy" d="M538 138c34 20 34 64 0 84M574 112c58 42 58 116 0 158" />
    </IconFrame>
  );
}

function Race() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M284 254h332M358 126h164M358 174h164M358 222h164" />
      <circle className="fill-accent stroke-ink" cx="342" cy="126" r="24" />
      <circle className="fill-deep stroke-ink" cx="558" cy="174" r="24" />
    </IconFrame>
  );
}

function Invoice() {
  return (
    <IconFrame>
      <path className="fill-light" d="M350 72h200v224l-32-20-34 20-34-20-34 20-34-20-32 20z" />
      <path className="line-heavy" d="M394 132h112M394 176h112M394 220h70" />
      <text className="scene-text" x="450" y="112">$</text>
    </IconFrame>
  );
}

function Chart() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M330 280V84M330 280h250" />
      <path className="fill-accent" d="M370 230h42v50h-42zM430 188h42v92h-42zM490 132h42v148h-42z" />
      <path className="line-heavy" d="M366 136c52 24 96-30 156-54" />
    </IconFrame>
  );
}

function Pie() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="450" cy="178" r="104" />
      <path className="fill-accent" d="M450 178V74a104 104 0 0 1 90 156z" />
      <path className="line-heavy" d="M450 178l90 52M450 178V74" />
    </IconFrame>
  );
}

function Counter() {
  return (
    <IconFrame>
      <rect className="fill-light" x="318" y="104" width="264" height="140" rx="22" />
      <text className="scene-text" x="450" y="196">123</text>
      <path className="line-heavy" d="M366 244v44M534 244v44" />
    </IconFrame>
  );
}

function Desk() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="324" y="170" width="252" height="88" rx="12" />
      <circle className="fill-accent stroke-ink" cx="450" cy="118" r="42" />
      <path className="line-light" d="M366 258v42M534 258v42M392 206h116" />
    </IconFrame>
  );
}

function Moved() {
  return (
    <IconFrame>
      <rect className="fill-light" x="306" y="132" width="108" height="92" rx="12" />
      <rect className="fill-accent" x="506" y="132" width="108" height="92" rx="12" />
      <path className="line-heavy" d="M414 178h74M488 140l50 38-50 38" />
    </IconFrame>
  );
}

function Swap() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M334 138h198M532 102l50 36-50 36M566 222H368M368 186l-50 36 50 36" />
      <circle className="fill-accent" cx="360" cy="138" r="24" />
      <circle className="fill-deep" cx="540" cy="222" r="24" />
    </IconFrame>
  );
}

function SearchScene() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="420" cy="154" r="78" />
      <path className="line-heavy" d="M478 212l84 84" />
      <path className="fill-accent" d="M390 132h72v44h-72z" />
    </IconFrame>
  );
}

function DocumentScene() {
  return (
    <IconFrame>
      <path className="fill-light" d="M362 66h142l54 54v174H362z" />
      <path className="fill-accent" d="M504 66v54h54z" />
      <path className="line-heavy" d="M398 154h112M398 198h112M398 242h76" />
    </IconFrame>
  );
}

function Coins() {
  return (
    <IconFrame>
      <ellipse className="fill-accent stroke-ink" cx="394" cy="140" rx="62" ry="26" />
      <path className="fill-accent stroke-ink" d="M332 140v82c0 14 28 26 62 26s62-12 62-26v-82" />
      <ellipse className="fill-light stroke-ink" cx="510" cy="184" rx="62" ry="26" />
      <path className="line-heavy" d="M448 184v82c0 14 28 26 62 26s62-12 62-26v-82" />
    </IconFrame>
  );
}

function Storm() {
  return (
    <IconFrame>
      <path className="fill-deep" d="M350 154c8-50 74-70 112-34 42-22 96 8 96 58 0 36-28 64-64 64H370c-36 0-64-28-64-64 0-12 4-24 12-34z" />
      <path className="fill-accent" d="M450 198l-44 88 58-22-24 70 70-104-58 18z" />
    </IconFrame>
  );
}

function Ruler() {
  return (
    <IconFrame>
      <rect className="fill-accent" x="300" y="142" width="300" height="78" rx="12" transform="rotate(-8 450 181)" />
      <path className="line-heavy" d="M350 142v44M402 134v30M454 126v44M506 118v30M558 110v44" />
    </IconFrame>
  );
}

function Agenda() {
  return (
    <IconFrame>
      <rect className="fill-light" x="330" y="82" width="240" height="214" rx="18" />
      <path className="line-heavy" d="M386 136h136M386 188h136M386 240h136" />
      <circle className="fill-accent" cx="358" cy="136" r="12" />
      <circle className="fill-accent" cx="358" cy="188" r="12" />
      <circle className="fill-accent" cx="358" cy="240" r="12" />
    </IconFrame>
  );
}

function Podium() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="370" y="166" width="160" height="108" rx="12" />
      <circle className="fill-accent stroke-ink" cx="450" cy="104" r="38" />
      <path className="line-heavy" d="M330 150l58 42M570 150l-58 42M410 216h80" />
    </IconFrame>
  );
}

function Moon() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M504 68c-66 24-98 96-74 162 18 48 64 78 114 78-16 8-34 12-54 12-78 0-142-64-142-142S412 36 490 36c20 0 38 4 54 12z" />
      <path className="line-heavy" d="M574 104h38M560 148h24" />
    </IconFrame>
  );
}

function Ballet() {
  return (
    <IconFrame>
      <circle className="fill-accent stroke-ink" cx="450" cy="86" r="28" />
      <path className="line-heavy" d="M450 114v76M380 150h140M450 190l-70 78M450 190l82 70" />
      <path className="fill-deep" d="M402 170h96l-48 50z" />
    </IconFrame>
  );
}

function Seat() {
  return (
    <IconFrame>
      <rect className="fill-accent" x="352" y="124" width="196" height="96" rx="22" />
      <path className="line-heavy" d="M374 220v66M526 220v66M342 174h216" />
      <circle className="fill-deep" cx="450" cy="94" r="26" />
    </IconFrame>
  );
}

function Ballot() {
  return (
    <IconFrame>
      <rect className="fill-light" x="342" y="82" width="216" height="214" rx="18" />
      <path className="line-heavy" d="M390 142l26 26 56-62M390 218h120" />
      <circle className="fill-accent" cx="390" cy="218" r="18" />
    </IconFrame>
  );
}

function Eye() {
  return (
    <IconFrame>
      <path className="fill-light" d="M300 180s60-92 150-92 150 92 150 92-60 92-150 92-150-92-150-92z" />
      <circle className="fill-accent stroke-ink" cx="450" cy="180" r="58" />
      <circle className="fill-deep" cx="450" cy="180" r="22" />
    </IconFrame>
  );
}

function Mask() {
  return (
    <IconFrame>
      <path className="fill-light" d="M334 94h232v88c0 70-52 126-116 126S334 252 334 182z" />
      <path className="fill-accent" d="M334 94h232v76c-66 22-144 22-232 0z" />
      <path className="line-heavy" d="M386 166c24-18 52-18 76 0M438 224c22 18 46 18 68 0M486 166c24-18 52-18 76 0" />
    </IconFrame>
  );
}

function Magnifier() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="420" cy="150" r="78" />
      <path className="line-heavy" d="M474 204l88 88M390 154l22 22 50-58" />
    </IconFrame>
  );
}

function Clarity() {
  return (
    <IconFrame>
      <rect className="fill-light" x="310" y="104" width="280" height="148" rx="18" />
      <path className="line-heavy" d="M362 150h176M362 196h120" />
      <circle className="fill-accent" cx="558" cy="196" r="18" />
    </IconFrame>
  );
}

function Meeting() {
  return (
    <IconFrame>
      <ellipse className="fill-light stroke-ink" cx="450" cy="196" rx="126" ry="54" />
      <circle className="fill-accent stroke-ink" cx="450" cy="90" r="28" />
      <circle className="fill-deep stroke-ink" cx="354" cy="148" r="28" />
      <circle className="fill-deep stroke-ink" cx="546" cy="148" r="28" />
    </IconFrame>
  );
}

function Witness() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 70c50 0 90 40 90 90s-40 90-90 90-90-40-90-90 40-90 90-90z" />
      <path className="line-heavy" d="M338 286c24-50 70-76 112-76s88 26 112 76M416 150h68M410 176c26 20 54 20 80 0" />
    </IconFrame>
  );
}

function Bell() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 70c-46 0-78 34-78 82v58l-42 48h240l-42-48v-58c0-48-32-82-78-82z" />
      <path className="line-heavy" d="M416 258c8 24 60 24 68 0M398 82c-30 14-50 40-56 74M502 82c30 14 50 40 56 74" />
    </IconFrame>
  );
}

function Warning() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 56l150 248H300z" />
      <path className="line-heavy" d="M450 132v80M450 248v8" />
    </IconFrame>
  );
}

function Crown() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M326 242l34-146 70 82 52-108 58 108 70-82-36 146z" />
      <path className="line-heavy" d="M326 242h248v44H326z" />
    </IconFrame>
  );
}

function Jar() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="388" y="62" width="124" height="44" rx="12" />
      <path className="fill-light" d="M366 106h168v176c0 22-18 40-40 40h-88c-22 0-40-18-40-40z" />
      <path className="fill-accent" d="M386 174h128v76H386z" />
    </IconFrame>
  );
}

function Drop() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 54s90 108 90 174c0 50-40 90-90 90s-90-40-90-90c0-66 90-174 90-174z" />
      <path className="line-light" d="M420 236c8 18 24 28 48 30" />
    </IconFrame>
  );
}

function Wrinkle() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="450" cy="178" r="102" />
      <path className="line-heavy" d="M386 142c26 18 50 18 76 0M438 196c30 14 58 14 86 0M390 232c36 18 76 18 120 0" />
    </IconFrame>
  );
}

function DownChart() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M322 92v198h244M372 124l68 54 56-26 74 88M570 240h-58M570 240v-58" />
    </IconFrame>
  );
}

function Spark() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 50l34 94 96 34-96 34-34 98-34-98-96-34 96-34z" />
      <path className="line-heavy" d="M330 86l34 34M570 86l-34 34M330 270l34-34M570 270l-34-34" />
    </IconFrame>
  );
}

function Crack() {
  return (
    <IconFrame>
      <rect className="fill-light" x="338" y="82" width="224" height="210" rx="18" />
      <path className="line-heavy" d="M450 82l-30 54 42 36-48 52 28 68M390 136h-52M488 172h74M380 224h-42M470 250h92" />
    </IconFrame>
  );
}

function Blood() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 56s88 106 88 172c0 48-40 88-88 88s-88-40-88-88c0-66 88-172 88-172z" />
      <path className="line-heavy" d="M402 216h96M450 168v96" />
    </IconFrame>
  );
}

function Focus() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="450" cy="178" r="92" />
      <circle className="fill-accent stroke-ink" cx="450" cy="178" r="42" />
      <path className="line-heavy" d="M450 58v60M450 238v60M330 178h60M510 178h60" />
    </IconFrame>
  );
}

function Cane() {
  return (
    <IconFrame>
      <circle className="fill-accent stroke-ink" cx="420" cy="92" r="34" />
      <path className="line-heavy" d="M420 126v82M420 208l-46 78M420 208l52 72M500 134c46 0 46 68 0 68h-28v98" />
    </IconFrame>
  );
}

function Access() {
  return (
    <IconFrame>
      <circle className="fill-accent stroke-ink" cx="450" cy="82" r="30" />
      <path className="line-heavy" d="M450 112v82h80M450 154h-74M530 194l40 78M410 212a70 70 0 1 0 88 40" />
    </IconFrame>
  );
}

function LowBattery() {
  return (
    <IconFrame>
      <rect className="fill-light" x="318" y="132" width="228" height="98" rx="18" />
      <rect className="fill-deep" x="546" y="162" width="34" height="38" rx="8" />
      <rect className="fill-accent" x="344" y="158" width="54" height="46" rx="8" />
      <path className="line-heavy" d="M390 278c48-34 92-34 140 0" />
    </IconFrame>
  );
}

function Stairs() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M316 260h84v-48h84v-48h84V92h56v220H316z" />
      <path className="line-heavy" d="M316 260h84v-48h84v-48h84V92" />
    </IconFrame>
  );
}

function Door() {
  return (
    <IconFrame>
      <path className="fill-deep" d="M352 72h196v228H352z" />
      <path className="fill-accent" d="M390 106h118v194H390z" />
      <circle className="fill-light" cx="486" cy="200" r="8" />
      <path className="line-heavy" d="M548 300h52" />
    </IconFrame>
  );
}

function Job() {
  return (
    <IconFrame>
      <rect className="fill-light" x="320" y="122" width="260" height="156" rx="18" />
      <path className="fill-accent" d="M392 86h116v54H392z" />
      <path className="line-heavy" d="M424 86V66h52v20M320 174h260M450 174v34" />
    </IconFrame>
  );
}

function Globe() {
  return (
    <IconFrame>
      <circle className="fill-light stroke-ink" cx="450" cy="180" r="112" />
      <path className="line-heavy" d="M338 180h224M450 68c44 52 44 172 0 224M450 68c-44 52-44 172 0 224M368 112c48 30 116 30 164 0M368 248c48-30 116-30 164 0" />
    </IconFrame>
  );
}

function Houses() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M310 176l70-58 70 58v96H310z" />
      <path className="fill-light" d="M500 194l48-40 48 40v78h-96z" />
      <path className="line-heavy" d="M412 272v-62h-64v62M532 272v-44h36v44" />
    </IconFrame>
  );
}

function Hands() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M310 184c48-36 86-28 126 18l20 24-54 54-92-72z" />
      <path className="fill-deep" d="M590 184c-48-36-86-28-126 18l-20 24 54 54 92-72z" />
      <path className="line-heavy" d="M402 280l48-48 48 48" />
    </IconFrame>
  );
}

function Wallet() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="318" y="122" width="264" height="150" rx="24" />
      <path className="fill-accent" d="M430 158h152v78H430z" />
      <circle className="fill-light" cx="520" cy="196" r="12" />
    </IconFrame>
  );
}

function Tools() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M350 96l176 176M550 86l-42 42 32 32 42-42M334 266l70-70" />
      <circle className="fill-accent stroke-ink" cx="390" cy="150" r="36" />
    </IconFrame>
  );
}

function Blocks() {
  return (
    <IconFrame>
      <rect className="fill-accent" x="328" y="210" width="82" height="62" rx="8" transform="rotate(-12 369 241)" />
      <rect className="fill-deep" x="430" y="196" width="82" height="62" rx="8" transform="rotate(10 471 227)" />
      <rect className="fill-light" x="486" y="122" width="82" height="62" rx="8" transform="rotate(24 527 153)" />
      <path className="line-heavy" d="M386 98l28 48M470 80l-10 54M558 90l-38 46" />
    </IconFrame>
  );
}

function Rocket() {
  return (
    <IconFrame>
      <path className="fill-accent" d="M450 52c62 42 84 106 70 192l-70 50-70-50c-14-86 8-150 70-192z" />
      <circle className="fill-light stroke-ink" cx="450" cy="144" r="34" />
      <path className="fill-deep" d="M418 260l-40 58 72-24 72 24-40-58z" />
    </IconFrame>
  );
}

function Surgeon() {
  return (
    <IconFrame>
      <circle className="fill-accent stroke-ink" cx="450" cy="96" r="36" />
      <path className="fill-light" d="M354 152h192v130H354z" />
      <path className="line-heavy" d="M398 186l52 48 52-48M386 96h128M330 246h82M488 246h82" />
    </IconFrame>
  );
}

function Incision() {
  return (
    <IconFrame>
      <rect className="fill-light" x="314" y="112" width="272" height="152" rx="76" />
      <path className="line-heavy" d="M378 188c42-28 102-28 144 0" />
      <path className="fill-accent" d="M386 188c38 18 90 18 128 0-36 46-92 46-128 0z" />
    </IconFrame>
  );
}

function Slit() {
  return (
    <IconFrame>
      <rect className="fill-light" x="320" y="112" width="260" height="150" rx="28" />
      <path className="line-heavy" d="M366 188h168" />
      <path className="fill-deep" d="M366 176h168v24H366z" />
    </IconFrame>
  );
}

function Scope() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="330" y="154" width="206" height="56" rx="28" />
      <circle className="fill-accent stroke-ink" cx="568" cy="182" r="46" />
      <circle className="fill-light" cx="568" cy="182" r="18" />
      <path className="line-heavy" d="M330 182h-48M402 154v-42" />
    </IconFrame>
  );
}

function Mirror() {
  return (
    <IconFrame>
      <rect className="fill-light" x="332" y="84" width="236" height="198" rx="24" />
      <path className="line-heavy" d="M450 84v198M382 160c28-20 56-20 84 0M518 160c-28-20-56-20-84 0" />
    </IconFrame>
  );
}

function Signal() {
  return (
    <IconFrame>
      <circle className="fill-accent stroke-ink" cx="450" cy="190" r="34" />
      <path className="line-heavy" d="M390 190c0-34 26-60 60-60s60 26 60 60M342 190c0-60 48-108 108-108s108 48 108 108M294 190c0-86 70-156 156-156s156 70 156 156" />
    </IconFrame>
  );
}

function Console() {
  return (
    <IconFrame>
      <rect className="fill-deep" x="316" y="110" width="268" height="150" rx="22" />
      <rect className="fill-light" x="350" y="138" width="120" height="70" rx="10" />
      <circle className="fill-accent" cx="520" cy="174" r="20" />
      <circle className="fill-accent" cx="560" cy="212" r="14" />
      <path className="line-light" d="M382 236h136" />
    </IconFrame>
  );
}

function Instrument() {
  return (
    <IconFrame>
      <path className="line-heavy" d="M352 82l198 198M550 82L352 280" />
      <circle className="fill-accent stroke-ink" cx="352" cy="82" r="24" />
      <circle className="fill-deep stroke-ink" cx="550" cy="82" r="24" />
      <path className="fill-light" d="M420 150h60v60h-60z" />
    </IconFrame>
  );
}
