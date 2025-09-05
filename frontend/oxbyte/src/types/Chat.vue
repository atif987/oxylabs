export interface Chat {
    id: string
    name: string
    lastMessage: string
    timestamp: string
    avatar: string
    type: "individual" | "group"
    isOnline?: boolean
    unreadCount?: number
    isFavorite?: boolean
    isActive?: boolean
  }
  
  export interface Message {
    id: string
    content: string
    sender: string
    timestamp: string
    type: "text" | "image" | "file" | "link"
    isOwn: boolean
    reactions?: string[] // Added reactions array
    hasLink?: boolean
    isEdited?: boolean
    linkPreview?: {
      title: string
      description: string
      image: string
      url: string
    }
  }
  
  export interface GroupMember {
    id: string
    name: string
    phone: string
    role: "admin" | "member"
    avatar: string
    isOnline: boolean
  }
  
  export interface MediaItem {
    id: string
    url: string
    type: "image" | "video" | "document" | "link"
    name?: string
    size?: string
    duration?: string
    date: string
  }
  