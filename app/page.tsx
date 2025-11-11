import { Hero } from '@/components/Hero';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { Section } from '@/components/ui/Section';
import { StepCard } from '@/components/ui/StepCard';
import { CtaBanner } from '@/components/CtaBanner';
import Link from 'next/link';

export default function HomePage() {
	return (
		<>
			<Hero />

			<Section
				title="Por que usar a Radiante?"
				subtitle="Ferramentas feitas para treinar melhor, mais rápido e sem fricção."
				className="mt-16"
			>
				<div className="grid gap-6 md:grid-cols-3">
					<FeatureCard
						title="Matchmaking de scrims"
						description="Filtre por rank e região, encontre line compatível e agende o horário perfeito."
						delay={0}
						icon={<span className="badge">Scrims</span>}
					/>
					<FeatureCard
						title="Táticas e setups"
						description="Conteúdo prático e direto: setups, execs e pós-plant para mapas do meta."
						delay={0.1}
						icon={<span className="badge">Táticas</span>}
					/>
					<FeatureCard
						title="Comunidade ativa"
						description="Entre no Discord, forme times e evolua com quem também quer subir de elo."
						delay={0.2}
						icon={<span className="badge">Discord</span>}
					/>
				</div>
			</Section>

			<Section
				title="Como funciona"
				subtitle="Em minutos você marca um treino e parte para o jogo."
				className="mt-8"
			>
				<div className="grid gap-6 md:grid-cols-3">
					<StepCard step={1} title="Crie sua scrim" description="Defina rank alvo, região, horário e observações." />
					<StepCard step={2} title="Combine no Discord" description="Entre em contato com o time adversário e confirme regras." delay={0.05} />
					<StepCard step={3} title="Jogue e evolua" description="Teste táticas do blog e ajuste execuções em conjunto." delay={0.1} />
				</div>
				<div className="mt-6">
					<Link href="/scrims" className="btn-primary">Começar agora</Link>
				</div>
			</Section>

			<CtaBanner />
		</>
	);
}


