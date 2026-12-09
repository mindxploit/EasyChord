import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Button, Dialog, IconButton, Paper, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useContext, useEffect, useRef, useState } from "react";
import { ModeContext, ProgContext, ScaleContext } from "./Context";
import { keys, progressions, romansMajor, romansMinor } from "./Scales/Scales";

const ChordsContainer = styled("div")`
	display: flex;
	> * {
		padding: 0.2em 0.5em;
		cursor: pointer;
	}

	@media (max-width: 700px) {
		flex-direction: column;
	}

	overflow: hidden;
`;

const Chord = styled(Paper)`
	width: 180px;
	padding-bottom: 10px;
	cursor: pointer;
	user-select: none;
	@media (max-width: 480px) {
		width: 90px;
	}
	&:hover {
		box-shadow:
			0 4px 8px 0 rgba(0, 0, 0, 0.2),
			0 6px 20px 0 rgba(0, 0, 0, 0.19);
	}
`;

const ButtonContainer = styled("div")`
	margin-top: 3em;
	display: flex;
	align-items: center;
	justify-content: center;
`;

const TextContainer = styled("div")`
	width: 100%;
	padding: 20px 0;
	background: rgba(255, 255, 255, 0.13);
	box-shadow: 0px 5px 13px 0px rgba(0, 0, 0, 0.2);
	display: flex;
	justify-content: space-evenly;
	flex-wrap: wrap;
	row-gap: 8px;
`;

const Progression = () => {
	const [prog, setProg] = useState([]);
	const [selectedChord, setSelectedChord] = useState(null);
	const [open, setOpen] = useState(false);
	const [progNumber, setProgNumber] = useContext(ProgContext);
	const [mode] = useContext(ModeContext);
	const [scale] = useContext(ScaleContext);
	const [playing, setPlaying] = useState(false);
	const toneRef = useRef(null);
	const synthRef = useRef(null);
	const timeoutRef = useRef(null);
	const scaleNotes = keys[mode][scale];

	useEffect(() => {
		return () => {
			synthRef.current?.dispose();
			synthRef.current = null;
			toneRef.current = null;
			clearTimeout(timeoutRef.current);
		};
	}, []);

	// Warm the audio chunk while the browser is idle so the first Play click
	// can start the AudioContext while the user gesture is still active.
	useEffect(() => {
		const preload = () => {
			import("tone").catch(() => {});
		};

		if ("requestIdleCallback" in window) {
			const id = window.requestIdleCallback(preload);
			return () => window.cancelIdleCallback(id);
		}

		const id = window.setTimeout(preload, 2000);
		return () => window.clearTimeout(id);
	}, []);

	// Tone.js is ~400 kB, so it is only fetched when the user first plays.
	const loadTone = async () => {
		if (!toneRef.current) {
			const Tone = await import("tone");
			toneRef.current = Tone;
			synthRef.current = new Tone.PolySynth().toDestination();
		}

		return { Tone: toneRef.current, synth: synthRef.current };
	};

	const handleClick = () => {
		const options = progressions[mode];
		const current = progNumber?.join(",");
		let next = options[Math.floor(Math.random() * options.length)];

		while (options.length > 1 && next.join(",") === current) {
			next = options[Math.floor(Math.random() * options.length)];
		}

		const romans = mode === "minor" ? romansMinor : romansMajor;
		setProgNumber(next);
		setProg(next.map((number) => romans[number - 1]));
	};

	useEffect(() => {
		handleClick();
		// regenerate only when the mode changes
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [mode]);

	const handlePlay = async () => {
		if (!progNumber || playing) return;

		setPlaying(true);

		try {
			const { Tone, synth } = await loadTone();
			await Tone.start();

			const chords = progNumber.map((number) => {
				const root = number - 1;
				const doubleScale = scaleNotes.concat(scaleNotes);
				const chord = [doubleScale[root], doubleScale[root + 2], doubleScale[root + 4]];
				const notes = chord.map((note) => `${note}4`);

				// add a sub-octave root under each chord
				notes.push(`${chord[0]}2`);

				return notes;
			});

			const startTime = Tone.now();

			chords.forEach((chord, index) => {
				synth.triggerAttackRelease(chord, 1.5, startTime + index * 2, 0.6);
			});

			timeoutRef.current = setTimeout(() => setPlaying(false), chords.length * 2000);
		} catch (error) {
			console.error("Unable to play the progression", error);
			setPlaying(false);
		}
	};

	const handleClose = () => {
		setOpen(false);
	};

	const modifyProgression = (index) => {
		const newProg = [...progNumber];
		newProg[selectedChord] = index + 1;

		const romans = mode === "minor" ? romansMinor : romansMajor;
		setProgNumber(newProg);
		setProg(newProg.map((number) => romans[number - 1]));
		setSelectedChord(null);
		setOpen(false);
	};

	const openChordPicker = (index) => {
		setSelectedChord(index);
		setOpen(true);
	};

	const isActivationKey = (event) => event.key === "Enter" || event.key === " ";

	return (
		<div>
			<Dialog maxWidth="md" open={open} onClose={handleClose}>
				<ChordsContainer>
					{(mode === "minor" ? romansMinor : romansMajor).map((el, index) => (
						<Typography
							key={el}
							role="button"
							tabIndex={0}
							aria-label={`Change chord to ${el}`}
							onClick={() => modifyProgression(index)}
							onKeyDown={(event) => {
								if (isActivationKey(event)) {
									event.preventDefault();
									modifyProgression(index);
								}
							}}
							variant="h3"
						>
							{el}
						</Typography>
					))}
				</ChordsContainer>
			</Dialog>
			<TextContainer>
				{prog.map((el, index) => (
					<Chord
						key={`${el}-${index}`}
						role="button"
						tabIndex={0}
						aria-label={`Edit chord ${el}`}
						elevation={0}
						onClick={() => openChordPicker(index)}
						onKeyDown={(event) => {
							if (isActivationKey(event)) {
								event.preventDefault();
								openChordPicker(index);
							}
						}}
					>
						<Typography align="center" variant="h2">
							{el}
						</Typography>
						<Typography variant="h6" align="center">
							{scaleNotes[progNumber[index] - 1]}
						</Typography>
					</Chord>
				))}
			</TextContainer>
			<ButtonContainer>
				<Button
					variant="outlined"
					onClick={handleClick}
					sx={{
						fontFamily: "Montserrat",
						borderRadius: 50,
						fontWeight: "bold",
						fontSize: "1.3em",
						width: 264,
					}}
				>
					GENERATE
				</Button>
				<IconButton
					style={{ marginLeft: 4 }}
					disabled={playing}
					onClick={handlePlay}
					onPointerEnter={() => {
						import("tone").catch(() => {});
					}}
					aria-label="Play progression"
					title="Play progression"
				>
					<PlayArrowIcon />
				</IconButton>
			</ButtonContainer>
		</div>
	);
};

export default Progression;
