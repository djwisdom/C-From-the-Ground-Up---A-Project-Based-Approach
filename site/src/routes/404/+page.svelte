<script lang="ts">
	import ErrorPage from '#lib/components/ErrorPage.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<ErrorPage status={404} />
