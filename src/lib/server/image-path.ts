const safeSegment = /^[a-zA-Z0-9._~-]+$/;
const imageExtension = /\.[a-zA-Z0-9]{2,10}$/;

export function isSafeImagePath(path: string | undefined): path is string {
	if (!path || path.length > 1024 || path.startsWith('/') || path.endsWith('/')) return false;

	const segments = path.split('/');
	const filename = segments.at(-1) ?? '';

	return (
		imageExtension.test(filename) &&
		segments.every(
			(segment) =>
				segment.length > 0 && segment !== '.' && segment !== '..' && safeSegment.test(segment)
		)
	);
}
