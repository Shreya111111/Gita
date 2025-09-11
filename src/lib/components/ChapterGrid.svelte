<script>
  import { goto } from '$app/navigation';
  import { assets } from '$app/paths';
  
  const chapters = Array.from({ length: 18 }, (_, i) => i + 1);

  function navigateToChapter(chapterNum) {
    goto(`/chapter/${chapterNum}`);
  }
</script>

<section>
  <h1 class="gita-title">GITA CHAPTERS</h1>
  
  <div class="chapters-grid">
    {#each chapters as chapter}
      <div 
        class="chapter-card"
        on:click={() => navigateToChapter(chapter)}
        on:keydown={(e) => e.key === 'Enter' && navigateToChapter(chapter)}
        tabindex="0"
        role="button"
        aria-label="Navigate to Chapter {chapter}"
      >
        <img src="{assets}/images/chapter-bg.jpg" alt="" class="chapter-img" />
        <span class="chapter-num">{chapter}</span>
        <div class="chapter-overlay">
          <i class="fas fa-book-open"></i>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .gita-title {
    text-align: center;
    color: #a94442;
    margin: 2rem 0;
    font-size: 1.5rem;
    letter-spacing: 2px;
  }

  .chapters-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 2rem;
    margin: 2rem 0;
    justify-items: center;
  }

  .chapter-card {
    width: 120px;
    height: 120px;
    position: relative;
    transform: rotate(45deg);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }

  .chapter-card:hover {
    transform: rotate(45deg) scale(1.05);
    box-shadow: 0 6px 12px rgba(0,0,0,0.2);
  }

  .chapter-card:hover .chapter-overlay {
    opacity: 1;
  }

.chapter-img {
  position: absolute;
  width: 170%;
  height: 180%;
  top: -35%;
  left: -35%;
  transform: rotate(-45deg);
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid #333;
  padding: 5px;
  box-sizing: border-box; /* makes sure padding is inside width/height */
  display: block;
  
}


  .chapter-num {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(-45deg);
    color: white;
    font-size: 2rem;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    z-index: 2;
  }

  .chapter-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(169, 68, 66, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
    transform: rotate(-45deg);
  }

  .chapter-overlay i {
    color: white;
    font-size: 1.5rem;
    transform: rotate(45deg);
  }

  @media (max-width: 768px) {
    .chapters-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
  }

  @media (max-width: 480px) {
    .chapters-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
  }
</style>