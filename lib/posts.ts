import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'posts');

export type PostMeta = {
	slug: string;
	title: string;
	date: string;
	excerpt: string;
	tags?: string[];
};

export function getAllPostsMeta(): PostMeta[] {
	if (!fs.existsSync(CONTENT_DIR)) return [];
	const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.mdx'));
	return files.map((file) => {
		const slug = file.replace(/\\.mdx$/, '');
		const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf-8');
		const { data } = matter(raw);
		return {
			slug,
			title: data.title ?? slug,
			date: data.date ?? new Date().toISOString(),
			excerpt: data.excerpt ?? '',
			tags: data.tags ?? [],
		};
	});
}

export function getPostBySlug(slug: string): (PostMeta & { content: string }) | null {
	const file = path.join(CONTENT_DIR, `${slug}.mdx`);
	if (!fs.existsSync(file)) return null;
	const raw = fs.readFileSync(file, 'utf-8');
	const { data, content } = matter(raw);
	return {
		slug,
		title: data.title ?? slug,
		date: data.date ?? new Date().toISOString(),
		excerpt: data.excerpt ?? '',
		tags: data.tags ?? [],
		content,
	};
}


