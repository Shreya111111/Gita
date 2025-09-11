<script>
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<div class="chapter-layout">
  <Header />
  <div class="hero-banner" />
  <main>
    <slot />
  </main>
  <Footer />
</div>

<style>
  .chapter-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
  }
</style>