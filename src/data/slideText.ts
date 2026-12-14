// Text column of the portfolio slides (left panel, 728 × 1080 Figma units).
// Edit the copy here: it is rendered as HTML over the slide image, no Figma export needed.
//   label = small grey line at the top · title = line under it
//   paras = paragraphs; an optional label (Challenge / Approach / Result) is shown as "↳ Label : " in grey
//   table = rows at the bottom: [term, value] or [term, value, link]

export type SlidePara = { label?: string; text: string };
export type SlideText = {
	label: string;
	title: string;
	paras: SlidePara[];
	table: ([string, string] | [string, string, string])[];
};

export const slideText: Record<string, SlideText> = {
	'01-about': {
		label: 'ABOUT',
		title: "Senior Product Manager, French and Amsterdam-based, 15+ years building digital products for global brands.",
		paras: [
			{ text: "I own products end to end: from discovery and strategy to roadmap, delivery and adoption. E-commerce platforms, retail apps, AI tools and content platforms used across 50+ markets." },
			{ text: "I start from the user problem and the business goal, then make the calls: what we build, what we don’t, and in what order. I turn ambiguity into a clear product vision, a prioritised roadmap and shipped releases." },
			{ text: "I work at the intersection of design, engineering and business, and measure success in adoption, conversion and revenue, not in deliverables." },
		],
		table: [
			['Based in', 'Amsterdam, the Netherlands'],
			['Experience', '15+ years · product strategy, discovery, e-commerce, platforms'],
			['Clients', 'Audley Travel, Brioni, Chanel, Dr. Martens, Etudes Studio, Hashgraph, Hublot, Koché, Louis Vuitton, Rolex, Suitsupply, Thom Browne, Tudor, Uber, Wajer'],
			['Contact', 'm.bentho@gmail.com', 'mailto:m.bentho@gmail.com'],
		],
	},
	'02-dr-martens': {
		label: "DR. MARTENS",
		title: "Commerce. Craft. Culture. A new global flagship for an icon",
		paras: [
			{ label: "Challenge", text: "Dr. Martens needed one global flagship able to sell at scale across markets while bringing the brand’s craft, archive and community into the shopping journey. As Product Manager, I owned the product scope and the trade-offs between brand ambition, conversion and delivery." },
			{ label: "Approach", text: "I translated the brand and commerce vision into a product strategy and a prioritised roadmap, built around a modular component system. I defined the full purchase funnel (navigation, listings, product pages, bag and checkout), wrote epics, user stories and acceptance criteria, and made scope calls sprint by sprint with design and engineering." },
			{ label: "Result", text: "drmartens.com relaunched in 2026 as a mobile-first, editorial shopping experience, rolled out to 18+ markets. The component library now lets Dr. Martens teams ship new pages and features without rebuilding." },
		],
		table: [
			["Client", "Dr. Martens"],
			["Agency", "Build in Amsterdam"],
			["Scope", "Global e-commerce flagship, roadmap, component system"],
			["Sector", "Footwear & fashion"],
			["Year", "2026"],
		],
	},
	'04-thom-browne': {
		label: "THOM BROWNE",
		title: "Inside the Frame. A product vision for brand, experience and growth",
		paras: [
			{ label: "Challenge", text: "Thom Browne’s e-commerce platform no longer supported its brand ambition or its omnichannel goals. As Product Lead, I led the discovery to define the real problem space and the product strategy before any replatforming decision." },
			{ label: "Approach", text: "I framed discovery around three lenses (business, brand and experience) and ran stakeholder workshops and user interviews to identify goals, personas and gaps across the customer journey. I synthesised the findings into a product strategy map, opportunity areas and success metrics, giving design and engineering a clear, prioritised direction." },
			{ label: "Result", text: "I defined a North Star vision tied to business outcomes, translated into key user journeys, interaction principles and content structure under the concept “Inside the Frame.” The strategy was adopted by the client and became the foundation and business case for a full replatforming programme planned for 2026." },
		],
		table: [
			["Client", "Thom Browne"],
			["Agency", "Period"],
			["Scope", "Discovery, product strategy, experience direction"],
			["Sector", "Luxury fashion"],
			["Year", "2025"],
		],
	},
	'06-wajer': {
		label: "WAJER",
		title: "From Product to Story",
		paras: [
			{ label: "Challenge", text: "After the launch of its new platform, Wajer needed digital products that would turn brand interest into qualified sales leads, in a market where a yacht sells on story, not specs." },
			{ label: "Approach", text: "With Wajer’s CMO, I defined a product roadmap linking campaign, experience and commerce, and prioritised a yacht configurator as the core bet. I scoped it for two users: prospects exploring and personalising a model online, and sales teams using it as a selling tool in client conversations." },
			{ label: "Result", text: "The new experience lifted engagement by 34% and session duration by 17%. The configurator became the base of Wajer’s digital sales journey and the template for how the brand turns storytelling into pipeline." },
		],
		table: [
			["Client", "Wajer Yachts"],
			["Agency", "DotDotDash"],
			["Scope", "Product roadmap, yacht configurator, brand platform"],
			["Sector", "Luxury yachting"],
			["Year", "2025"],
		],
	},
	'08-hashgraph': {
		label: "HASHGRAPH",
		title: "A new platform to drive awareness and partnerships",
		paras: [
			{ label: "Challenge", text: "Hashgraph Group, part of the Hedera ecosystem, had an unclear positioning and no platform able to attract partners and a community. I led the product side of the programme: brand positioning, a new identity and a new web platform, with a cross-functional team of strategy, design and UX." },
			{ label: "Approach", text: "With the CMO, I defined the platform’s goals and target audiences (partners, developers, community) and turned them into scope, priorities and release plan. I chose Framer so marketing could publish without engineering, aligned the board and steering committee on key decisions, and owned the quality bar of everything shipped." },
			{ label: "Result", text: "The platform launched and was endorsed by the Hashgraph board, which led to a follow-up roadmap: rebranding initiatives and new platform features." },
		],
		table: [
			["Client", "Hashgraph Group"],
			["Agency", "DEPT"],
			["Scope", "Brand identity, brand book, Framer platform"],
			["Sector", "Blockchain"],
			["Year", "2024"],
		],
	},
	'10-uber': {
		label: "UBER",
		title: "An AI-powered SaaS tool for copy proofing at scale",
		paras: [
			{ label: "Challenge", text: "Uber’s content teams checked copy across 50+ markets by hand, against tone-of-voice rules spread across spreadsheets that differed by business line. The process was slow, error-prone and impossible to scale." },
			{ label: "Approach", text: "I led the product from zero to launch: user interviews with content teams to map the review workflow and pain points, definition of the MVP, and an early AI proof of concept to de-risk technical feasibility before committing the build. I prioritised the backlog with analysts, designers, developers and AI specialists, and kept Uber stakeholders aligned on the business value at each milestone." },
			{ label: "Result", text: "Piloted in the UK, the tool cut copy review time by half while enforcing Uber’s tone of voice, then rolled out to additional markets worldwide." },
		],
		table: [
			["Client", "Uber"],
			["Agency", "DEPT"],
			["Scope", "AI copy-proofing SaaS, design system, POC"],
			["Sector", "Mobility & delivery"],
			["Year", "2023"],
		],
	},
	'12-rolex': {
		label: "ROLEX",
		title: "A platform for Rolex’s philanthropic initiatives and stories",
		paras: [
			{ label: "Challenge", text: "Rolex had no single destination for its global philanthropic programmes. It needed a platform to raise awareness and host successive campaign launches for years to come, without a rebuild each time." },
			{ label: "Approach", text: "I defined the product vision, user journeys and roadmap, and made the architecture choice with engineering: a React platform with a headless CMS so editorial teams could launch campaigns autonomously, consistent with Rolex.com. I prioritised two signature features to drive engagement: an interactive 3D globe mapping every initiative and a social-style video experience." },
			{ label: "Result", text: "The platform launched to praise from the press and reached a Net Promoter Score of 51. Rolex.org is now the primary hub for all Rolex philanthropic campaigns." },
		],
		table: [
			["Client", "Rolex"],
			["Agency", "Matchbox"],
			["Scope", "Philanthropy platform, React + headless CMS, 3D WebGL globe"],
			["Sector", "Luxury watches"],
			["Year", "2020"],
		],
	},
	'14-tudor': {
		label: "TUDOR",
		title: "An iPad app to drive in-store sales",
		paras: [
			{ label: "Challenge", text: "Tudor’s independent retailers had no shared tool to present the collection and sell in store. The scope was vague and the deadline fixed: Baselworld." },
			{ label: "Approach", text: "I framed the problem with Tudor’s CMO through in-store selling scenarios, then mapped the retailer and customer journeys to define an MVP. I led technology selection with decision matrices, wireframed the core flows (catalogue, product detail, wishlist, watch configurator) and ran delivery in agile sprints to ship on time." },
			{ label: "Result", text: "v1 launched on time for Baselworld. On that result, leadership approved v2 and a worldwide rollout to the retail network." },
		],
		table: [
			["Client", "Tudor"],
			["Agency", "Matchbox"],
			["Scope", "Retail catalog app, roadmap, agile delivery"],
			["Sector", "Luxury watches"],
			["Year", "2020"],
		],
	},
	'16-chanel': {
		label: "CHANEL",
		title: "A global e-commerce platform built to scale",
		paras: [
			{ label: "Challenge", text: "Chanel.com ran on three separate platforms, one per division, each with its own agenda. Project One set out to unify them into a single core platform and deploy it to 50+ markets: a programme of 250+ people across three continents." },
			{ label: "Approach", text: "As Digital Product Owner, I owned the e-services scope of the core platform (online appointment booking, wishlists, live chat). I turned the needs of business stakeholders and local markets into a prioritised backlog and roadmap, arbitrating between global consistency and local requirements. I set up Scrum to scale the team and keep delivery pace as the platform rolled out market by market." },
			{ label: "Result", text: "The core model launched in the US in May 2018, then rolled out across Europe and Asia. Across 50+ markets, the unified platform improved the customer experience, reduced churn by 5% through customer data and added several million euros in online revenue." },
		],
		table: [
			["Client", "Chanel"],
			["Agency", "Freelance"],
			["Scope", "Global e-commerce platform, 50+ markets"],
			["Sector", "Luxury fashion & beauty"],
			["Year", "2018"],
		],
	},
	'18-koche': {
		label: "KOCHÉ",
		title: "A first e-commerce experience led by playful content",
		paras: [
			{ label: "Challenge", text: "Koché, the fashion house founded by Christelle Koché, had no online store. It needed one that would sell while staying true to an identity that blends haute couture and streetwear, aimed at a Gen Z audience." },
			{ label: "Approach", text: "I led discovery with the CEO and creative team to define the product vision, the roadmap and a content-led commerce strategy. I scoped the V1 as an MVP, made the build and partner choices, and owned the release end to end as the brand’s product lead." },
			{ label: "Result", text: "The V1 launched as Koché’s first e-commerce channel, giving the brand direct online sales and a digital flagship true to its Gen Z DNA." },
		],
		table: [
			["Client", "Koché"],
			["Agency", "Freelance"],
			["Scope", "First e-commerce platform, roadmap, content strategy"],
			["Sector", "Fashion"],
			["Year", "2019"],
		],
	},
	'20-soda-wine': {
		label: 'SIDE PROJECT',
		title: 'Natural wine and event curation',
		paras: [
			{ text: "I've always been fascinated about wine, especially the natural wine culture. When I moved to Amsterdam, I decided to start a side business that combines what I love : natural wine, food culture, design, storytelling, and photography." },
			{ text: "It's called Soda Wine, an eShop with few natural wines from French producers and a curator of events. I created Soda Stories, where I interview creatives from Amsterdam, and Super Bingo, a twist of bingo with cool prizes to win, delicious food, nice vibes and of course wine." },
		],
		table: [
			['Client', 'Soda Wine'],
			['Agency', 'Side project'],
			['Scope', 'eShop, Soda Stories, Super Bingo'],
			['Sector', 'Natural wine & events'],
			['Year', '2022'],
		],
	},
	'22-get-in-touch': {
		label: 'GET IN TOUCH',
		title: 'Thanks for your time.',
		paras: [{ text: 'I’m open to Senior Product Manager roles and product leadership missions. Let’s talk about what you’re building.' }],
		table: [
			['Email', 'm.bentho@gmail.com', 'mailto:m.bentho@gmail.com'],
			['Phone', '+31 6 11 44 03 41', 'tel:+31611440341'],
			['LinkedIn', 'linkedin.com/in/maxbentho', 'https://www.linkedin.com/in/maxbentho/'],
			['Instagram', '@maxbentho', 'https://www.instagram.com/maxbentho/'],
			['Website', 'maxbentho.com', 'https://maxbentho.com'],
		],
	},
};
