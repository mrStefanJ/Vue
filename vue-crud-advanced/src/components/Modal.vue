<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    @click.self="$emit('close')"
  >
    <div class="bg-white rounded-lg shadow-lg max-w-lg w-full p-6">
      <header class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold"><slot name="modalTitle" /></h2>
        <button @click="$emit('close')" class="text-gray-600 hover:text-gray-900">&times;</button>
      </header>
      <main>
        <slot />
      </main>
    </div>
  </div>
</template>
