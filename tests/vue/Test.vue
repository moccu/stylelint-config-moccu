<script setup>
const color = '#ffffff';
</script>

<template>
	<button class="button"><slot /></button>
</template>

<style scoped>
@reference '../app.css';

.button {
	@apply px-4 py-2;

	margin: --spacing(4);
	color: v-bind(color);
	background-color: v-bind('props.background');

	&:hover:deep(> svg) {
		@apply text-black;
	}

	:slotted(span) {
		@apply font-bold;
	}

	@variant md {
		@apply px-6;
	}
}

:global(.no-js) {
	display: none;
}
</style>

<style module>
.base {
	color: black;
}

.link {
	composes: base;
}

:export {
	primary: black;
}
</style>
