<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <router-link
              to="/"
              class="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div
                class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm"
              >
                <Plane class="w-5 h-5 text-white" />
              </div>
              <h1 class="text-xl font-bold text-gray-900">Travel Orders</h1>
            </router-link>
          </div>
          <div class="flex items-center space-x-4">
            <NotificationBell />
            <UserDropdown />
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>

    <GlobalConfirmModal />
    <ToastNotification
      v-for="toast in toasts"
      :key="toast.id"
      :show="toast.show"
      :type="toast.type"
      :title="toast.title"
      :message="toast.message"
      :duration="toast.duration"
      @close="removeToast(toast.id)"
    />
  </div>
</template>

<script setup>
import { useToast } from "../composables/useToast";
import NotificationBell from "./NotificationBell.vue";
import UserDropdown from "./UserDropdown.vue";
import GlobalConfirmModal from "./GlobalConfirmModal.vue";
import ToastNotification from "./ToastNotification.vue";
import { Plane } from "lucide-vue-next";

const { toasts, removeToast } = useToast();
</script>
