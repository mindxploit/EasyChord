import { Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const TextContainer = styled("div")`
	margin: 0 2em;
	@media (max-width: 480px) {
		display: none;
	}
`;

const Header = () => {
	return (
		<TextContainer>
			<Typography align="center" variant="h1">
				Welcome, let’s pick a key and start playing!
			</Typography>
		</TextContainer>
	);
};

export default Header;
