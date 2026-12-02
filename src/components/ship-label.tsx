import { PROFILE } from "@/data/portfolio";

// Code 39 patterns: bar/space widths alternating, 1 = wide.
const CODE39: Record<string, string> = {
  "*": "010010100",
  G: "000001101",
  H: "100001100",
  J: "000011100",
  N: "000010011",
  P: "001010010",
  U: "110000001",
};

function Barcode({ value }: { value: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;

  for (const char of `*${value}*`) {
    [...CODE39[char]].forEach((wide, index) => {
      const width = wide === "1" ? 3 : 1;
      if (index % 2 === 0) bars.push({ x, w: width });
      x += width;
    });
    x += 1;
  }

  return (
    <svg className="barcode" viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((bar) => <rect key={bar.x} x={bar.x} y="0" width={bar.w} height="40" />)}
    </svg>
  );
}

export function ShipLabel() {
  return (
    <aside className="ship-label" aria-label="Quick facts">
      <div className="label-tape" aria-hidden="true" />
      <div className="label-head">
        <span>Priority</span>
        <span>1 of 1</span>
      </div>

      <dl className="label-route">
        <div>
          <dt>From</dt>
          <dd>{PROFILE.name}<br />{PROFILE.location}</dd>
        </div>
        <div>
          <dt>Ship to</dt>
          <dd>Your engineering team</dd>
        </div>
      </dl>

      <dl className="label-fields">
        <div>
          <dt>Seeking</dt>
          <dd>{PROFILE.seeking}</dd>
        </div>
        <div>
          <dt>School</dt>
          <dd>{PROFILE.degree}, SFSU</dd>
        </div>
        <div>
          <dt>Graduating</dt>
          <dd>{PROFILE.graduation}</dd>
        </div>
        <div>
          <dt>Core stack</dt>
          <dd>Java · Spring Boot · TypeScript · Next.js · Python · PostgreSQL</dd>
        </div>
      </dl>

      <div className="label-foot">
        <Barcode value="JPHUNG" />
        <span>JPHUNG</span>
      </div>
    </aside>
  );
}
