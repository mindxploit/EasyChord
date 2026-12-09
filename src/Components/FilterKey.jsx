import {
	Checkbox,
	FormControl,
	ListItemText,
	MenuItem,
	Select,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { keys, notes } from "../Components/Scales/Scales";
import { ModeContext, ScaleContext } from "./Context";

const FilterKey = () => {
	const [, setScale] = useContext(ScaleContext);
	const [mode] = useContext(ModeContext);
	const [currentNotes, setCurrentNotes] = useState([]);
	const [results, setResults] = useState([]);

	const handleChange = (event) => {
		setCurrentNotes(event.target.value);
	};

	useEffect(() => {
		if (currentNotes.length === 0) {
			setResults([]);
			return;
		}

		const matches = Object.entries(keys[mode])
			.filter(([, scaleNotes]) => currentNotes.every((note) => scaleNotes.includes(note)))
			.map(([root, scaleNotes]) => ({ root, notes: scaleNotes }));

		setResults(matches);
	}, [currentNotes, mode]);

	useEffect(() => {
		if (results.length > 0) {
			setScale(results[0].root);
		}
	}, [results, setScale]);

	return (
		<div style={{ marginTop: 10 }}>
			<FormControl style={{ width: 160 }}>
				<Select
					id="multiple-checkbox-key"
					multiple
					displayEmpty
					aria-label="Filter by note"
					value={currentNotes}
					onChange={handleChange}
					renderValue={(selected) =>
						selected.length === 0 ? (
							<span style={{ opacity: 0.7 }}>Filter by note</span>
						) : (
							selected.join(", ")
						)
					}
				>
					{notes.map((item) => (
						<MenuItem key={item.value} value={item.value}>
							<Checkbox
								checked={currentNotes.indexOf(item.value) > -1}
								slotProps={{ input: { "aria-label": item.note } }}
							/>
							<ListItemText primary={item.note} />
						</MenuItem>
					))}
				</Select>
			</FormControl>
		</div>
	);
};

export default FilterKey;
