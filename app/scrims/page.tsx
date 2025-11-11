import ScrimsBoard from '@/components/scrims/ScrimsBoard';
import { Section } from '@/components/ui/Section';

export default function ScrimsPage() {
	return (
		<Section title="Scrims" subtitle="Crie e encontre scrims por rank e região." className="py-12">
			<ScrimsBoard />
		</Section>
	);
}


