import { createTheme, styled, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import ReactGA from "react-ga4";
import Header from "./Components/Header";
import Main from "./Components/Main";
import Progression from "./Components/Progression";
import { GlobalContext } from "./Components/Context";
import Fade from "./Components/Fade";

const theme = createTheme({
	palette: {
		mode: "dark",
	},
	typography: {
		fontFamily: "'Montserrat', 'Fira Sans', sans-serif",
		h1: {
			fontFamily: "Montserrat",
			fontWeight: "bold",
			fontSize: "3rem",
			"@media (max-width:1277px)": {
				fontSize: "2rem",
			},
		},
		h2: {
			fontFamily: "Fira Sans",
			fontWeight: "bold",
			fontSize: "8rem",
			"@media (max-width:650px)": {
				fontSize: "4rem",
			},
		},
		body1: {
			fontFamily: "Montserrat",
		},
	},
});

const ContainerDiv = styled("div")`
	box-sizing: border-box;
	border: 2px solid rgba(255, 255, 255, 0.5);
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	padding: 2em 0;
	margin: auto;
	width: min(1200px, 92vw);

	@media (max-width: 480px) {
		border: none;
		padding: 0;
		width: 100%;
	}
`;

const AppContainer = styled("div")`
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 100vh;
	max-width: 100vw;
	@media (max-width: 480px) {
		align-items: flex-start;
	}
`;

ReactGA.initialize("G-7N50LGCT09");
ReactGA.send({
	hitType: "pageview",
	page: window.location.pathname + window.location.search,
});

const App = () => {
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<GlobalContext>
				<AppContainer>
					<Fade duration={6000}>
						<ContainerDiv>
							<Fade up duration={2000}>
								<Header />
							</Fade>
							<Fade delay={1000} duration={2000}>
								<Main />
							</Fade>
							<Fade delay={2000} duration={2000}>
								<Progression />
							</Fade>
						</ContainerDiv>
					</Fade>
				</AppContainer>
			</GlobalContext>
		</ThemeProvider>
	);
};

export default App;
