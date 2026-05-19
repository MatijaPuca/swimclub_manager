<script lang="ts">
  // This runs on the client
  let mobileMenuOpen = false;
</script>

<main>
  <!-- Navbar -->
  <nav class="bg-white shadow-md px-4 py-3">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-xl font-bold text-blue-600">
        <a href="/">SwimClub Manager</a>
      </div>
      
      <!-- Desktop Nav -->
      <div class="hidden md:flex space-x-6">
        <a href="/schedule" class="text-gray-700 hover:text-blue-600">Schedule</a>
        <a href="/results" class="text-gray-700 hover:text-blue-600">Results</a>
        <a href="/register" class="text-gray-700 hover:text-blue-600">Register</a>
        <a href="/contact" class="text-gray-700 hover:text-blue-600">Contact</a>
        <a href="/login" class="text-gray-700 hover:text-blue-600">Login</a>
      </div>
      
      <!-- Mobile Menu Button -->
      <button class="md:hidden" on:click={() => mobileMenuOpen = !mobileMenuOpen}>
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>
    
    <!-- Mobile Menu -->
    {#if mobileMenuOpen}
      <div class="md:hidden mt-3 space-y-2">
        <a href="/schedule" class="block text-gray-700 hover:text-blue-600">Schedule</a>
        <a href="/results" class="block text-gray-700 hover:text-blue-600">Results</a>
        <a href="/register" class="block text-gray-700 hover:text-blue-600">Register</a>
        <a href="/contact" class="block text-gray-700 hover:text-blue-600">Contact</a>
        <a href="/login" class="block text-gray-700 hover:text-blue-600">Login</a>
      </div>
    {/if}
  </nav>
  
  <!-- IMPORTANT: This is required! Page content goes here -->
  <slot />
  
  <!-- Footer -->
  <footer class="bg-gray-800 text-white py-6 mt-12">
    <div class="container mx-auto px-4 text-center">
      <p>&copy; 2025 SwimClub Manager. All rights reserved.</p>
    </div>
  </footer>
</main>