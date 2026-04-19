import { motion } from "framer-motion";

interface ServiceCardData {
	title: string;
	description: string;
	icon: string;
	color: string;
	rotation: string;
}

const serviceCards: ServiceCardData[] = [
	{
		title: "ТРУДОВО ПРАВО",
		description:
			"Трудовоправни отношения, трудов договор, дисциплинарна и имуществена отговорност на работника или служителя.",
		icon: "⚖️",
		color: "#812c30",
		rotation: "rotate-1",
	},
	{
		title: "ОСИГУРИТЕЛНО ПРАВО",
		description:
			"Социалноосигурителна система: обезщетения при болест, трудова злополука, инвалидност, пенсии и безработица.",
		icon: "🏥",
		color: "#6b2528",
		rotation: "-rotate-1",
	},
	{
		title: "ДАНЪЧНО ПРАВО",
		description:
			"ЗКПО, ЗМДТ, ЗДДФЛ, ДОПК, ЗДДС, международни договори за избягване на двойно данъчно облагане.",
		icon: "📊",
		color: "#812c30",
		rotation: "rotate-1",
	},
	{
		title: "НАСЛЕДСТВЕНО ПРАВО",
		description:
			"Имуществени отношения при смърт на гражданин, завещания и наследяване на имуществото му от трети лица.",
		icon: "📜",
		color: "#6b2528",
		rotation: "-rotate-1",
	},
	{
		title: "СЕМЕЙНО ПРАВО",
		description:
			"Брак, родство, осиновяване, настойничество и попечителство, издръжка, родителски права.",
		icon: "👨‍👩‍👧",
		color: "#812c30",
		rotation: "rotate-1",
	},
	{
		title: "ОБЛИГАЦИОННО ПРАВО",
		description:
			"Договорни отношения, неизпълнение, прихващане, погасителна давност и опрощаване на задължения.",
		icon: "📋",
		color: "#6b2528",
		rotation: "-rotate-1",
	},
	{
		title: "АДМИНИСТРАТИВНО ПРАВО",
		description:
			"Отношения в хода на изпълнителната дейност на държавните органи — обжалване на административни актове.",
		icon: "🏛️",
		color: "#812c30",
		rotation: "rotate-1",
	},
	{
		title: "ПРОЦЕСУАЛНО ПРАВО",
		description:
			"Граждански, административни и наказателни производства — брачни, търговски, обезпечителни, заповедни.",
		icon: "⚡",
		color: "#6b2528",
		rotation: "-rotate-1",
	},
	{
		title: "ГРАЖДАНСКО ПРАВО",
		description:
			"Статут на гражданите и техните организации, гражданство, двойно гражданство и бежански статут.",
		icon: "👤",
		color: "#812c30",
		rotation: "rotate-1",
	},
	{
		title: "ТЪРГОВСКО ПРАВО",
		description:
			"Търговци и търговски дружества — ЕТ, ООД, АД, СД, КД — регистрация, договори, търговски спорове.",
		icon: "🏢",
		color: "#6b2528",
		rotation: "-rotate-1",
	},
	{
		title: "ВЕЩНО ПРАВО",
		description:
			"Имуществени отношения относно собствеността и ползването на конкретни вещи и недвижими имоти.",
		icon: "🏠",
		color: "#812c30",
		rotation: "rotate-1",
	},
];

export default function Services() {
	return (
		<section id="services" className="bg-[#f5f0eb] min-h-screen">
			{/* Section header — sticky while cards scroll past */}
			<div className="sticky top-0 z-1000 bg-[#f5f0eb] md:py-16 py-8 text-center border-b border-[#e0d8d0]">
				<div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
					ТОВА В КОЕТО СМЕ ДОБРИ
				</div>
				<h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-wide uppercase mb-4">
					УСЛУГИ
				</h2>
				<div className="w-16 h-0.5 bg-[#812c30] mx-auto" />
			</div>

			{/* Sticky stacking cards */}
			<div className="flex justify-center px-4 md:px-16 pb-24">
				<div className="grid gap-0 w-full max-w-2xl">
					{serviceCards.slice(0, 3).map((card, i) => (
						<figure
							key={i}
							className="sticky top-24 h-100 grid place-content-center"
							style={{ zIndex: i + 1 }}
						>
							<article
								className={`w-full max-w-xl rounded-2xl p-8 md:p-10 shadow-xl ${card.rotation}`}
								style={{ backgroundColor: card.color }}
							>
								<div className="flex items-start gap-5">
									<div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center text-3xl shrink-0 border border-white/20">
										{card.icon}
									</div>
									<div>
										<h3 className="text-lg md:text-xl font-bold tracking-wider uppercase text-white mb-3">
											{card.title}
										</h3>
										<p className="text-white/80 leading-relaxed text-sm md:text-base">
											{card.description}
										</p>
									</div>
								</div>
								<div className="mt-6 pt-5 border-t border-white/20 flex items-center justify-between">
									<span className="text-white/50 text-xs tracking-widest uppercase">
										Y&A Law Firm
									</span>
									<a
										href="#contacts"
										onClick={(e) => {
											e.preventDefault();
											document
												.querySelector("#contacts")
												?.scrollIntoView({ behavior: "smooth" });
										}}
										className="text-xs text-white border border-white/40 px-4 py-1.5 rounded-full hover:bg-white hover:text-[#812c30] transition-colors duration-300 tracking-wider uppercase"
									>
										Консултация →
									</a>
								</div>
							</article>
						</figure>
					))}
				</div>

				{/* Right sticky panel */}
				<div className="hidden lg:block sticky top-24 h-screen place-content-center ml-16">
					<div className="max-w-xs">
						<p className="text-[#812c30] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
							ПРАВНИ ПРАКТИКИ
						</p>
						<h3 className="text-3xl font-bold text-[#1a1a1a] uppercase tracking-wide leading-tight mb-6">
							ПЪЛНО ПРАВНО ОБСЛУЖВАНЕ
						</h3>
						<p className="text-gray-500 text-sm leading-relaxed mb-8">
							Адвокатска кантора Йовчева и Ангелова предлага консултации и процесуално
							представителство в широк спектър от правни области.
						</p>
						<a
							href="#booking"
							onClick={(e) => {
								e.preventDefault();
								document
									.querySelector("#booking")
									?.scrollIntoView({ behavior: "smooth" });
							}}
							className="inline-block px-6 py-3 bg-[#812c30] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#9e3539] transition-colors duration-300"
						>
							ЗАПАЗЕТЕ ЧАС
						</a>
					</div>
				</div>
			</div>
			{/* "See all" CTA — appears cleanly after cards scroll past */}
			<div className="py-14 text-center bg-[#f5f0eb]">
				<p className="text-[#1a1a1a]/40 text-xs tracking-[0.3em] uppercase mb-5">
					Предлагаме още 8 правни области
				</p>
				<a
					href="#contacts"
					onClick={(e) => {
						e.preventDefault();
						document.querySelector("#contacts")?.scrollIntoView({ behavior: "smooth" });
					}}
					className="inline-flex items-center gap-3 px-10 py-3.5 border-2 border-[#812c30] text-[#812c30] font-bold tracking-widest uppercase text-xs hover:bg-[#812c30] hover:text-white transition-colors duration-300"
				>
					ВИЖТЕ ВСИЧКИ УСЛУГИ
					<span className="text-base leading-none">→</span>
				</a>
			</div>

			{/* Featured flagship cards */}
			<div className="bg-white py-20">
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center mb-12">
						<p className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
							ВОДЕЩИ ПРАКТИКИ
						</p>
						<h3 className="text-3xl font-bold text-[#1a1a1a] uppercase tracking-wide">
							СПЕЦИАЛИЗАЦИИ
						</h3>
						<div className="w-12 h-0.5 bg-[#812c30] mx-auto mt-4" />
					</div>
					<div className="grid md:grid-cols-3 gap-6">
						{[
							{
								title: "КОРПОРАТИВНО ПРАВО",
								img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
								desc: "Пълно правно обслужване на търговски дружества.",
							},
							{
								title: "СЕМЕЙНО ПРАВО",
								img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
								desc: "Защита на семейните Ви права и интереси.",
							},
							{
								title: "ИНВЕСТИЦИОННО ПРАВО",
								img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop",
								desc: "Правна подкрепа за инвеститори в България.",
							},
						].map((card, i) => (
							<motion.div
								key={i}
								initial={{ y: 50, opacity: 0 }}
								whileInView={{ y: 0, opacity: 1 }}
								viewport={{ once: true, margin: "-60px" }}
								transition={{
									duration: 0.65,
									ease: [0.22, 1, 0.36, 1],
									delay: i * 0.12,
								}}
								className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer"
							>
								<div
									className="h-56 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
									style={{ backgroundImage: `url(${card.img})` }}
								/>
								<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
								<div className="absolute inset-0 bg-[#812c30]/0 group-hover:bg-[#812c30]/20 transition-colors duration-300" />
								<div className="absolute bottom-0 left-0 right-0 p-6">
									<h3 className="text-white font-bold tracking-wider uppercase text-sm mb-1">
										{card.title}
									</h3>
									<p className="text-white/70 text-xs">{card.desc}</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
