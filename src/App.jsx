import { useState } from 'react';
import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	CardMedia,
	Collapse,
	Container,
	Divider,
	IconButton,
	Paper,
	Stack,
	Typography,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const personalities = [
	{
		id: 1,
		year: 2023,
		fullName: 'June Mar Fajardo',
		title: 'MODERN PBA CENTER',
		subtitle: 'San Miguel Beermen – Dominant MVP Big Man',
		imageUrl: '/June Mar Fajardo.jpg',
		description:
			'June Mar Fajardo continues to be the standard for PBA centers in the 2010s and 2020s. With his size, soft hands, and patience in the post, he anchors San Miguel’s offense and defense while collecting multiple MVPs and championships.',
	},
	{
		id: 2,
		year: 2022,
		fullName: 'Japeth Aguilar',
		title: 'MODERN PBA CENTER',
		subtitle: 'Barangay Ginebra – High-flying Rim Protector',
		imageUrl: '/Japeth Aguilar.jpg',
		description:
			'Japeth Aguilar brings athleticism and shot-blocking to the middle for Barangay Ginebra. His ability to finish lobs, run the floor, and protect the rim makes him one of the most exciting big men of the modern PBA era.',
	},
	{
		id: 3,
		year: 2021,
		fullName: 'Christian Standhardinger',
		title: 'MODERN PBA CENTER',
		subtitle: 'Barangay Ginebra – Physical Two-way Big',
		imageUrl: '/Christian Standhardinger.jpg',
		description:
			'Christian Standhardinger combines strength and hustle, battling inside for rebounds and finishing through contact. His energy, post scoring, and willingness to do the dirty work give Ginebra a relentless interior presence.',
	},
	{
		id: 4,
		year: 2020,
		fullName: 'Poy Erram',
		title: 'MODERN PBA CENTER',
		subtitle: 'TNT Tropang Giga – Defensive Anchor',
		imageUrl: '/Poy Erram.jpg',
		description:
			'Poy Erram is known for his shot blocking, rebounding, and hustle on defense. As TNT’s anchor in the paint, he alters shots, dives for loose balls, and provides toughness that doesn’t always show up on the stat sheet.',
	},
	{
		id: 5,
		year: 2020,
		fullName: 'Raymond Almazan',
		title: 'MODERN PBA CENTER',
		subtitle: 'Meralco Bolts – Mobile Big Man',
		imageUrl: '/Raymond Almazan.jpg',
		description:
			'Raymond Almazan gives Meralco length and mobility at the center spot. He runs the floor, blocks shots, and finishes off pick-and-roll actions, fitting perfectly in the Bolts’ up-tempo and defensive-minded system.',
	},
	{
		id: 6,
		year: 2019,
		fullName: 'Ian Sangalang',
		title: 'MODERN PBA CENTER',
		subtitle: 'Magnolia Hotshots – Crafty Post Scorer',
		imageUrl: '/Ian Sangalang.jpg',
		description:
			'Ian Sangalang relies on footwork and touch around the basket to score against bigger defenders. As Magnolia’s inside option, he provides steady post scoring and rebounding in half-court sets.',
	},
	{
		id: 7,
		year: 2018,
		fullName: 'Moala Tautuaa',
		title: 'MODERN PBA CENTER',
		subtitle: 'San Miguel Beermen – Strong Inside Presence',
		imageUrl: '/Moala Tautuaa.jpg',
		description:
			'Moala Tautuaa uses his strength and motor to carve out space in the paint. He sets hard screens, finishes strong rolls to the rim, and gives San Miguel another physical body to wear down opposing frontlines.',
	},
	{
		id: 8,
		year: 2018,
		fullName: 'Greg Slaughter',
		title: 'MODERN PBA CENTER',
		subtitle: 'Barangay Ginebra – Towering Interior Option',
		imageUrl: '/Greg Slaughter.jpg',
		description:
			'Greg Slaughter provides a classic back-to-the-basket option with his size and reach. When on the floor, he draws double teams, opens up shooters, and remains a formidable shot-blocking presence near the rim.',
	},
	{
		id: 9,
		year: 2017,
		fullName: 'Kelly Williams',
		title: 'MODERN PBA CENTER',
		subtitle: 'TNT Tropang Giga – Veteran Leader in the Paint',
		imageUrl: '/Kelly Williams.jpg',
		description:
			'Kelly Williams brings experience, defense, and leadership to the TNT frontcourt. Even in the later stages of his career, his energy, rebounding, and ability to guard multiple positions help stabilize the team’s interior defense.',
	},
	{
		id: 10,
		year: 2016,
		fullName: 'Yousef Taha',
		title: 'MODERN PBA CENTER',
		subtitle: 'Blackwater / Magnolia – High-Energy Big',
		imageUrl: '/Yousef Taha.jpg',
		description:
			'Yousef Taha is a high-energy big man who rebounds hard and runs the floor. His physicality, effort on the boards, and willingness to battle inside make him a valuable role-playing center in the modern PBA.',
	},
];

function App() {
	const [index, setIndex] = useState(0);
	const [expanded, setExpanded] = useState(false);
	const person = personalities[index];

	const heading = 'Modern PBA Centers (2010s–2020s)';
	const identification = {
		fullName: 'Micole Justine R. David',
		subject: 'Software Development',
		section: 'BSIT-3A',
	};

	const handleNext = () => {
		setIndex((prev) => (prev + 1) % personalities.length);
		setExpanded(false);
	};

	const handleBack = () => {
		setIndex((prev) => (prev === 0 ? personalities.length - 1 : prev - 1));
		setExpanded(false);
	};

	return (
		<Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 } }}>
			<Stack spacing={2}>
				<Box>
					<Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
						{heading}
					</Typography>
					<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
						Showing {person.title} winners • {person.subtitle}
					</Typography>
				</Box>

				<Paper variant="outlined" sx={{ p: 2 }}>
					<Box
						sx={{
							display: 'grid',
							gridTemplateColumns: { xs: '1fr', sm: '160px 1fr' },
							columnGap: 2,
							rowGap: 0.5,
						}}
					>
						<Typography variant="body2" color="text.secondary">
							Full Name
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.fullName}
						</Typography>
						<Typography variant="body2" color="text.secondary">
							Subject
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.subject}
						</Typography>
						<Typography variant="body2" color="text.secondary">
							Section
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.section}
						</Typography>
					</Box>
				</Paper>

				<Card variant="outlined" sx={{ overflow: 'hidden' }}>
					<CardMedia
						component="img"
						image={person.imageUrl}
						alt={person.fullName}
						sx={{
							height: { xs: 360, sm: 520 },
							objectFit: 'contain',
							bgcolor: 'background.default',
						}}
					/>
					<CardContent>
						<Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
							{person.fullName}{' '}
							<Box component="span" sx={{ color: 'text.secondary', fontWeight: 700 }}>
								({person.year})
							</Box>
						</Typography>
						<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
							{index + 1} of {personalities.length} • {person.subtitle}
						</Typography>
					</CardContent>

					<CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: 'space-between' }}>
						<Box sx={{ display: 'flex', gap: 1 }}>
							<IconButton aria-label="Previous" onClick={handleBack}>
								<ArrowBackRoundedIcon />
							</IconButton>
							<IconButton aria-label="Next" onClick={handleNext}>
								<ArrowForwardRoundedIcon />
							</IconButton>
						</Box>
						<Button
							variant="contained"
							onClick={() => setExpanded((prev) => !prev)}
							sx={{ textTransform: 'none', fontWeight: 700 }}
						>
							{expanded ? 'Read less' : 'Read more'}
						</Button>
					</CardActions>

					<Collapse in={expanded} timeout="auto" unmountOnExit>
						<Divider />
						<CardContent>
							<Typography variant="body2" sx={{ lineHeight: 1.6, textAlign: 'justify' }}>
								{person.description}
							</Typography>
						</CardContent>
					</Collapse>
				</Card>
			</Stack>
		</Container>
	);
}

export default App;
