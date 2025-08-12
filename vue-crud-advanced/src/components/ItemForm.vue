<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div>
      <label class="block font-medium mb-1" for="name">Name</label>
      <input
        v-model="form.name"
        @input="clearError('name')"
        id="name"
        type="text"
        class="w-full border rounded p-2"
      />
      <p v-if="formErrors.name" class="text-red-500 text-sm mt-1">
        {{ formErrors.name }}
      </p>
    </div>

    <div>
      <label class="block font-medium mb-1" for="description"
        >Description</label
      >
      <textarea
        v-model="form.description"
        @input="clearError('description')"
        id="description"
        rows="3"
        class="w-full border rounded p-2"
      ></textarea>
      <p v-if="formErrors.description" class="text-red-500 text-sm mt-1">
        {{ formErrors.description }}
      </p>
    </div>

    <div class="flex justify-end space-x-2">
      <button
        type="button"
        @click="$emit('cancel')"
        class="px-4 py-2 border rounded hover:bg-gray-100"
        :disabled="isSubmitting || loading"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        :disabled="loading || isSubmitting"
      >
        {{ loading || isSubmitting ? "Saving..." : "Save" }}
      </button>
    </div>
  </form>
</template>

<script>
export default {
  props: {
    initialData: {
      type: Object,
      default: () => ({ name: "", description: "" }),
    },
    loading: Boolean,
  },
  data() {
    return {
      form: { ...this.initialData },
      formErrors: {},
      isSubmitting: false,
    };
  },
  methods: {
    clearError(field) {
      if (this.formErrors[field]) this.formErrors[field] = undefined;
    },
    validate() {
      const errors = {};
      const name = (this.form.name || "").trim();
      const description = (this.form.description || "").trim();

      if (!name) {
        errors.name = "Name is required.";
      }
      if (!description) {
        errors.description = "Description is required.";
      }

      this.formErrors = errors;
      return Object.keys(errors).length === 0;
    },
    async handleSubmit() {
      if (this.isSubmitting) return;
      if (!this.validate()) return;

      this.isSubmitting = true;
      this.$emit("form-submit", { ...this.form });
    },
  },
  watch: {
    loading(newVal) {
      if (!newVal) this.isSubmitting = false;
    },
    initialData(newVal) {
      const cleanData = { ...newVal };
      delete cleanData.id;
      this.form = {
        name: cleanData.name ?? "",
        description: cleanData.description ?? "",
      };
      this.formErrors = {};
      this.isSubmitting = false;
    },
  },
};
</script>
