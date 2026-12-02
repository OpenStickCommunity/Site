import React, { useState } from 'react';
import styles from './picowiring.module.css';
import { labelData, useLabelSelector } from './LabelSelector';

// Raspberry Pi Pico header, top to bottom. Left = pins 1-20, right = pins 40-21.
const LEFT = ['GP0', 'GP1', 'GND', 'GP2', 'GP3', 'GP4', 'GP5', 'GND', 'GP6', 'GP7', 'GP8', 'GP9', 'GND', 'GP10', 'GP11', 'GP12', 'GP13', 'GND', 'GP14', 'GP15'];
const RIGHT = ['VBUS', 'VSYS', 'GND', '3V3_EN', '3V3', 'ADC_VREF', 'GP28', 'GND', 'GP27', 'GP26', 'RUN', 'GP22', 'GND', 'GP21', 'GP20', 'GP19', 'GP18', 'GND', 'GP17', 'GP16'];

// Extras the Pico build sets up out of the box (configs/Pico/BoardConfig.h, v0.8.0).
const EXTRAS: Record<string, string> = {
	GP0: 'OLED SDA',
	GP1: 'OLED SCL',
	GP15: 'Turbo LED',
	GP28: 'RGB LEDs',
};

type NameSet = 'GP2040' | 'Xbox' | 'Switch' | 'PlayStation';

type Btn = {
	id: string;
	pin: string;
	x: number;
	y: number;
	r: number;
	names: Record<NameSet, string>;
};

const same = (n: string) => ({ GP2040: n, Xbox: n, Switch: n, PlayStation: n });

// Default Pico pin mapping, from configs/Pico/BoardConfig.h (v0.8.0).
const BUTTONS: Btn[] = [
	{ id: 'Left', pin: 'GP5', x: 491, y: 312, r: 24, names: same('◀') },
	{ id: 'Down', pin: 'GP3', x: 545, y: 312, r: 24, names: same('▼') },
	{ id: 'Right', pin: 'GP4', x: 590, y: 339, r: 24, names: same('▶') },
	{ id: 'Up', pin: 'GP2', x: 611, y: 411, r: 24, names: same('▲') },
	{ id: 'B3', pin: 'GP10', x: 638, y: 312, r: 24, names: { GP2040: 'B3', Xbox: 'X', Switch: 'Y', PlayStation: '□' } },
	{ id: 'B4', pin: 'GP11', x: 692, y: 300, r: 24, names: { GP2040: 'B4', Xbox: 'Y', Switch: 'X', PlayStation: '△' } },
	{ id: 'R1', pin: 'GP12', x: 746, y: 300, r: 24, names: { GP2040: 'R1', Xbox: 'RB', Switch: 'R', PlayStation: 'R1' } },
	{ id: 'L1', pin: 'GP13', x: 800, y: 312, r: 24, names: { GP2040: 'L1', Xbox: 'LB', Switch: 'L', PlayStation: 'L1' } },
	{ id: 'B1', pin: 'GP6', x: 638, y: 366, r: 24, names: { GP2040: 'B1', Xbox: 'A', Switch: 'B', PlayStation: '✕' } },
	{ id: 'B2', pin: 'GP7', x: 692, y: 354, r: 24, names: { GP2040: 'B2', Xbox: 'B', Switch: 'A', PlayStation: '○' } },
	{ id: 'R2', pin: 'GP8', x: 746, y: 354, r: 24, names: { GP2040: 'R2', Xbox: 'RT', Switch: 'ZR', PlayStation: 'R2' } },
	{ id: 'L2', pin: 'GP9', x: 800, y: 366, r: 24, names: { GP2040: 'L2', Xbox: 'LT', Switch: 'ZL', PlayStation: 'L2' } },
	{ id: 'S1', pin: 'GP16', x: 505, y: 215, r: 15, names: { GP2040: 'S1', Xbox: 'Back', Switch: '−', PlayStation: 'Select' } },
	{ id: 'S2', pin: 'GP17', x: 553, y: 215, r: 15, names: { GP2040: 'S2', Xbox: 'Start', Switch: '+', PlayStation: 'Start' } },
	{ id: 'A1', pin: 'GP20', x: 601, y: 215, r: 15, names: { GP2040: 'A1', Xbox: 'Guide', Switch: 'Home', PlayStation: 'PS' } },
	{ id: 'A2', pin: 'GP21', x: 649, y: 215, r: 15, names: { GP2040: 'A2', Xbox: 'A2', Switch: 'Capture', PlayStation: 'Touchpad' } },
	{ id: 'L3', pin: 'GP18', x: 707, y: 215, r: 15, names: { GP2040: 'L3', Xbox: 'LS', Switch: 'LS', PlayStation: 'L3' } },
	{ id: 'R3', pin: 'GP19', x: 755, y: 215, r: 15, names: { GP2040: 'R3', Xbox: 'RS', Switch: 'RS', PlayStation: 'R3' } },
	{ id: 'Turbo', pin: 'GP14', x: 805, y: 215, r: 15, names: same('Turbo') },
];

const BOARD_X1 = 130;
const BOARD_X2 = 290;
const ROW0 = 62;
const ROW_H = 21.5;

function pinPos(name: string): { x: number; y: number; num: number } | null {
	let i = LEFT.indexOf(name);
	if (i >= 0) return { x: BOARD_X1, y: ROW0 + i * ROW_H, num: i + 1 };
	i = RIGHT.indexOf(name);
	if (i >= 0) return { x: BOARD_X2, y: ROW0 + i * ROW_H, num: 40 - i };
	return null;
}

export default function PicoWiring() {
	const [active, setActive] = useState<string | null>('B1');
	const selected = useLabelSelector((state) => state.selected);
	const labels = labelData[selected.value] || labelData.GP2040;
	// Directions keep their arrows; Turbo is not in the label sets.
	const nameOf = (b: Btn) => (b.names.GP2040 !== b.id ? b.names.GP2040 : labels[b.id] || b.id);
	const [ground, setGround] = useState(false);

	const btn = BUTTONS.find((b) => b.id === active) || null;
	const oledOn = active === 'OLED';
	const oledLines = (
		<>
			<div className={styles.readoutTitle}>OLED display</div>
			<ul className={styles.readoutList}>
				<li><strong>SDA</strong> (blue) to <strong>GP0</strong>, pin 1</li>
				<li><strong>SCL</strong> (yellow) to <strong>GP1</strong>, pin 2</li>
				<li><strong>VCC</strong> (red) to <strong>3V3</strong>, pin 36</li>
				<li><strong>GND</strong> (grey) to <strong>GND</strong>, pin 3. Any GND pin works.</li>
			</ul>
		</>
	);

	// A small I2C OLED, wired to the Pico build's display pins.
	const OLED = { x: 580, y: 62, w: 150, h: 104 };
	const OLED_PINS = [
		{ id: 'GND', x: 618, to: { side: 'L', row: 2 }, ground: true },
		{ id: 'VCC', x: 642, to: { side: 'R', row: 4 }, ground: false },
		{ id: 'SCL', x: 666, to: { side: 'L', row: 1 }, ground: false },
		{ id: 'SDA', x: 690, to: { side: 'L', row: 0 }, ground: false },
	];
	// Heights and lanes picked so the four OLED wires never cross each other.
	const OLED_ROUTE: Record<string, { top: number; lane: number }> = {
		SDA: { top: 4, lane: BOARD_X1 + 18 },
		SCL: { top: 9, lane: BOARD_X1 + 26 },
		GND: { top: 14, lane: BOARD_X1 + 34 },
		VCC: { top: 19, lane: BOARD_X2 - 22 },
	};
	const oledPath = (id: string, px: number, to: { side: string; row: number }) => {
		const py = ROW0 + to.row * ROW_H;
		const pxBoard = to.side === 'L' ? BOARD_X1 : BOARD_X2;
		const { top, lane } = OLED_ROUTE[id];
		return `M ${px} ${OLED.y} L ${px} ${top} L ${lane} ${top} L ${lane} ${py} L ${pxBoard} ${py}`;
	};
	const pin = btn ? pinPos(btn.pin) : null;
	const chainGnd = { x: BOARD_X1, y: ROW0 + 17 * ROW_H, num: 18 };

	// Each button's own ground: the nearest GND pin on the same side of the board as its GPIO.
	const gndFor = (b: Btn) => {
		const side = LEFT.includes(b.pin) ? LEFT : RIGHT;
		const row = side.indexOf(b.pin);
		let best = -1;
		side.forEach((n, i) => {
			if (n === 'GND' && (best < 0 || Math.abs(i - row) < Math.abs(best - row))) best = i;
		});
		return {
			x: side === LEFT ? BOARD_X1 : BOARD_X2,
			y: ROW0 + best * ROW_H,
			num: side === LEFT ? best + 1 : 40 - best,
			side: side === LEFT ? 'L' : 'R',
			row: best,
		};
	};
	const gnd = btn && !ground ? gndFor(btn) : null;

	// Chain the ground wire through every button, ending at pin 18 (GND).
	const chainOrder = ['Turbo', 'R3', 'L3', 'A2', 'A1', 'S2', 'S1', 'Left', 'Down', 'Right', 'B3', 'B4', 'R1', 'L1', 'L2', 'R2', 'B2', 'B1', 'Up'];
	const chainPts = chainOrder.map((id) => BUTTONS.find((b) => b.id === id)!).map((b) => `${b.x},${b.y + b.r}`);

	// Wires run under the board, then up a lane just inside its edge, so they never cross a label.
	const LANE_L = BOARD_X1 + 30;
	const LANE_R = BOARD_X2 - 30;
	const UNDER = 505;
	const wirePath = (b: Btn, p: { x: number; y: number }, isGround = false) => {
		const lane = p.x === BOARD_X1 ? LANE_L + (isGround ? 12 : 0) : LANE_R - (isGround ? 12 : 0);
		const under = UNDER + (isGround ? 14 : 0);
		const bx = b.x + (isGround ? 7 : -7);
		const sy = b.y + b.r * 0.7;
		return `M ${bx} ${sy} C ${bx} ${under}, ${bx - 60} ${under}, ${bx - 120} ${under} L ${lane + 12} ${under} Q ${lane} ${under}, ${lane} ${under - 12} L ${lane} ${p.y} L ${p.x} ${p.y}`;
	};

	return (
		<div className={styles.wrap}>
			<svg viewBox="0 0 880 545" className={styles.svg} role="img" aria-label="Raspberry Pi Pico with the default GP2040-CE button wiring">
				{/* Board */}
				<rect x={BOARD_X1 - 6} y={30} width={BOARD_X2 - BOARD_X1 + 12} height={ROW0 + 19 * ROW_H - 10} rx={10} className={styles.board} />
				<rect x={(BOARD_X1 + BOARD_X2) / 2 - 22} y={18} width={44} height={26} rx={4} className={styles.usb} />
				<text x={(BOARD_X1 + BOARD_X2) / 2} y={36} className={styles.usbText}>USB</text>
				<rect x={(BOARD_X1 + BOARD_X2) / 2 - 34} y={200} width={68} height={68} rx={4} className={styles.chip2040} />
				<text x={(BOARD_X1 + BOARD_X2) / 2} y={238} className={styles.chipText}>RP2040</text>
				<text x={(BOARD_X1 + BOARD_X2) / 2} y={300} className={styles.boardName}>Raspberry Pi Pico</text>

				{/* Pins */}
				{[...LEFT.map((n, i) => ({ n, side: 'L', i })), ...RIGHT.map((n, i) => ({ n, side: 'R', i }))].map(({ n, side, i }) => {
					const x = side === 'L' ? BOARD_X1 : BOARD_X2;
					const y = ROW0 + i * ROW_H;
					const num = side === 'L' ? i + 1 : 40 - i;
					const isActive = (btn && btn.pin === n) || (oledOn && OLED_PINS.some((o) => o.to.side === side && o.to.row === i));
					const isGnd = n === 'GND';
					const isChainGnd = (ground && side === 'L' && i === 17) || (!!gnd && gnd.side === side && gnd.row === i);
					const owner = BUTTONS.find((b) => b.pin === n);
					const extra = EXTRAS[n];
					const label = `${n}`;
					return (
						<g
							key={`${side}${i}`}
							className={owner ? styles.pinHit : undefined}
							onMouseEnter={() => owner && setActive(owner.id)}
							onClick={() => owner && setActive(owner.id)}
						>
							{(() => {
								// Pad runs out to the board edge; signal pins end in a half circle, GND pins stay square.
								const on = isActive || isChainGnd;
								const r = on ? 7 : 5;
								const edge = side === 'L' ? BOARD_X1 - 6 : BOARD_X2 + 6;
								const inward = side === 'L' ? 1 : -1;
								const d = isGnd
									? `M ${edge} ${y - r} L ${x + inward * r} ${y - r} L ${x + inward * r} ${y + r} L ${edge} ${y + r} Z`
									: `M ${edge} ${y - r} L ${x} ${y - r} A ${r} ${r} 0 0 ${side === 'L' ? 1 : 0} ${x} ${y + r} L ${edge} ${y + r} Z`;
								return (
									<>
										<path d={d} className={on ? styles.pinOn : styles.pin} />
										<circle cx={x} cy={y} r={on ? 3 : 2.2} className={styles.pinHole} />
									</>
								);
							})()}
							<text
								x={side === 'L' ? x - 14 : x + 14}
								y={y + 4}
								textAnchor={side === 'L' ? 'end' : 'start'}
								className={isActive || isChainGnd ? styles.pinLabelOn : owner ? styles.pinLabel : styles.pinLabelDim}
							>
								{side === 'L' ? `${extra ? extra + '  ' : ''}${label}` : `${label}${extra ? '  ' + extra : ''}`}
							</text>
							<text x={side === 'L' ? x + 12 : x - 12} y={y + 3.5} textAnchor={side === 'L' ? 'start' : 'end'} className={styles.pinNum}>
								{num}
							</text>
						</g>
					);
				})}

				{/* Ground chain */}
				{ground && (
					<g>
						<polyline points={chainPts.join(' ')} className={styles.groundWire} />
						<path
							d={`M ${BUTTONS.find((b) => b.id === 'Up')!.x} ${BUTTONS.find((b) => b.id === 'Up')!.y + 24} L ${BUTTONS.find((b) => b.id === 'Up')!.x} 518 L ${LANE_L - 12} 518 L ${LANE_L - 12} ${chainGnd.y} L ${chainGnd.x} ${chainGnd.y}`}
							className={styles.groundWire}
						/>
					</g>
				)}

				{/* Active wire */}
				{btn && gnd && <path d={wirePath(btn, gnd, true)} className={styles.groundWireOne} />}
				{btn && pin && <path d={wirePath(btn, pin)} className={styles.wire} />}

				{/* OLED */}
				{oledOn &&
					OLED_PINS.map((o, k) => (
						<path key={`ow${o.id}`} d={oledPath(o.id, o.x, o.to)} className={styles[`oled${o.id}`]} />
					))}
				<g
					className={styles.btnHit}
					tabIndex={0}
					role="button"
					aria-label="OLED display: GP0, GP1, 3V3 and GND"
					onMouseEnter={() => setActive('OLED')}
					onFocus={() => setActive('OLED')}
					onClick={() => setActive('OLED')}
				>
					<rect x={OLED.x} y={OLED.y} width={OLED.w} height={OLED.h} rx={6} className={oledOn ? styles.oledBoardOn : styles.oledBoard} />
					{OLED_PINS.map((o) => (
						<g key={`op${o.id}`}>
							<circle cx={o.x} cy={OLED.y + 9} r={4} className={styles.pin} />
							<text x={o.x} y={OLED.y + 24} className={styles.oledPinText}>{o.id}</text>
						</g>
					))}
					<rect x={OLED.x + 14} y={OLED.y + 32} width={OLED.w - 28} height={OLED.h - 44} rx={2} className={styles.oledScreen} />
					<text x={OLED.x + OLED.w / 2} y={OLED.y + 67} className={styles.oledText}>GP2040-CE</text>
				</g>

				{/* Buttons */}
				{BUTTONS.map((b) => {
					const on = b.id === active;
					const text = nameOf(b);
					return (
						<g
							key={b.id}
							className={styles.btnHit}
							tabIndex={0}
							role="button"
							aria-label={`${b.id}: ${b.pin}`}
							onMouseEnter={() => setActive(b.id)}
							onFocus={() => setActive(b.id)}
							onClick={() => setActive(b.id)}
						>
							<circle cx={b.x} cy={b.y} r={b.r} className={on ? styles.btnOn : styles.btn} />
							{b.r > 16 ? (
								<text x={b.x} y={b.y + 4} className={on ? styles.btnTextOn : styles.btnText} style={{ fontSize: text.length > 5 ? 8 : text.length > 3 ? 10 : 12 }}>
									{text}
								</text>
							) : (
								<text x={b.x} y={b.y + b.r + 13} className={on ? styles.btnLabelOn : styles.btnLabel}>
									{text}
								</text>
							)}
						</g>
					);
				})}
			</svg>

			<div className={styles.legend}>
				<span><svg width="34" height="8" aria-hidden="true"><line x1="0" y1="4" x2="34" y2="4" className={styles.wire} /></svg> GPIO wire</span>
				<span><svg width="34" height="8" aria-hidden="true"><line x1="0" y1="4" x2="34" y2="4" className={styles.groundWireOne} /></svg> Ground wire</span>
			</div>
			<div className={styles.groundNote}>
				<span>Every button needs a ground. Grounds can share one wire: turn on <em>Chain the grounds</em> to see it.</span>
				<label className={styles.check}>
					<input type="checkbox" checked={ground} onChange={(e) => setGround(e.target.checked)} /> Chain the grounds
				</label>
			</div>
			<div className={styles.readout}>
				<div className={styles.readoutSizer} aria-hidden="true">{oledLines}</div>
				<div className={styles.readoutLive} aria-live="polite">
				{oledOn ? (
					oledLines
				) : btn && pin ? (
					<>
						<div className={styles.readoutTitle}>
							{btn.id}
							{nameOf(btn) !== btn.id && btn.names.GP2040 === btn.id ? ` (${nameOf(btn)} on ${selected.label})` : ''}
						</div>
						<ul className={styles.readoutList}>
							<li>Signal (white) to <strong>{btn.pin}</strong>, pin {pin.num}</li>
							{gnd ? (
								<li>Ground (grey) to <strong>GND</strong>, pin {gnd.num}. Any GND pin works.</li>
							) : (
								<li>Ground (grey) chained with every other button, then to <strong>GND</strong>, pin {chainGnd.num}</li>
							)}
						</ul>
					</>
				) : (
					'Point at a button or the display to see where it is wired.'
				)}
				</div>
			</div>
		</div>
	);
}
