import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { getAllPostsMeta, getPostBySlug } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';

export const dynamic = 'force-static';
export const generateStaticParams = async () =>
	getAllPostsMeta().map((post) => ({ slug: post.slug }));

export default function PostPage({ params }: { params: { slug: string } }) {
	const post = getPostBySlug(params.slug);
	if (!post) notFound();

	return (
		<section className="container-radiante py-12">
			<div className="max-w-3xl mx-auto">
				<div className="mb-4">
					<Link href="/blog" className="btn-ghost text-sm">← Voltar</Link>
				</div>
				<article className="prose prose-invert card hud max-w-none">
					<p className="text-xs text-white/50">
						{format(new Date(post.date), 'd MMM yyyy', { locale: ptBR })}
					</p>
					<h1 className="!mb-3">{post.title}</h1>
					<p className="text-white/70 !mt-0">{post.excerpt}</p>
					<div className="h-px my-6 bg-white/10" />
					<MDXRemote source={post.content} />
				</article>
			</div>
		</section>
	);
}


