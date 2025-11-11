export function Footer() {
	return (
		<footer className="mt-20 border-t border-white/10">
			<div className="container-radiante py-10 grid gap-4 sm:grid-cols-2 items-center">
				<p className="text-sm text-white/60">© {new Date().getFullYear()} Radiante. Comunidade de Valorant.</p>
				<div className="sm:justify-self-end flex items-center gap-3">
					<a href="/scrims" className="btn-ghost text-sm">Scrims</a>
					<a href="/blog" className="btn-ghost text-sm">Blog</a>
					<a href="https://discord.gg/radiante" target="_blank" rel="noreferrer" className="btn-outline text-sm">Discord</a>
				</div>
			</div>
		</footer>
	);
}


