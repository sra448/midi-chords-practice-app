<script lang="ts">
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import { HUE_BY_NOTE } from '$lib/utils/noteHelpers';

	type Props = {
		name: `${string} ${string}`;
		size: 'small' | 'medium';
		tonicOnly?: boolean;
		onClick: () => void;
	};

	const { name, size = 'small', tonicOnly, onClick }: Props = $props();

	const tonic = $derived(name.split(' ')?.[0]);
	const label = $derived(
		name.includes('minor')
			? (tonicOnly ? tonic : name).toLowerCase()
			: tonicOnly
				? tonic
				: name
	);
</script>

<FancyButton
	text={label}
	{size}
	hue={HUE_BY_NOTE[tonic]}
	secondHue={HUE_BY_NOTE[tonic] + 7 * 150}
	onclick={() => {
		onClick();
	}}
/>
