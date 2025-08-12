<template>
  <div class="max-w-4xl mx-auto p-4">
    <header class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Items List</h1>
      <button
        @click="openModal()"
        class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        + Add Item
      </button>
    </header>

    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-gray-100">
          <th class="border p-2 text-left">ID</th>
          <th class="border p-2 text-left">Name</th>
          <th class="border p-2 text-left">Description</th>
          <th class="border p-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in items"
          :key="item.id"
          class="hover:bg-gray-50"
          v-if="items.length > 0"
        >
          <td class="border p-2">{{ item.id }}</td>
          <td class="border p-2">{{ item.name }}</td>
          <td class="border p-2">{{ item.description }}</td>
          <td class="border p-2 space-x-2">
            <button
              @click="openModal(item)"
              class="text-blue-600 hover:underline"
            >
              Edit
            </button>
            <button
              @click="deleteItem(item.id)"
              class="text-red-600 hover:underline"
            >
              Delete
            </button>
          </td>
        </tr>
        <tr v-else>
          <td colspan="4" class="border p-4 text-center text-gray-500">
            List of items are empty
          </td>
        </tr>
      </tbody>
    </table>

    <Modal v-if="showModal" @close="closeModal">
      <template #modalTitle>{{ editItem ? "Edit Item" : "Add Item" }}</template>
      <ItemForm
        :initialData="editItem || {}"
        :loading="loading"
        @form-submit="saveItem"
        @cancel="closeModal"
      />
    </Modal>
  </div>
</template>

<script>
import api from "../api/axios";
import Modal from "@/components/Modal.vue";
import ItemForm from "@/components/ItemForm.vue";
import { toast } from "vue3-toastify";

export default {
  components: { Modal, ItemForm },
  data() {
    return {
      items: [],
      showModal: false,
      editItem: null,
      loading: false,
    };
  },
  created() {
    this.fetchItems();
  },
  methods: {
    async fetchItems() {
      const res = await api.get("/items");
      if (!res.error) {
        this.items = res;
      }
    },
    openModal(item = null) {
      this.editItem = item ? { ...item } : null;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.editItem = null;
    },
    async saveItem(data) {
      if (this.loading) return;
      this.loading = true;
      let res = this.editItem
        ? await api.put(`/items/${this.editItem.id}`, data)
        : await api.post("/items", data);
      console.log("saveItem: ",res);
      
      if (!res.error) {
        if (this.editItem) {
          toast.success("✅ Item update successfully!", { autoClose: 3000 });
        } else {
          toast.success("✅ Item saved successfully!", { autoClose: 3000 });
        }
        await this.fetchItems();
        this.closeModal();
      }
      this.loading = false;
    },
    async deleteItem(id) {
      const res = await api.delete(`/items/${id}`);
      if (!res.error) {
        toast.success(`🗑️ Item ${res.name} deleted successfully!`, { autoClose: 3000 });
        this.items = this.items.filter((i) => i.id !== id);
      }
    },
  },
};
</script>
