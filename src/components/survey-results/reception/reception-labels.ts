import { ReceptionMethod } from "@/lib/types/survey-report";

export const RECEPTION_LABELS: Record<ReceptionMethod, string> = {
	"radio-set": "Radio set or car",
	streaming: "Streaming",
	dab: "DAB+",
	tv: "TV",
};

/** Finishes a sentence about listeners, ex. "15.3% of listeners stream". */
export const RECEPTION_ANSWERS: Record<ReceptionMethod, string> = {
	"radio-set": "use a radio set or car radio",
	streaming: "stream",
	dab: "use DAB+",
	tv: "listen on a TV",
};
