<script lang="ts">
  export let data;
  const { users, scheduleCount } = data;
</script>

<div class="container mx-auto px-4 py-8">
  <div class="bg-green-100 border-l-4 border-green-500 p-4 mb-6">
    <p class="font-bold text-green-800">✅ Database Connection Successful!</p>
    <p class="text-green-700">Found {users.length} users and {scheduleCount} schedule entries.</p>
  </div>
  
  <h2 class="text-xl font-bold mb-2">Users in Database:</h2>
  <ul class="list-disc pl-5 mb-6">
    {#each users as user}
      <li><strong>{user.email}</strong> - Role: {user.role}</li>
    {/each}
  </ul>
  
  <p class="text-gray-500 text-sm">If you see this, your database is working correctly!</p>
</div>