// Vercel Routing Middleware — password gate for the portfolio viewer and its media.
//
// The password lives only in Vercel (Settings → Environment Variables → PORTFOLIO_PASSWORD).
// On success the visitor gets an HttpOnly cookie holding an HMAC of the password, so
// changing the password in Vercel (and redeploying) logs everyone out.
// Without PORTFOLIO_PASSWORD the portfolio stays closed (fail closed).
import { next } from '@vercel/functions/middleware';

export const config = {
	matcher: ['/portfolio/view', '/portfolio/view/', '/portfolio/unlock', '/deck/:path*'],
};

const COOKIE = 'pf_access';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const enc = new TextEncoder();

async function tokenFor(password) {
	const key = await crypto.subtle.importKey('raw', enc.encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode('maxbentho-portfolio-v1')));
	return btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function safeEqual(a, b) {
	if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

function readCookie(request, name) {
	const header = request.headers.get('cookie') || '';
	for (const part of header.split(';')) {
		const i = part.indexOf('=');
		if (i > -1 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
	}
	return null;
}

const redirect = (location, headers = {}) =>
	new Response(null, { status: 303, headers: { Location: location, 'Cache-Control': 'no-store', ...headers } });

export default async function middleware(request) {
	const url = new URL(request.url);
	const password = process.env.PORTFOLIO_PASSWORD;

	if (!password) {
		return new Response('The portfolio is not available right now.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
	}
	const expected = await tokenFor(password);

	// Password form on /portfolio posts here
	if (url.pathname === '/portfolio/unlock') {
		if (request.method !== 'POST') return redirect('/portfolio');
		let given = '';
		try {
			given = String((await request.formData()).get('password') ?? '');
		} catch {}
		if (given && safeEqual(await tokenFor(given), expected)) {
			const secure = url.protocol === 'https:' ? '; Secure' : '';
			const headers = new Headers({ Location: '/portfolio/view', 'Cache-Control': 'no-store' });
			headers.append('Set-Cookie', `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${secure}`);
			// Non-secret flag so the gate page can show "Continue" instead of the form
			headers.append('Set-Cookie', `pf_ok=1; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`);
			return new Response(null, { status: 303, headers });
		}
		await new Promise((r) => setTimeout(r, 600)); // slow down guessing
		return redirect('/portfolio?denied=1#access');
	}

	if (safeEqual(readCookie(request, COOKIE), expected)) return next();

	if (url.pathname.startsWith('/deck/')) {
		return new Response('Unauthorized', { status: 401, headers: { 'Cache-Control': 'no-store' } });
	}
	// No valid access (e.g. the password changed): drop the "already unlocked" flag too,
	// otherwise the gate page keeps showing "Continue" instead of the password field.
	return redirect('/portfolio', { 'Set-Cookie': 'pf_ok=; Path=/; Max-Age=0; SameSite=Lax' });
}
