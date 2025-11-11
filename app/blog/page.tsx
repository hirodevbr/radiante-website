import Link from 'next/link';
import { getAllPostsMeta } from '@/lib/posts';
import { compareDesc, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Section } from '@/components/ui/Section';

export const dynamic = 'force-static';

export default function BlogPage() {
	const posts = getAllPostsMeta().sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

	return (
		<Section title="Blog" subtitle="Táticas, notícias e análises de Valorant da comunidade Radiante." className="py-12">

			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-10">
				{posts.map((post) => (
					<Link
						key={post.slug}
						href={`/blog/${post.slug}`}
						className="group card hud hover:bg-white/10 transition"
					>
						<p className="text-xs text-white/50">
							{format(new Date(post.date), 'd MMM yyyy', { locale: ptBR })}
						</p>
						<h3 className="mt-2 font-semibold text-white group-hover:text-white/90">
							{post.title}
						</h3>
						<p className="mt-2 subtle">{post.excerpt}</p>
						{post.tags?.length ? (
							<div className="mt-4 flex gap-2 flex-wrap">
								{post.tags.map((t: string) => (
									<span key={t} className="badge">
										{t}
									</span>
								))}
							</div>
						) : null}
					</Link>
				))}
			</div>
		</Section>
	);
}


