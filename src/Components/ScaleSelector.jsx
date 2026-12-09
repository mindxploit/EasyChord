import { FormControl, MenuItem, Select } from "@mui/material";
import { useContext } from "react";
import { ScaleContext } from "./Context";

const scaleOptions = [
	["C", "C"],
	["C_sharp", "C#"],
	["D", "D"],
	["E", "E"],
	["Eb", "Eb"],
	["F", "F"],
	["F_sharp", "F#"],
	["G", "G"],
	["A", "A"],
	["Ab", "Ab"],
	["B", "B"],
	["Bb", "Bb"],
];

const ScaleSelector = () => {
	const [scale, setScale] = useContext(ScaleContext);

	const handleChange = (event) => {
		setScale(event.target.value);
	};

	return (
		<FormControl sx={{ width: 96, mr: 1 }}>
			<Select
				id="custom-key-select"
				value={scale}
				onChange={handleChange}
				aria-label="Key"
			>
				{scaleOptions.map(([value, label]) => (
					<MenuItem key={value} value={value}>
						{label}
					</MenuItem>
				))}
			</Select>
		</FormControl>
	);
};

export default ScaleSelector;
