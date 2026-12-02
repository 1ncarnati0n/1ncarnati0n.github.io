import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: {
		// Tailscale로 다른 기기에서 보기: 모든 인터페이스에서 받고 MagicDNS 이름(*.ts.net)을 허용한다
		host: true,
		allowedHosts: ['.ts.net'],
	},
});
