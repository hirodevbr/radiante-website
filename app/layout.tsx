import type { Metadata } from 'next';
import { Inter, Rajdhani } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-rajdhani' });

export const metadata: Metadata = {
	title: 'Radiante — Valorant e Scrims',
	description: 'Comunidade Radiante: scrims de Valorant, blog e eventos. Junte-se ao Discord!',
	openGraph: {
		title: 'Radiante — Valorant e Scrims',
		description: 'Comunidade Radiante: scrims de Valorant, blog e eventos.',
		url: 'https://discord.gg/radiante',
		siteName: 'Radiante',
		images: [
			{
				url: 'https://images-ext-1.discordapp.net/external/ZnFTw28zhmnfwSd7X_RkloNpNPEks_zKc08ILIJL1iE/%3Fsize%3D4096/https/cdn.discordapp.com/icons/964720877579165708/a_433c7927f61375bfb14a583fb3b273e4.gif',
				width: 300,
				height: 300,
				alt: 'Radiante',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Radiante — Valorant e Scrims',
		description: 'Scrims de Valorant, blog e eventos. Junte-se ao Discord!',
	},
	metadataBase: new URL('https://discord.gg/radiante'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR" className={`${inter.variable} ${rajdhani.variable}`}>
			<body>
				<div className="min-h-dvh flex flex-col">
					<Navbar />
					<main className="flex-1">{children}</main>
					<Footer />
				</div>
			</body>
		</html>
	);
}


