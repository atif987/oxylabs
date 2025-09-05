<!-- CardFlex.vue -->
<script setup>
import Button from '@/components/Button.vue'
defineProps({
  title:       String,
  description: String,
  actionText:  String,
})
defineEmits(['click'])
</script>

  <template>
    <article
      class="flex flex-col p-8 rounded-xl shadow-lg min-h-[280px] w-full bg-white dark:bg-gray-800"
    >
      <!-- top row: icon + title/subtitle -->
      <div class="flex items-start gap-6">
        <div
          class="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-200"
        >
          <slot name="icon" />
        </div>
  
        <div class="flex flex-col gap-4">
            <div class="title">
                <h2 class="font-bold text-lg dark:text-white">
                    {{ title }}
                </h2>
            </div>
            <div class="description">
                <p class="dark:text-white">
                    {{ description }}
                </p>
            </div>
            <div class="card-redirect-button self-end">
                <Button :label="actionText" type="submit" @click="$emit('click')" />
            </div>
        </div>
      </div>
    </article>
  </template>

  <style scoped>
    /* Additional styles if needed */
    .card-redirect-button {
        margin-top: 20px;
        align-self: flex-end;
        margin-top: auto;
    }

    .card-redirect-button button {
      background-color: #10b981; /* emerald-500 */
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      font-weight: 500;
      font-size: 18px;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
    }

    .card-redirect-button button:hover {
      background-color: #059669; /* emerald-600 */
      transform: translateY(-1px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }

    .card-redirect-button button:active {
      background-color: #047857; /* emerald-700 */
      transform: translateY(0);
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
    }

    .card-redirect-button button:focus {
      outline: none;
    }
  </style>