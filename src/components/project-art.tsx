"use client";
import type { Project } from "@/content/projects";
import { useLanguage } from "./language-provider";
export function ProjectArt({
  kind,
  large = false,
}: {
  kind: Project["visual"];
  large?: boolean;
}) {
  const { copy } = useLanguage();
  const art = copy.art;
  return (
    <div
      className={`project-art art-${kind} ${large ? "art-large" : ""}`}
      aria-hidden="true"
    >
      {kind === "platform" && (
        <div className="mini-app">
          <div className="mini-sidebar">
            <b>b.</b>
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="mini-main">
            <div className="mini-top">
              <span>{art.workshop}</span>
              <span>•••</span>
            </div>
            <div className="mini-heading">
              {art.title[0]}
              <br />
              {art.title[1]}
            </div>
            <div className="mini-row">
              <i />
              {art.intake}
              <span>01</span>
            </div>
            <div className="mini-row">
              <i />
              {art.diagnosis}
              <span>02</span>
            </div>
            <div className="mini-row">
              <i />
              {art.repair}
              <span>03</span>
            </div>
          </div>
        </div>
      )}
      {kind === "loomarq" && (
        <>
          <div className="loom-weave">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <strong>
            LOOMARQ<span>{art.digital}</span>
          </strong>
          <span className="art-foot">{art.loomarq}</span>
        </>
      )}
      {kind === "quasar" && (
        <>
          <svg viewBox="0 0 480 300">
            <g fill="none" stroke="currentColor">
              {[55, 95, 135].map((r) => (
                <circle key={r} cx="240" cy="155" r={r} opacity=".15" />
              ))}
              <path
                d="M105 85 240 175 380 95M240 175 330 240"
                strokeDasharray="4 7"
                opacity=".65"
              />
              {[
                [105, 85],
                [380, 95],
                [330, 240],
              ].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(-25)`}>
                  <rect x="-9" y="-12" width="18" height="24" rx="3" />
                  <path d="M-9-6h-22V6h22M9-6h22V6H9M0-12v-8" />
                  <circle cy="-23" r="3" />
                </g>
              ))}
              <circle cx="240" cy="175" r="15" stroke="#dc9871" />
            </g>
            <circle cx="240" cy="175" r="5" fill="#dc9871" />
            <g fill="currentColor" fontFamily="monospace" fontSize="13">
              <text x="28" y="35">
                {art.api}
              </text>
              <text x="254" y="169">
                {art.sender}
              </text>
            </g>
          </svg>
          <span className="art-foot">{art.quasar}</span>
        </>
      )}
      {kind === "esp32" && (
        <>
          <svg viewBox="0 0 480 300">
            <g stroke="currentColor" fill="none" strokeWidth="1.5">
              <path d="M0 95h105l50 50h65M480 210H370l-50-50h-60M0 220h80l45-45h95M480 75H370l-45 45h-65" />
              <rect x="183" y="85" width="114" height="130" rx="10" />
              {Array.from({ length: 6 }, (_, i) => (
                <path key={i} d={`M168 ${103 + i * 18}h15m114 0h15`} />
              ))}
              <path d="M210 110h60v30h-60zM210 160h20m10 0h30M210 180h60" />
              <circle cx="105" cy="95" r="6" />
              <circle cx="370" cy="210" r="6" />
            </g>
            <text
              x="200"
              y="245"
              fill="currentColor"
              fontFamily="monospace"
              fontSize="13"
            >
              ESP32 / HTTP
            </text>
            <circle cx="370" cy="75" r="9" fill="#d3794a" />
          </svg>
          <span className="art-foot">{art.esp32}</span>
        </>
      )}
      {kind === "vision" && (
        <>
          <svg
            viewBox="0 0 480 300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M108 78h-20v24m284 0V78h-20M88 202v24h20m244 0h20v-24" />
            <path
              d="M140 100h200v104H140z"
              strokeDasharray="5 6"
              opacity=".5"
            />
            <ellipse
              cx="240"
              cy="152"
              rx="76"
              ry="50"
              transform="rotate(-16 240 152)"
              fill="currentColor"
              fillOpacity=".06"
            />
            <path
              d="M224 152h32m-16-16v32M140 246h200m-200-7v14m200-14v14"
              stroke="#a84227"
            />
            <circle cx="240" cy="152" r="4" fill="#a84227" stroke="none" />
            <text
              x="30"
              y="36"
              fill="currentColor"
              stroke="none"
              fontFamily="monospace"
              fontSize="14"
            >
              FIJI / IMAGEJ · px
            </text>
          </svg>
          <span className="art-foot">{art.vision}</span>
        </>
      )}
      {kind === "nlp" && (
        <>
          <svg
            viewBox="0 0 480 300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="58" y="96" width="80" height="108" rx="5" />
            <path
              d="M74 119h48m-48 17h36m-36 17h48m-48 17h28M156 150h34m105 0h30"
              opacity=".7"
            />
            <path d="M209 110v80h65M215 180l16-43 22 22 16-34" opacity=".4" />
            <circle cx="231" cy="137" r="5" fill="#dc9871" stroke="none" />
            <circle cx="253" cy="159" r="5" fill="#dc9871" stroke="none" />
            <circle cx="269" cy="125" r="5" fill="#dc9871" stroke="none" />
            <path d="m339 124 28-17 50 24v45l-28 17-50-24Z" />
            <circle cx="355" cy="139" r="4" />
            <g
              fill="currentColor"
              stroke="none"
              fontFamily="monospace"
              fontSize="13"
              textAnchor="middle"
            >
              <text x="98" y="235">
                {art.text}
              </text>
              <text x="242" y="235">
                {art.vectors}
              </text>
              <text x="378" y="235">
                {art.classification}
              </text>
              <text x="30" y="36" textAnchor="start">
                NLP / TF-IDF · SBERT
              </text>
            </g>
          </svg>
          <span className="art-foot">{art.nlp}</span>
        </>
      )}
      {kind === "robot" && (
        <>
          <svg viewBox="0 0 480 300">
            <g fill="none" stroke="currentColor">
              <path d="M60 244h350M120 270V45M72 267l240-145" opacity=".2" />
              {[0, 1, 2, 3].map((i) => (
                <ellipse
                  key={i}
                  cx="245"
                  cy="213"
                  rx={50 + i * 25}
                  ry={16 + i * 10}
                  opacity=".12"
                />
              ))}
              <path
                d="M160 225l65-105 84 38 42-63"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M308 157l44-64"
                stroke="#c95837"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {[
                [160, 225],
                [225, 120],
                [309, 158],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="12"
                  fill="#ebe9db"
                  strokeWidth="3"
                />
              ))}
              <path
                d="m342 78 19 10-6 16M120 232h70l10 16H110z"
                strokeWidth="2"
              />
              <path d="M300 65q75 12 91 75" strokeDasharray="3 5" />
            </g>
            <text
              x="55"
              y="58"
              fill="currentColor"
              fontFamily="monospace"
              fontSize="12"
            >
              x · y · z
            </text>
          </svg>
          <span className="art-foot">{art.robot}</span>
        </>
      )}
    </div>
  );
}
