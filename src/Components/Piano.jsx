import { useMediaQuery } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useContext } from "react";
import { ModeContext, ScaleContext } from "./Context";
import { keys, notes } from "./Scales/Scales";

const Container = styled("div")`
	display: flex;
	width: 650px;
	max-height: 216px;
	max-width: 85vw;
	box-shadow: 0px 10px 13px 0px rgba(0, 0, 0, 0.3);

	p {
		font-family: "Montserrat";
		font-weight: bold;
	}
`;

const WhiteKey = styled("button", {
	shouldForwardProp: (prop) => !["inKey", "root"].includes(prop),
})(
	({ inKey, root }) => `
	position: relative;
	display: flex;
	justify-content: center;
	height: 200px;
	width: 55px;
	background-color: white;
	border: 1px solid #aaaaaa;
	padding: 0;

	${!inKey ? "p { display: none; }" : ""}

	${root ? "p { text-decoration: underline red; text-underline-offset: 2px; }" : ""}
`
);

const BlackKey = styled("button", {
	shouldForwardProp: (prop) => !["inKey", "root"].includes(prop),
})(
	({ inKey, root }) => `
	position: relative;
	display: flex;
	justify-content: center;
	height: 120px;
	width: 35px;
	background-color: ${inKey ? "#000000" : "#808080"};
	border: 1px solid #aaaaaa;
	z-index: 2;
	margin: 0 -18px;
	padding: 0;

	p {
		color: white;
	}

	${!inKey ? "p { display: none; }" : ""}

	${root ? "p { text-decoration: underline red; text-underline-offset: 2px; }" : ""}
`
);

const NoteName = styled("p")`
	position: absolute;
	bottom: 5px;
	color: black;
	margin: 0;
`;

const isSharpKey = (mode, scale) => {
	if (mode === "minor") {
		return ["E", "B", "F_sharp", "C_sharp"].includes(scale);
	}

	return ["G", "D", "A", "E", "B", "C_sharp", "F_sharp"].includes(scale);
};

const Octave = ({ mode, scale }) => {
	const scaleNotes = keys[mode][scale];
	const hasSharp = isSharpKey(mode, scale);

	return notes.map(({ note }) => {
		const blackNote = hasSharp ? note.slice(0, 2) : note.slice(3);

		if (note.length === 1) {
			return (
				<WhiteKey
					key={note}
					type="button"
					root={scale === note}
					inKey={scaleNotes.includes(note)}
					aria-label={note}
				>
					<NoteName>{note[0]}</NoteName>
				</WhiteKey>
			);
		}

		return (
			<BlackKey
				key={note}
				type="button"
				root={scaleNotes[0] === blackNote}
				inKey={scaleNotes.includes(blackNote)}
				aria-label={blackNote}
			>
				<NoteName>{blackNote}</NoteName>
			</BlackKey>
		);
	});
};

const Piano = () => {
	const [scale] = useContext(ScaleContext);
	const [mode] = useContext(ModeContext);
	const isSmall = useMediaQuery("(max-width: 470px)");

	return (
		<Container>
			<Octave mode={mode} scale={scale} />
			{!isSmall && <Octave mode={mode} scale={scale} />}
		</Container>
	);
};

export default Piano;
