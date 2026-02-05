import { useState } from 'react';
import './ResistorCalculator.css';

interface ColorBand {
  name: string;
  color: string;
  digit?: number;
  multiplier?: number;
  tolerance?: string;
}

const digitColors: ColorBand[] = [
  { name: 'Black', color: '#000000', digit: 0 },
  { name: 'Brown', color: '#8B4513', digit: 1 },
  { name: 'Red', color: '#FF0000', digit: 2 },
  { name: 'Orange', color: '#FFA500', digit: 3 },
  { name: 'Yellow', color: '#FFD700', digit: 4 },
  { name: 'Green', color: '#008000', digit: 5 },
  { name: 'Blue', color: '#0000FF', digit: 6 },
  { name: 'Violet', color: '#8B00FF', digit: 7 },
  { name: 'Gray', color: '#808080', digit: 8 },
  { name: 'White', color: '#FFFFFF', digit: 9 },
];

const multiplierColors: ColorBand[] = [
  { name: 'Black', color: '#000000', multiplier: 1 },
  { name: 'Brown', color: '#8B4513', multiplier: 10 },
  { name: 'Red', color: '#FF0000', multiplier: 100 },
  { name: 'Orange', color: '#FFA500', multiplier: 1_000 },
  { name: 'Yellow', color: '#FFD700', multiplier: 10_000 },
  { name: 'Green', color: '#008000', multiplier: 100_000 },
  { name: 'Blue', color: '#0000FF', multiplier: 1_000_000 },
  { name: 'Violet', color: '#8B00FF', multiplier: 10_000_000 },
  { name: 'Gray', color: '#808080', multiplier: 100_000_000 },
  { name: 'White', color: '#FFFFFF', multiplier: 1_000_000_000 },
  { name: 'Gold', color: '#FFD700', multiplier: 0.1 },
  { name: 'Silver', color: '#C0C0C0', multiplier: 0.01 },
];

const toleranceColors: ColorBand[] = [
  { name: 'Brown', color: '#8B4513', tolerance: '±1%' },
  { name: 'Red', color: '#FF0000', tolerance: '±2%' },
  { name: 'Green', color: '#008000', tolerance: '±0.5%' },
  { name: 'Blue', color: '#0000FF', tolerance: '±0.25%' },
  { name: 'Violet', color: '#8B00FF', tolerance: '±0.1%' },
  { name: 'Gray', color: '#808080', tolerance: '±0.05%' },
  { name: 'Gold', color: '#FFD700', tolerance: '±5%' },
  { name: 'Silver', color: '#C0C0C0', tolerance: '±10%' },
  { name: 'None', color: 'transparent', tolerance: '±20%' },
];

function formatResistance(value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(value % 1_000_000_000 === 0 ? 0 : 2)} GΩ`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 2)} MΩ`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(value % 1_000 === 0 ? 0 : 2)} kΩ`;
  }
  if (value < 1) {
    return `${(value * 1000).toFixed(2)} mΩ`;
  }
  return `${value.toFixed(value % 1 === 0 ? 0 : 2)} Ω`;
}

interface ColorSelectorProps {
  label: string;
  colors: ColorBand[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

function ColorSelector({ label, colors, selectedIndex, onSelect }: ColorSelectorProps) {
  return (
    <div className="color-selector">
      <label className="color-selector-label">{label}</label>
      <div className="color-options">
        {colors.map((band, index) => (
          <button
            key={`${band.name}-${index}`}
            className={`color-button ${selectedIndex === index ? 'selected' : ''} ${band.name === 'White' || band.name === 'Yellow' || band.name === 'Gold' ? 'light' : ''}`}
            style={{
              backgroundColor: band.color,
              border: band.name === 'None' ? '2px dashed #666' : undefined,
            }}
            onClick={() => onSelect(index)}
            title={band.name}
            aria-label={band.name}
          >
            {band.name === 'None' && <span className="none-label">None</span>}
          </button>
        ))}
      </div>
      <span className="selected-color-name">{colors[selectedIndex].name}</span>
    </div>
  );
}

export default function ResistorCalculator() {
  const [band1, setBand1] = useState(1); // Brown (1)
  const [band2, setBand2] = useState(0); // Black (0)
  const [band3, setBand3] = useState(2); // Red (x100)
  const [band4, setBand4] = useState(6); // Gold (±5%)

  const digit1 = digitColors[band1].digit ?? 0;
  const digit2 = digitColors[band2].digit ?? 0;
  const multiplier = multiplierColors[band3].multiplier ?? 1;
  const tolerance = toleranceColors[band4].tolerance ?? '±20%';

  const baseValue = digit1 * 10 + digit2;
  const resistance = baseValue * multiplier;

  // Parse tolerance percentage and calculate min/max values
  const tolerancePercent = parseFloat(tolerance.replace('±', '').replace('%', ''));
  const minResistance = resistance * (1 - tolerancePercent / 100);
  const maxResistance = resistance * (1 + tolerancePercent / 100);

  return (
    <div className="resistor-calculator">
      <h2>4-Band Resistor Calculator</h2>

      <div className="resistor-visual">
        <div className="resistor-body">
          <div className="resistor-lead left"></div>
          <div className="resistor-bands">
            <div
              className="band"
              style={{ backgroundColor: digitColors[band1].color }}
              title={`Band 1: ${digitColors[band1].name}`}
            ></div>
            <div
              className="band"
              style={{ backgroundColor: digitColors[band2].color }}
              title={`Band 2: ${digitColors[band2].name}`}
            ></div>
            <div
              className="band"
              style={{ backgroundColor: multiplierColors[band3].color }}
              title={`Multiplier: ${multiplierColors[band3].name}`}
            ></div>
            <div className="band-gap"></div>
            <div
              className={`band tolerance ${toleranceColors[band4].name === 'None' ? 'none' : ''}`}
              style={{ backgroundColor: toleranceColors[band4].color }}
              title={`Tolerance: ${toleranceColors[band4].name}`}
            ></div>
          </div>
          <div className="resistor-lead right"></div>
        </div>
      </div>

      <div className="result">
        <span className="resistance-value">{formatResistance(resistance)}</span>
        <span className="tolerance-value">{tolerance}</span>
        <span className="resistance-range">
          Min: {formatResistance(minResistance)} — Max: {formatResistance(maxResistance)}
        </span>
      </div>

      <div className="selectors">
        <ColorSelector
          label="Band 1 (1st Digit)"
          colors={digitColors}
          selectedIndex={band1}
          onSelect={setBand1}
        />
        <ColorSelector
          label="Band 2 (2nd Digit)"
          colors={digitColors}
          selectedIndex={band2}
          onSelect={setBand2}
        />
        <ColorSelector
          label="Band 3 (Multiplier)"
          colors={multiplierColors}
          selectedIndex={band3}
          onSelect={setBand3}
        />
        <ColorSelector
          label="Band 4 (Tolerance)"
          colors={toleranceColors}
          selectedIndex={band4}
          onSelect={setBand4}
        />
      </div>
    </div>
  );
}
