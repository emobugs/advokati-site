import React from "react";
import { motion } from "motion/react";

const testimonials = [
	{
		text: "Потърсих помощ за регистрация на фирма във Варна и получих изключително професионално съдействие. Адвокатите подготвиха всички документи точно и навреме, обясниха подробно целия процес и се погрижиха регистрацията да мине без забавяне. Отлична организация, компетентност и внимание към клиента. Препоръчвам за всеки, който търси адвокат във Варна за учредяване и регистрация на дружество.",
		image: "https://randomuser.me/api/portraits/men/32.jpg",
		name: "Георги Петров",
	},
	{
		text: "Прекрасни адвокати във Варна! Работят професионално, организирано и с истинска грижа за клиента. Получих точни правни насоки и съдействие във всеки етап от делото. И двете показаха отлична координация, коректност и силна ангажираност към случая. Екип, на който можеш напълно да разчиташ – препоръчвам с доверие!",
		image: "https://randomuser.me/api/portraits/women/44.jpg",
		name: "Ина",
	},
	{
		text: "Ползвах услугите на кантората при покупка на апартамент във Варна и останах изключително доволен. Адвокатите показаха висока компетентност, провериха всички документи и ми спестиха потенциални проблеми с имота. Всичко беше обяснено ясно и разбираемо, а комуникацията беше бърза и точна. Отлични специалисти, на които може да се има пълно доверие при сделки с недвижими имоти.",
		image: "https://randomuser.me/api/portraits/men/67.jpg",
		name: "Живко Кирански",
	},
	{
		text: "Изключително съм доволна от професионализма и вниманието към детайла при продажба на имот. Екипът реагира бързо, обясни ми всяка стъпка от процеса и се погрижи всичко да бъде законово защитено и без излишни рискове. Благодарение на тях сделката мина спокойно и без изненади. Отлична комуникация, компетентност и сигурност – препоръчвам на всеки, който търси надежден адвокат във Варна за покупка или продажба на недвижим имот.",
		image: "https://randomuser.me/api/portraits/women/21.jpg",
		name: "Миглена Георгиева",
	},
	{
		text: "Моят личен опит - Изключително коректно и професионално отношение при регистрация на фирма във Варна. Адвокатите подготвиха всички документи, обясниха ми стъпките, и регистрацията беше извършена за броени дни. Работят бързо, точно и с внимание към клиента. Определено ми харесва, когато заявя какво искам, получа ясни разяснения за различните варианти, и накрая се случи очакваният резултат. Горещо препоръчвам на всеки, който започва бизнес.",
		image: "https://randomuser.me/api/portraits/men/11.jpg",
		name: "Велин Лунгов",
	},
	{
		text: "Изключителен професионализъм при водене на дело за неоснователно обогатяване. Адвокатите подходиха с внимание и яснота, защитавайки интересите ми през цялото време. Препоръчвам услугите им на всеки, който има нужда от адвокат във Варна.",
		image: "https://randomuser.me/api/portraits/men/57.jpg",
		name: "Красимир Петров",
	},
	{
		text: "Работим с Y&A вече 5 години за правното обслужване на нашата верига магазини. Компетентни, отговорни и винаги достъпни. Не бихме потърсили друга кантона.",
		image: "https://randomuser.me/api/portraits/men/88.jpg",
		name: "Красимир Недев",
	},
	{
		text: "Благодаря на адвокат Ангелова и адвокат Йовчева за професионализма, търпението и личното отношение. В сложна и напрегната ситуация получих ясни обяснения, реалистични очаквания и силна правна подкрепа. Чувствах се защитен и спокоен през целия процес.",
		image: "https://randomuser.me/api/portraits/men/31.jpg",
		name: "Драгомир Стойчев",
	},
	{
		text: "Много добри адвокати – компетентни, отзивчиви и работят изключително професионално. Помогнаха ми по изпълнително дело и ми обясниха всичко ясно и навреме. Благодарение на тях постигнахме отличен резултат. Препоръчвам с увереност!",
		image: "https://randomuser.me/api/portraits/men/51.jpg",
		name: "Зорница Цекова",
	},
];

const TestimonialsColumn = ({
	testimonials: items,
	duration = 15,
	className = "",
}: {
	testimonials: typeof testimonials;
	duration?: number;
	className?: string;
}) => (
	<div className={`overflow-hidden ${className}`}>
		<motion.div
			animate={{ translateY: "-50%" }}
			transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
			className="flex flex-col gap-4 pb-4"
		>
			{[...Array(2)].fill(0).map((_, index) => (
				<React.Fragment key={index}>
					{items.map(({ text, image, name }, i) => (
						<div
							key={i}
							className="p-6 rounded-2xl border border-[#e8e0d0] shadow-md max-w-xs w-full bg-white"
						>
							{/* Quote mark */}
							<div className="text-[#812c30] text-3xl font-serif leading-none mb-3">
								"
							</div>
							<p className="text-gray-600 text-sm leading-relaxed mb-4">{text}</p>
							<div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
								<img
									width={40}
									height={40}
									src={image}
									alt={name}
									className="h-10 w-10 rounded-full object-cover"
								/>
								<div>
									<div className="font-semibold text-[#1a1a1a] text-sm">
										{name}
									</div>
								</div>
							</div>
						</div>
					))}
				</React.Fragment>
			))}
		</motion.div>
	</div>
);

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
	return (
		<section id="testimonials" className="py-24 bg-[#f8f5f0]">
			<div className="max-w-7xl mx-auto px-6">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
					viewport={{ once: true }}
					className="text-center mb-16"
				>
					<div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
						НАЙ–ПОКАЗАТЕЛНИТЕ
					</div>
					<h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-wide uppercase mb-4">
						МНЕНИЯ
					</h2>
					<div className="w-16 h-0.5 bg-[#812c30] mx-auto mb-6" />
					<p className="text-gray-500 max-w-xl mx-auto">
						Вижте какво казват нашите клиенти за работата с нас.
					</p>
				</motion.div>

				<div className="flex justify-center gap-4 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[700px] overflow-hidden">
					<TestimonialsColumn testimonials={firstColumn} duration={18} />
					<TestimonialsColumn
						testimonials={secondColumn}
						className="hidden md:block"
						duration={22}
					/>
					<TestimonialsColumn
						testimonials={thirdColumn}
						className="hidden lg:block"
						duration={20}
					/>
				</div>
			</div>
		</section>
	);
}
