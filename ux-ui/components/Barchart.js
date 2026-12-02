import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

// Self-contained SVG bar chart (no Google script, no extra library),
// so it renders the same on localhost and on Netlify.

const years = ["2014", "2015", "2016", "2017"];

const series = [
  { label: "Sales", color: "#4285f4", data: [1000, 1170, 660, 1030] },
  { label: "Expenses", color: "#db4437", data: [400, 460, 1120, 540] },
  { label: "Profit", color: "#f4b400", data: [200, 250, 300, 350] },
];

const HEIGHT = 380;
const MARGIN = { top: 16, right: 110, bottom: 50, left: 48 };
const Y_MAX = 1200;
const TICKS = [0, 200, 400, 600, 800, 1000, 1200];

const fmt = (v) => (v >= 1000 ? `${v / 1000}K` : `${v}`);

export default function Barchart() {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState(null); // { year, s, x, y }

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth || 640);
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const innerW = Math.max(width - MARGIN.left - MARGIN.right, 100);
  const innerH = HEIGHT - MARGIN.top - MARGIN.bottom;
  const yPos = (v) => MARGIN.top + innerH - (v / Y_MAX) * innerH;
  const groupW = innerW / years.length;
  const barW = (groupW * 0.7) / series.length;

  return (
    <Box ref={wrapRef} sx={{ width: "100%", position: "relative" }}>
      <Typography sx={{ fontSize: 18, color: "#757575", lineHeight: 1.3 }}>
        Company Performance
      </Typography>
      <Typography sx={{ fontSize: 14, color: "#bdbdbd", mb: 1 }}>
        Sales, Expenses, and Profit: 2014-2017
      </Typography>

      <svg
        width={width}
        height={HEIGHT}
        role="img"
        aria-label="Company performance bar chart"
        style={{ display: "block", fontFamily: "Roboto, Arial, sans-serif" }}
      >
        {/* grid lines + y labels */}
        {TICKS.map((t) => (
          <g key={t}>
            <line
              x1={MARGIN.left}
              x2={MARGIN.left + innerW}
              y1={yPos(t)}
              y2={yPos(t)}
              stroke={t === 0 ? "#9e9e9e" : "#e0e0e0"}
            />
            <text
              x={MARGIN.left - 8}
              y={yPos(t) + 4}
              textAnchor="end"
              fontSize="12"
              fill="#757575"
            >
              {fmt(t)}
            </text>
          </g>
        ))}

        {/* bars */}
        {years.map((year, i) => {
          const groupX = MARGIN.left + i * groupW + groupW * 0.15;
          return (
            <g key={year}>
              {series.map((s, j) => {
                const v = s.data[i];
                const x = groupX + j * barW;
                const y = yPos(v);
                const active = hover && hover.year === year && hover.s === j;
                return (
                  <rect
                    key={s.label}
                    x={x}
                    y={y}
                    width={barW}
                    height={yPos(0) - y}
                    fill={s.color}
                    style={{
                      filter: active ? "brightness(0.8)" : "none",
                      cursor: "pointer",
                    }}
                    onMouseEnter={() =>
                      setHover({ year, s: j, x: x + barW / 2, y })
                    }
                    onMouseLeave={() => setHover(null)}
                  />
                );
              })}
              <text
                x={MARGIN.left + i * groupW + groupW / 2}
                y={yPos(0) + 18}
                textAnchor="middle"
                fontSize="12"
                fill="#757575"
              >
                {year}
              </text>
            </g>
          );
        })}

        {/* x axis title */}
        <text
          x={MARGIN.left + innerW / 2}
          y={HEIGHT - 8}
          textAnchor="middle"
          fontSize="12"
          fill="#212121"
        >
          Year
        </text>

        {/* legend */}
        {series.map((s, j) => (
          <g
            key={s.label}
            transform={`translate(${MARGIN.left + innerW + 24}, ${
              MARGIN.top + innerH / 2 - 40 + j * 28
            })`}
          >
            <rect width="12" height="12" fill={s.color} />
            <text x="20" y="11" fontSize="14" fill="#757575">
              {s.label}
            </text>
          </g>
        ))}
      </svg>

      {/* tooltip */}
      {hover && (
        <Box
          sx={{
            position: "absolute",
            left: Math.min(hover.x + 10, width - 120),
            top: hover.y + 40,
            bgcolor: "#fff",
            boxShadow: 3,
            border: "1px solid #e0e0e0",
            px: 1.5,
            py: 1,
            pointerEvents: "none",
            zIndex: 5,
            minWidth: 90,
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
            {hover.year}
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#757575" }}>
            {series[hover.s].label}
          </Typography>
          <Typography
            sx={{ fontSize: 20, color: series[hover.s].color, lineHeight: 1.2 }}
          >
            {series[hover.s].data[years.indexOf(hover.year)]}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
