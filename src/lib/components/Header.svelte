<script>
  import { assets } from '$app/paths';
  const navItems = [
    'ĀYURVEDA',
    'YOGASŪTRAS',
    'BHAGAVAD GĪTĀ',
    'UPANIṢADS',
    'SANSKRIT',
    'CONTACT US'
  ];
</script>

<header class="header">
  <div class="container header-content">
    <img src="{assets}/images/logo.png" alt="Bhagavad Gita Logo" class="logo" />
    <nav class="nav-menu">
      {#each navItems as item}
        <a href="#{item.toLowerCase()}" class="nav-link">
          {item}
        </a>
      {/each}
    </nav>
    <div class="search">
      <input type="search" placeholder="Search..." aria-label="Search" />
      <button type="button" class="search-icon" aria-label="Submit search">
        <i class="fas fa-search"></i>
      </button>
    </div>
  </div>
</header>

<style>
  .header {
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .logo {
    height: 48px;
    transition: transform 0.3s ease;
  }

  .logo:hover {
    transform: scale(1.05);
  }

  .nav-menu {
    display: flex;
    gap: 2rem;
  }

  .nav-link {
    text-decoration: none;
    color: #333;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s ease;
    position: relative;
    padding: 0.5rem 0;
  }

  .nav-link::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: #a94442;
    transition: width 0.3s ease;
  }

  .nav-link:hover {
    color: #a94442;
  }

  .nav-link:hover::after {
    width: 100%;
  }

  .search {
    position: relative;
    display: flex;
    align-items: center;
  }

  .search input {
    padding: 0.5rem 2.5rem 0.5rem 1rem;
    border-radius: 20px;
    border: 1px solid #ddd;
    outline: none;
    transition: all 0.3s ease;
    width: 200px;
  }

  .search input:focus {
    border-color: #a94442;
    box-shadow: 0 0 0 2px rgba(169, 68, 66, 0.1);
    width: 250px;
  }

  .search-icon {
    position: absolute;
    right: 10px;
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    transition: color 0.3s ease;
  }

  .search-icon:hover {
    color: #a94442;
  }

  @media (max-width: 968px) {
    .nav-menu {
      display: none;
    }
    
    .search input {
      width: 150px;
    }
  }
</style>