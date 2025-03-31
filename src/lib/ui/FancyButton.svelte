<script lang="ts">
	type Props = {
		text: string;
		size?: 'small' | 'medium';
		hue?: number;
		secondHue?: number;
		onclick?: () => void;
	};

	const {
		text,
		hue = 80,
		secondHue,
		size = 'medium',
		onclick
	}: Props = $props();
</script>

<div>
	<button
		class="pushable size-{size}"
		{onclick}
		style="--hue: {hue}; --second-hue: {secondHue ?? hue};"
	>
		<span class="shadow"></span>
		<span class="edge"></span>
		<span class="front">{text}</span>
	</button>
</div>

<style>
	.pushable {
		position: relative;
		border: none;
		background: transparent;
		padding: 0;
		cursor: pointer;
		outline-offset: 4px;
		transition: filter 250ms;
		user-select: none;
		min-width: 60px;
	}

	.shadow {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		border-radius: 1rem;
		background: oklch(95% 6% var(--hue));
		will-change: transform;
		transform: translateY(8px);
		transition: transform 600ms cubic-bezier(0.3, 0.7, 0.4, 1);
	}

	.size-small .shadow {
		border-radius: 8px;
		transform: translateY(4px);
	}

	.edge {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		border-radius: 1rem;
		background: linear-gradient(
			to left,
			oklch(82% 20% var(--hue)) 0%,
			oklch(86% 20% var(--hue)) 8%,
			oklch(86% 20% var(--hue)) 92%,
			oklch(82% 20% var(--hue)) 100%
		);
	}

	.size-small .edge {
		border-radius: 8px;
	}

	.front {
		display: block;
		position: relative;
		padding: 1rem 1.5rem;
		border-radius: 1rem;
		font-size: 2rem;
		font-weight: 500;
		color: oklch(70% 20% var(--hue));

		background: oklch(95% 20% var(--hue));
		background: linear-gradient(
			in oklch to right,
			oklch(95% 15% var(--hue)) 0%,
			oklch(95% 15% var(--hue)) 40%,
			oklch(92% 20% var(--second-hue) / 1) 100%
		);
		will-change: transform;
		transform: translateY(-6px);
		transition: transform 600ms cubic-bezier(0.3, 0.7, 0.4, 1);
	}
	.size-small .front {
		font-size: 1.5rem;
		padding: 0.75rem 1rem;
		font-weight: 500;
		border-radius: 8px;
		transform: translateY(-4px);
	}

	.pushable:hover {
		filter: brightness(103%);
	}

	.pushable:hover .front {
		transform: translateY(-6px);
		transition: transform 250ms cubic-bezier(0.3, 0.7, 0.4, 1.5);
	}

	.pushable:active .front {
		transform: translateY(-2px);
		transition: transform 34ms;
	}

	.pushable:hover .shadow {
		transform: translateY(4px);
		transition: transform 250ms cubic-bezier(0.3, 0.7, 0.4, 1.5);
	}

	.pushable:active .shadow {
		transform: translateY(1px);
		transition: transform 34ms;
	}

	.pushable:focus:not(:focus-visible) {
		outline: none;
	}
</style>
