"use client";

import { RefObject, useEffect } from "react";

import { AudioTap } from "@/lib/audio-tap";
import { useAudioPlayer } from "@/lib/hooks/audio-player";
import { useMediaQuery } from "@/lib/hooks/use-media-query";

const MIN_HZ = 50;
const MAX_HZ = 10000;

/** Decibels between the lowest and the tallest bar */
const RANGE_DB = 22;
/** Above 1 sets loud moments apart, since most stations compress their sound */
const CONTRAST = 1.4;
/** Quieter than this is silence, or treble the station's encoder removed */
const SILENCE_DB = -110;
const MIN_SCALE = 0.08;

const RISE_MS = 20;
const FALL_MS = 80;
/** How slowly a bar forgets its own loudest moment */
const PEAK_DECAY_DB_PER_S = 1.5;

/** The loudest reading between two fractional bins, interpolated at both ends */
function readBand(bins: Float32Array, from: number, to: number): number {
	const at = (position: number) => {
		const index = Math.floor(position);
		const rest = position - index;
		return bins[index] * (1 - rest) + bins[index + 1] * rest;
	};
	let loudest = Math.max(at(from), at(to));
	for (let i = Math.ceil(from); i < to; i++) {
		loudest = Math.max(loudest, bins[i]);
	}
	return loudest;
}

/**
 * Draws the tapped sound on `bars` until the returned function is called.
 * `data-measured` on the container switches the CSS animation off from the
 * first sound on, so a stream that cannot be read keeps it.
 */
function drawBars(container: HTMLElement, { analyser }: AudioTap): () => void {
	const bars = Array.from(
		container.querySelectorAll<HTMLElement>("[data-live-bar]")
	);
	const bins = new Float32Array(analyser.frequencyBinCount);
	const binHz = analyser.context.sampleRate / analyser.fftSize;
	const edges = Array.from(
		{ length: bars.length + 1 },
		(_, i) => (MIN_HZ * (MAX_HZ / MIN_HZ) ** (i / bars.length)) / binHz
	);
	const levels = new Float32Array(bars.length);
	const peaks = new Float32Array(bars.length);

	let frame = 0;
	let lastTime = performance.now();

	const draw = (time: number) => {
		frame = requestAnimationFrame(draw);
		const elapsed = Math.max(0, time - lastTime);
		lastTime = time;

		analyser.getFloatFrequencyData(bins);
		const readings = bars.map((_, i) =>
			readBand(bins, edges[i], edges[i + 1])
		);

		if (!("measured" in container.dataset)) {
			if (readings.every((db) => db <= SILENCE_DB)) return;
			bars.forEach((bar, i) => {
				levels[i] = new DOMMatrix(getComputedStyle(bar).transform).d;
				peaks[i] = readings[i] + RANGE_DB / 2;
			});
			container.dataset.measured = "";
		}

		const decay = (PEAK_DECAY_DB_PER_S * elapsed) / 1000;
		readings.forEach((db, i) => {
			peaks[i] = Math.max(db, peaks[i] - decay, SILENCE_DB);
			const loudness = Math.max(0, 1 - (peaks[i] - db) / RANGE_DB);
			const target = Math.max(MIN_SCALE, loudness ** CONTRAST);
			const speed = target > levels[i] ? RISE_MS : FALL_MS;
			levels[i] +=
				(target - levels[i]) * (1 - Math.exp(-elapsed / speed));
			bars[i].style.transform = `scaleY(${levels[i].toFixed(3)})`;
		});
	};
	frame = requestAnimationFrame(draw);

	return () => {
		cancelAnimationFrame(frame);
		delete container.dataset.measured;
	};
}

/**
 * Makes the `LiveBars` in `containerRef` follow the playing station. Runs only
 * while mounted, `active` and the tab is visible. The bars keep their CSS
 * animation wherever the sound cannot be read.
 */
export function useSoundBars(
	containerRef: RefObject<HTMLElement | null>,
	active: boolean
) {
	const { currentStation, tapAudio } = useAudioPlayer();
	const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
	const stationId = currentStation?.id;

	useEffect(() => {
		if (!active || reducedMotion) return;

		let stop: (() => void) | null = null;

		const sync = () => {
			stop?.();
			stop = null;
			const container = containerRef.current;
			if (document.hidden || !container) return;
			const tap = tapAudio();
			if (!tap) return;
			const stopDrawing = drawBars(container, tap);
			stop = () => {
				stopDrawing();
				tap.release();
			};
		};

		sync();
		document.addEventListener("visibilitychange", sync);
		return () => {
			document.removeEventListener("visibilitychange", sync);
			stop?.();
		};
	}, [active, reducedMotion, stationId, tapAudio, containerRef]);
}
