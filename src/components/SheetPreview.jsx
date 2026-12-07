import React from 'react';

// All sizes are in millimetres
const SHEET_WIDTH = 210;
const SHEET_HEIGHT = 297;
const MARGIN = 5;
const GAP = 3;

// How many stickers fit on one A4 sheet at this size
function countFit(width, height) {
  const columns = Math.max(0, Math.floor((SHEET_WIDTH - 2 * MARGIN + GAP) / (width + GAP)));
  const rows = Math.max(0, Math.floor((SHEET_HEIGHT - 2 * MARGIN + GAP) / (height + GAP)));
  return { width, height, columns, total: columns * rows };
}

// Tries the sticker both ways round and keeps the better one
export function bestLayout(width, height) {
  const upright = countFit(width, height);
  const rotated = countFit(height, width);
  return rotated.total > upright.total ? rotated : upright;
}

export default function SheetPreview({ layout, quantity, isCircle, isValid }) {
  const shown = isValid ? Math.min(layout.total, quantity) : 0;

  return (
    <div className="sheet-stage">
      <svg className="sheet" viewBox={`0 0 ${SHEET_WIDTH} ${SHEET_HEIGHT}`} role="img" aria-label="Layout on an A4 sheet">
        {Array.from({ length: shown }, (_, i) => (
          <rect
            key={`${layout.width}-${layout.height}-${i}`}
            x={MARGIN + (i % layout.columns) * (layout.width + GAP)}
            y={MARGIN + Math.floor(i / layout.columns) * (layout.height + GAP)}
            width={layout.width}
            height={layout.height}
            rx={isCircle ? layout.width / 2 : 3}
          />
        ))}
      </svg>
      <p className="sheet-info" aria-live="polite">
        {isValid
          ? `About ${layout.total} per A4 sheet, about ${Math.ceil(quantity / layout.total)} sheet(s)`
          : 'Enter a size of at least 10 mm that fits inside A4 with a 5 mm margin, and a quantity.'}
      </p>
    </div>
  );
}
