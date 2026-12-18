import type { Tag } from '@tryghost/content-api';

// Ghost uses white tags for the public category and red tags for secondary topics.
export function articleTopics(tags: Tag[] = []) {
	const visible = tags.filter((tag) => tag.visibility === 'public' && tag.name?.trim());
	const categories = visible.filter((tag) => tag.accent_color?.toLowerCase() === '#ffffff');
	if (!categories.length) return null;

	return {
		categories: categories.map(({ name }, index) => ({ name: name!, is_primary: index === 0 })),
		tags: visible
			.filter((tag) => tag.accent_color?.toLowerCase() === '#ff0000')
			.map(({ name }) => ({ name: name! }))
	};
}
