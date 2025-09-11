import App from './App.svelte';

const target = document.getElementById('app');

if (!target) {
    throw new Error('Could not find element with id "app"');
}

const app = new App({
    target,
    props: {
        // You can add initial props here if needed
    }
});

export default app;