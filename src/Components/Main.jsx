import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import Description from "./Description";
import Fade from "./Fade";
import Piano from "./Piano";
import Selector from "./Selector";

const Container = styled("div")`
	width: 90%;
	min-width: 90%;
	margin: 0 auto;
	padding: 3em 0;
`;

const Main = () => {
	return (
		<Container>
			<Box
				sx={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: { xs: "center", lg: "flex-start" },
					flexDirection: { xs: "column", lg: "row" },
				}}
			>
				<Box sx={{ mr: { lg: "2em" }, mb: { xs: "2em", lg: "0" } }}>
					<Piano />
				</Box>
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						justifyContent: { xs: "center", md: "space-around" },
						alignItems: { xs: "center" },
						width: "100%",
					}}
				>
					<Selector />
					<Fade>
						<Description />
					</Fade>
				</Box>
			</Box>
		</Container>
	);
};

export default Main;
