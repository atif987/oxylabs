<template>
  <div class="absolute bottom-16 left-4 z-50 bg-white rounded-lg shadow-2xl border border-gray-200 w-80 h-96">
    <!-- Header with category tabs -->
    <div class="border-b border-gray-200">
      <div class="flex overflow-x-auto scrollbar-hide px-2 py-2">
        <button
          v-for="(icon, key) in categoryIcons"
          :key="key"
          :class="`min-w-[40px] h-10 p-2 mx-1 rounded transition-colors ${
            activeCategory === key ? 'bg-green-100 text-green-600' : 'text-gray-600 hover:bg-gray-100'
          }`"
          @click="activeCategory = key"
        >
          <span class="text-lg">{{ icon }}</span>
        </button>
      </div>
    </div>

    <!-- Search bar -->
    <div class="p-3 border-b border-gray-200">
      <div class="relative">
        <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search emoji"
          class="pl-10 bg-gray-50 border-gray-200 focus:border-green-500 focus:ring-green-500 text-sm w-full px-3 py-2 border rounded-md"
        />
      </div>
    </div>

    <!-- Emoji grid -->
    <div class="flex-1 overflow-y-auto p-2" ref="scrollRef">
      <div v-if="searchQuery">
        <!-- Search results -->
        <div>
          <div class="text-xs font-medium text-gray-500 mb-2 px-2">Search Results</div>
          <div class="grid grid-cols-8 gap-1">
            <button
              v-for="(emoji, index) in filteredEmojis"
              :key="index"
              class="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 rounded transition-colors"
              @click="handleEmojiClick(emoji)"
            >
              {{ emoji }}
            </button>
          </div>
        </div>
      </div>
      <div v-else>
        <!-- Category emojis -->
        <div>
          <div class="text-xs font-medium text-gray-500 mb-2 px-2">
            {{ emojiCategories[activeCategory]?.name }}
          </div>
          <div class="grid grid-cols-8 gap-1">
            <button
              v-for="(emoji, index) in emojiCategories[activeCategory]?.emojis"
              :key="index"
              class="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 rounded transition-colors"
              @click="handleEmojiClick(emoji)"
            >
              {{ emoji }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom tabs -->
    <div class="border-t border-gray-200 p-2">
      <div class="flex justify-center gap-4">
        <button class="text-gray-600 hover:bg-gray-100 p-2 rounded transition-colors">
          <span class="text-lg">😀</span>
        </button>
        <button class="text-gray-600 hover:bg-gray-100 p-2 rounded transition-colors">
          <span class="text-sm font-medium">GIF</span>
        </button>
        <button class="text-gray-600 hover:bg-gray-100 p-2 rounded transition-colors">
          <span class="text-lg">📷</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

// Props
const props = defineProps({
  onEmojiClick: {
    type: Function,
    required: true
  },
  onClose: {
    type: Function,
    required: true
  }
})

// Emoji categories data
const emojiCategories = {
  recent: {
    name: 'Recent',
    icon: '🕒',
    emojis: ['😂', '👍', '👏', '✍️', '🔵', '✅', '😃', '😘', '🤢', '🍎']
  },
  smileys: {
    name: 'Smileys & People',
    icon: '😀',
    emojis: [
      '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃',
      '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '☺️', '😚',
      '😙', '🥲', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭',
      '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄',
      '😬', '🤥', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢',
      '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '🥸',
      '😎', '🤓', '🧐', '😕', '😟', '🙁', '☹️', '😮', '😯', '😲',
      '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱',
      '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠',
      '🤬', '😈', '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻',
      '👽', '👾', '🤖', '😺', '😸', '😹', '😻', '😼', '😽', '🙀',
      '😿', '😾'
    ]
  },
  animals: {
    name: 'Animals & Nature',
    icon: '🐶',
    emojis: [
      '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯',
      '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒',
      '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇',
      '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜',
      '🦟', '🦗', '🕷️', '🕸️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕'
    ]
  },
  food: {
    name: 'Food & Drink',
    icon: '🍎',
    emojis: [
      '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈',
      '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦',
      '🥬', '🥒', '🌶️', '🫑', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔',
      '🍠', '🥐', '🥖', '🫓', '🥨', '🥯', '🍞', '🧀', '🥚', '🍳',
      '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔'
    ]
  },
  activities: {
    name: 'Activities',
    icon: '⚽',
    emojis: [
      '⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱',
      '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳',
      '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛼', '🛷',
      '⛸️', '🥌', '🎿', '⛷️', '🏂', '🪂', '🏋️', '🤼', '🤸', '⛹️'
    ]
  },
  travel: {
    name: 'Travel & Places',
    icon: '🚗',
    emojis: [
      '🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐',
      '🛻', '🚚', '🚛', '🚜', '🏍️', '🛵', '🚲', '🛴', '🛺', '🚨',
      '🚔', '🚍', '🚘', '🚖', '🚡', '🚠', '🚟', '🚃', '🚋', '🚞',
      '🚝', '🚄', '🚅', '🚈', '🚂', '🚆', '🚇', '🚊', '🚉', '✈️'
    ]
  },
  objects: {
    name: 'Objects',
    icon: '💡',
    emojis: [
      '💡', '🔦', '🏮', '🪔', '📱', '💻', '🖥️', '🖨️', '⌨️', '🖱️',
      '🖲️', '💽', '💾', '💿', '📀', '🧮', '🎥', '🎞️', '📽️', '🎬',
      '📺', '📻', '🎙️', '🎚️', '🎛️', '🧭', '⏱️', '⏲️', '⏰', '🕰️',
      '⌛', '⏳', '📡', '🔋', '🔌', '💡', '🔦', '🕯️', '🪔', '🧯'
    ]
  },
  symbols: {
    name: 'Symbols',
    icon: '❤️',
    emojis: [
      '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔',
      '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️',
      '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐',
      '⛎', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐'
    ]
  },
  flags: {
    name: 'Flags',
    icon: '🏁',
    emojis: [
      '🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏳️‍⚧️', '🏴‍☠️', '🇦🇫', '🇦🇽',
      '🇦🇱', '🇩🇿', '🇦🇸', '🇦🇩', '🇦🇴', '🇦🇮', '🇦🇶', '🇦🇬', '🇦🇷', '🇦🇲',
      '🇦🇼', '🇦🇺', '🇦🇹', '🇦🇿', '🇧🇸', '🇧🇭', '🇧🇩', '🇧🇧', '🇧🇾', '🇧🇪',
      '🇧🇿', '🇧🇯', '🇧🇲', '🇧🇹', '🇧🇴', '🇧🇦', '🇧🇼', '🇧🇷', '🇮🇴', '🇻🇬'
    ]
  }
}

// Reactive data
const activeCategory = ref('recent')
const searchQuery = ref('')
const filteredEmojis = ref([])
const scrollRef = ref(null)

// Category icons mapping
const categoryIcons = {
  recent: '🕒',
  smileys: '😀',
  animals: '🐶',
  food: '🍎',
  activities: '⚽',
  travel: '🚗',
  objects: '💡',
  symbols: '❤️',
  flags: '🏁'
}

// Watch for search query changes
watch(searchQuery, (newQuery) => {
  if (newQuery) {
    // Simple search - in a real app, you'd want more sophisticated emoji search
    const allEmojis = Object.values(emojiCategories).flatMap((cat) => cat.emojis)
    filteredEmojis.value = allEmojis.slice(0, 50) // Limit results
  } else {
    filteredEmojis.value = []
  }
})

// Methods
const handleEmojiClick = (emoji) => {
  props.onEmojiClick(emoji)
  // Add to recent emojis (in a real app, you'd persist this)
  if (!emojiCategories.recent.emojis.includes(emoji)) {
    emojiCategories.recent.emojis.unshift(emoji)
    emojiCategories.recent.emojis = emojiCategories.recent.emojis.slice(0, 20)
  }
}
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
