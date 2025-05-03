<script lang="ts">
	type Props = {
		text: string;
		size?: 'small' | 'medium';
		hue?: number;
		fadeTop?: boolean;
		secondHue?: number;
		onclick?: () => void;
	};

	const {
		text,
		hue = 80,
		secondHue,
		fadeTop = false,
		size = 'medium',
		onclick
	}: Props = $props();
</script>

<div>
	<button
		class="pushable size-{size}"
		class:fade-top={fadeTop}
		{onclick}
		style="--hue: {hue}; --second-hue: {secondHue ?? hue};"
	>
		<span class="shadow"></span>
		<span class="edge"></span>
		<span class="front">
			<span class="label">{text}</span>
		</span>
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
		min-width: 64px;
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
			305deg,
			oklch(79% 20% var(--second-hue)),
			oklch(79% 16% var(--hue)) 60%
		);
	}

	.fade-top .edge {
		background: linear-gradient(
			115deg,
			oklch(79% 16% var(--second-hue)),
			oklch(79% 20% var(--hue)) 60%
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
			305deg,
			oklch(92% 20% var(--second-hue)),
			oklch(93% 16% var(--hue)) 60%
		);

		will-change: transform;
		transform: translateY(-6px);
		transition: transform 600ms cubic-bezier(0.3, 0.7, 0.4, 1);
	}

	.fade-top .front {
		background: linear-gradient(
			115deg,
			oklch(92% 16% var(--second-hue)),
			oklch(93% 20% var(--hue)) 60%
		);
	}

	.size-small .front {
		font-size: 1.5rem;
		padding: 0.75rem 1rem;
		font-weight: 500;
		border-radius: 8px;
		transform: translateY(-4px);
	}

	.label {
		background: linear-gradient(
			305deg,
			oklch(68% 30% var(--second-hue)),
			oklch(68% 20% var(--hue)) 60%
		);
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.fade-top .label {
		background: linear-gradient(
			115deg,
			oklch(68% 20% var(--second-hue)),
			oklch(68% 30% var(--hue)) 60%
		);
		background-clip: text;
		-webkit-text-fill-color: transparent;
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
