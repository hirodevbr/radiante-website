import Link from 'next/link';

export default function NotFound() {
	return (
		<section className="container-radiante py-24 text-center">
			<p className="text-sm text-white/50">Erro 404</p>
			<h1 className="mt-2 section-title">Página não encontrada</h1>
			<p className="mt-2 subtle">Talvez o link tenha mudado ou não exista.</p>
			<div className="mt-6 flex items-center justify-center gap-3">
				<Link href="/" className="btn-primary">Voltar ao início</Link>
				<Link href="/scrims" className="btn-outline">Ver scrims</Link>
			</div>
		</section>
	);
}


