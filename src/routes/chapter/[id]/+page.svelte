<script>
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  const chapterNumber = $page.params.id;

  const verseData = {
    1: { totalVerses: 47, title: "Arjuna Viṣāda Yoga" },
    2: { totalVerses: 72, title: "Sāṅkhya Yoga" },
    // Add more chapters here
  };

  const currentChapter = verseData[chapterNumber] || { totalVerses: 47, title: "" };

  let selectedVerse = null; // track which verse is opened
  let verseContent = ""; // placeholder for verse text

  // You can replace with real data
  const dummyVerses = {
    1: {
      1: "Dhritarashtra said: O Sanjaya, assembled in Kurukshetra. The Blessed Lord replied, 2.11 ‘You grieve for those for whom no grief is due and yet you sound wise. But the wise grieve neither for the living nor the dead. 2.12 Indeed, there was never a time when I did not exist, nor you, nor these rulers of men; and none of us will ever cease to exist. ",
      2: "Sanjaya said: At that time, seeing the sons of Dhritarashtra. The Blessed Lord replied, 2.11 ‘You grieve for those for whom no grief is due and yet you sound wise. But the wise grieve neither for the living nor the dead. 2.12 Indeed, there was never a time when I did not exist, nor you, nor these rulers of men; and none of us will ever cease to exist. "
    },
    2: {
      1: "Sanjaya said: Krishna spoke these words to Arjuna...",
      2: "The Blessed Lord said: Where does this cowardice come from, Arjuna?"
    }
  };

  function openVerse(verse) {
    selectedVerse = verse;
    verseContent = dummyVerses[chapterNumber]?.[verse] || `Verse ${verse} text not available.`;
  }

  function closeVerse() {
    selectedVerse = null;
    verseContent = "";
  }
</script>

<div class="chapter-page">
  <main>
    <div class="container">
      <div class="top-bar">
        <a href="/" class="back-link">
          <i class="fas fa-arrow-left"></i>
          <span>Back to Chapters</span>
        </a>
        <div class="verse-navigation">
          <button class="nav-btn">Whole Chapter</button>
          <button class="nav-btn active">Verse</button>
        </div>
      </div>

      <div class="chapter-header">
        <h1 class="chapter-title">Chapter {chapterNumber}</h1>
        <h2 class="chapter-subtitle">{currentChapter.title}</h2>
      </div>

      <div class="verses-grid">
        {#each Array.from({ length: currentChapter.totalVerses }, (_, i) => i + 1) as verse}
          <div class="verse-card" on:click={() => openVerse(verse)}>
            <div class="verse-content">
              <button class="play-button" aria-label="Play verse {verse}">
                <i class="fas fa-play"></i>
              </button>
              <span class="verse-number">{verse}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </main>

  {#if selectedVerse}
    <div class="verse-modal">
      <div class="modal-content">
        <button class="close-btn" on:click={closeVerse}>&times;</button>
        <h2>The Philosophy of Discernment</h2>
        <p>{verseContent}</p>
        <audio controls>
          <source src="/audio/ch{chapterNumber}_v{selectedVerse}.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    </div>
  {/if}
</div>

<style>
  .chapter-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
    background-color: #f9f6f1;
    padding: 2rem 0;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;
  }

  .back-link {
    color: #a94442;
    text-decoration: none;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: transform 0.3s ease;
  }

  .back-link:hover {
    transform: translateX(-4px);
  }

  .verse-navigation {
    display: flex;
    gap: 1rem;
  }

  .nav-btn {
    padding: 0.5rem 1.5rem;
    border: none;
    background: none;
    color: #666;
    cursor: pointer;
    font-weight: 500;
    position: relative;
  }

  .nav-btn.active {
    color: #a94442;
  }

  .nav-btn.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #a94442;
  }

  .chapter-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .chapter-title {
    color: #a94442;
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }

  .chapter-subtitle {
    color: #666;
    font-size: 1.2rem;
    font-weight: normal;
  }

  .verses-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 1.5rem;
  }

  /* === Scroll background for cards === */
  .verse-card {
    aspect-ratio: 1;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    background: url('/images/scroll-bg.png') center/contain no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .verse-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  .verse-content {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }

  .play-button {
    background: rgba(169, 68, 66, 0.9);
    border: none;
    color: white;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
    transition: background-color 0.3s ease;
  }

  .play-button:hover {
    background: #a94442;
  }

  .verse-number {
    color: #222;
    font-size: 1.2rem;
    font-weight: 700;
  }

  /* Modal styling */
  .verse-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal-content {
    background: #f4c89c;
    padding: 2rem;
    border-radius: 12px;
    max-width: 700px;
    width: 90%;
    position: relative;
  }

  .close-btn {
    position: absolute;
    top: 10px;
    right: 15px;
    background: none;
    border: none;
    font-size: 2rem;
    color: #333;
    cursor: pointer;
  }

  .modal-content h2 {
    text-align: center;
    margin-bottom: 1rem;
  }

  audio {
    width: 100%;
    margin-top: 1rem;
  }

  @media (max-width: 992px) {
    .verses-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  @media (max-width: 768px) {
    .verses-grid {
      grid-template-columns: repeat(3, 1fr);
    }
    .verse-navigation {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .verses-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .container {
      padding: 0 1rem;
    }
    .chapter-title {
      font-size: 1.5rem;
    }
  }
</style>
