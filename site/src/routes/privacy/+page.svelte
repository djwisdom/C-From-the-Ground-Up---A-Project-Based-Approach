<script lang="ts">
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { GITHUB_URL } from '#lib/site.js';
</script>

<PageMeta
	title="Privacy"
	description="How this browser saves your course progress and what our web server logs."
/>

<div class="mx-auto max-w-prose px-4 py-12 sm:px-6">
	<h1 class="text-title font-bold">Privacy</h1>
	<div class="prose mt-8">
		<p>C From The Ground Up has no accounts, ads, analytics or tracking cookies.</p>
		<h2 id="without-an-account">What your browser saves</h2>
		<p>
			This browser remembers your theme, your operating system tab, the lessons you completed and
			when, and the last lesson you viewed and when. Your progress stays in this browser on this
			device. The course does not send it to our server or sync it across devices. Clearing this
			site's data removes your progress and preferences. We cannot restore them.
		</p>
		<h2 id="where">Web server logs</h2>
		<p>
			To diagnose errors and keep the site running, our server logs connection details such as your
			IP address, the time of the request and the response status. We omit the request path and
			query string, request headers and response headers from access logs.
		</p>
		<h2 id="your-choices">Search and external tools</h2>
		<p>
			Search runs in your browser using a downloaded index. If you choose “Try it online”, your
			browser sends the lesson source and compiler settings to
			<a href="https://godbolt.org">Compiler Explorer</a> to open the example there. You can also download
			the files and run them locally.
		</p>

		<h2 id="contact">Questions</h2>
		<p>
			Open an issue in the <a href="{GITHUB_URL}/issues">GitHub repository</a>. This policy changes
			only with the site's source code, so its history is public there too.
		</p>
	</div>
</div>
