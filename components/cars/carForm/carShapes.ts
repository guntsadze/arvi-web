interface CarShape {
  body: string;
  wheels: { front: number; rear: number; y: number; radius: number };
  /** The height under the windows, and how far back the bonnet goes. */
  belt: number;
  bonnetEnd: number;
  /** The middle of the windows, and a point just over the bonnet: names go there. */
  names: { cabin: Point; engine: Point; body?: Point };
}

interface Point {
  x: number;
  y: number;
}

const sedan: CarShape = {
  body: "M40,142 C50,110 80,98 115,95 C125,65 145,50 165,48 L250,48 C275,50 290,65 298,88 C310,98 330,102 355,108 C375,113 392,122 400,142 Z",
  wheels: { front: 110, rear: 330, y: 150, radius: 26 },
  belt: 92,
  bonnetEnd: 115,
  names: { cabin: { x: 205, y: 72 }, engine: { x: 76, y: 92 } },
};

const coupe: CarShape = {
  body: "M44,142 C55,112 85,100 120,97 C135,68 158,56 178,54 L228,53 C252,56 265,72 270,92 C285,108 320,118 396,142 Z",
  wheels: { front: 118, rear: 322, y: 150, radius: 26 },
  belt: 95,
  bonnetEnd: 120,
  names: { cabin: { x: 200, y: 76 }, engine: { x: 76, y: 94 } },
};

const convertible: CarShape = {
  body: "M44,142 C55,114 88,103 122,100 C138,85 155,78 172,76 L198,75 C210,74 218,80 222,86 C232,88 244,92 255,98 C275,110 320,120 396,142 Z",
  wheels: { front: 118, rear: 322, y: 150, radius: 26 },
  belt: 98,
  bonnetEnd: 122,
  names: { cabin: { x: 188, y: 87 }, engine: { x: 76, y: 96 } },
};

const hatchback: CarShape = {
  body: "M42,142 C52,110 82,98 116,95 C126,64 148,50 168,48 L228,49 C248,52 260,66 264,86 C270,108 285,128 300,138 C320,141 340,142 360,142 Z",
  wheels: { front: 112, rear: 300, y: 150, radius: 26 },
  belt: 93,
  bonnetEnd: 116,
  names: { cabin: { x: 190, y: 72 }, engine: { x: 76, y: 91 } },
};

const wagon: CarShape = {
  body: "M40,142 C50,110 80,98 114,95 C124,64 146,50 166,48 L280,48 C300,49 312,58 316,75 C319,95 319,118 319,138 C330,141 365,142 400,142 Z",
  wheels: { front: 110, rear: 340, y: 150, radius: 26 },
  belt: 92,
  bonnetEnd: 114,
  names: { cabin: { x: 215, y: 71 }, engine: { x: 76, y: 91 } },
};

const suv: CarShape = {
  body: "M38,142 C48,105 76,90 112,86 C124,55 148,40 170,38 L275,38 C300,40 315,52 320,72 C325,95 325,118 322,136 C335,140 365,141 402,142 Z",
  wheels: { front: 112, rear: 330, y: 154, radius: 29 },
  belt: 84,
  bonnetEnd: 112,
  names: { cabin: { x: 215, y: 62 }, engine: { x: 76, y: 82 } },
};

const pickup: CarShape = {
  body: "M42,142 C52,112 80,98 112,95 C122,66 142,52 162,50 L205,50 C222,52 232,66 236,85 L236,108 C236,116 244,120 258,120 L380,120 C392,120 400,126 404,142 Z",
  wheels: { front: 112, rear: 340, y: 150, radius: 27 },
  belt: 92,
  bonnetEnd: 112,
  names: {
    cabin: { x: 180, y: 72 },
    engine: { x: 76, y: 91 },
    body: { x: 182, y: 117 },
  },
};

const van: CarShape = {
  body: "M40,142 C46,100 60,70 90,55 C110,42 140,36 170,35 L310,35 C340,36 360,48 368,70 C374,95 376,118 376,138 C385,140 393,141 400,142 Z",
  wheels: { front: 105, rear: 345, y: 150, radius: 27 },
  belt: 90,
  bonnetEnd: 104,
  names: { cabin: { x: 215, y: 64 }, engine: { x: 76, y: 42 } },
};

const sport: CarShape = {
  body: "M34,138 C60,124 100,114 140,106 C165,86 190,68 215,60 C235,54 250,54 262,58 C280,64 295,76 305,91 C330,108 365,118 400,134 L406,138 Z",
  wheels: { front: 95, rear: 350, y: 146, radius: 28 },
  belt: 104,
  bonnetEnd: 140,
  names: { cabin: { x: 232, y: 83 }, engine: { x: 76, y: 110 } },
};

const SHAPES: Record<string, CarShape> = {
  SEDAN: sedan,
  COUPE: coupe,
  CONVERTIBLE: convertible,
  HATCHBACK: hatchback,
  WAGON: wagon,
  SUV: suv,
  CROSSOVER: suv,
  PICKUP: pickup,
  VAN: van,
  MINIVAN: van,
  SPORTS_CAR: sport,
  SUPERCAR: sport,
};

/** Side outline of a body type, drawn in a 440 by 200 box. */
export const carShape = (bodyType: string) => SHAPES[bodyType] ?? sedan;
