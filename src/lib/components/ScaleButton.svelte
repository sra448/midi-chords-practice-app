<script lang="ts">
	import { Scale } from 'tonal';
	import FancyButton from '$lib/ui/FancyButton.svelte';
	import { HUE_BY_NOTE } from '$lib/utils/noteHelpers';

	type Props = {
		name: `${string} ${string}`;
		size?: 'small' | 'medium';
		tonicOnly?: boolean;
		onClick: () => void;
	};

	const { name, size = 'small', tonicOnly, onClick }: Props = $props();

	const [tonic, third] = $derived([1, 3].map(Scale.degrees(name)));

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
	secondHue={HUE_BY_NOTE[third]}
	fadeTop={name.includes('minor')}
	onclick={() => {
		onClick();
	}}
/>
