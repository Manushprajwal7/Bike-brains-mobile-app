import { create } from "zustand";

export type ThemeMode = "system" | "light" | "dark";

export type MaintenanceItem = {
  id: string;
  date: number;
  title: string;
  cost?: number;
};

export type ReminderItem = {
  id: string;
  title: string;
  dueAt: number;
};

export type ModificationItem = {
  id: string;
  beforeUrl?: string;
  afterUrl?: string;
  note?: string;
};

export type DocumentItem = {
  id: string;
  type: "insurance" | "warranty" | "receipt" | "other";
  url: string;
  name?: string;
};

export type ValuationPoint = { date: number; value: number };

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year?: string;
  nickname?: string;
  imageUrl?: string;
  mileage?: number;
  specs?: { engine?: string; transmission?: string };
  maintenance?: MaintenanceItem[];
  reminders?: ReminderItem[];
  modifications?: ModificationItem[];
  documents?: DocumentItem[];
  valuation?: ValuationPoint[];
};

export type SavedSearch = {
  id: string;
  query: string;
  filters: Record<string, any>;
  notify: boolean;
};

export type Message = {
  id: string;
  convoId: string;
  from: string; // user id or name stub
  text?: string;
  mediaUrls?: string[];
  location?: { lat: number; lng: number };
  createdAt: number;
  status: "sending" | "sent" | "delivered" | "read" | "failed";
  reactions?: { [emoji: string]: string[] }; // emoji -> userIds
  scheduledFor?: number;
};

export type Conversation = {
  id: string;
  title: string;
  members: string[]; // user ids/names stub
  lastMessage?: string;
  unread: number;
  folder?: "Active" | "Completed" | "Services";
  archived?: boolean;
  starred?: boolean;
  expert?: boolean;
};

export type AppState = {
  // UI prefs
  themeMode: ThemeMode;
  textScale: number; // 1, 1.15, 1.3
  highContrast: boolean;

  // Notifications/social
  notifications: number;
  bookmarks: string[];
  likes: string[];

  // User
  user: {
    name: string;
    reputation: number;
    badges: string[];
    verification: { mechanic?: boolean; dealer?: boolean; expert?: boolean };
    followers: number;
    following: number;
    privateProfile: boolean;
    expertise: { category: string; progress: number }[];
    vehicles: Vehicle[];
    services?: {
      offerings: string[];
      availability: string; // e.g., 'Weekdays 6-9pm'
      pricing: { service: string; price: string }[];
      portfolio: string[]; // image URLs
      testimonials: { author: string; rating: number; text: string }[];
    };
    analytics?: {
      views: number;
      interactions: number;
      solved: number;
      earnings: number;
      popularTags: string[];
      heatmap: number[]; // 7*12 grid values 0..4
    };
  };

  // Search
  searchHistory: string[];
  savedSearches: SavedSearch[];

  // Messaging
  conversations: Conversation[];
  messages: Message[];
  typing: Record<string, boolean>; // convoId -> typing

  // Actions
  setThemeMode: (mode: ThemeMode) => void;
  setTextScale: (scale: number) => void;
  toggleHighContrast: () => void;
  setNotifications: (n: number) => void;
  toggleBookmark: (postId: string) => void;
  toggleLike: (postId: string) => void;
  addVehicle: (v: Vehicle) => void;
  removeVehicle: (id: string) => void;
  toggleProfilePrivacy: () => void;
  addMaintenance: (vehicleId: string, item: MaintenanceItem) => void;
  addReminder: (vehicleId: string, item: ReminderItem) => void;

  // Search actions
  addSearchHistory: (q: string) => void;
  clearSearchHistory: () => void;
  saveSearch: (s: Omit<SavedSearch, "id">) => void;
  removeSavedSearch: (id: string) => void;
  toggleSavedSearchNotify: (id: string) => void;

  // Messaging actions
  seedConversations: () => void;
  sendMessage: (
    convoId: string,
    msg: Omit<Message, "id" | "createdAt" | "status">
  ) => void;
  setTyping: (convoId: string, isTyping: boolean) => void;
  setMessageStatus: (messageId: string, status: Message["status"]) => void;
  toggleConversationStar: (convoId: string) => void;
  toggleConversationArchive: (convoId: string) => void;
  moveConversationToFolder: (
    convoId: string,
    folder: Conversation["folder"]
  ) => void;
  reactToMessage: (messageId: string, emoji: string, userId?: string) => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  themeMode: "system",
  textScale: 1,
  highContrast: false,
  notifications: 3,
  bookmarks: [],
  likes: [],
  user: {
    name: "Rider One",
    reputation: 1240,
    badges: ["Helpful", "Tuner", "Verified"],
    verification: { mechanic: true, expert: true },
    followers: 382,
    following: 145,
    privateProfile: false,
    expertise: [
      { category: "Engine", progress: 0.8 },
      { category: "Electrical", progress: 0.65 },
      { category: "Suspension", progress: 0.4 },
      { category: "Bodywork", progress: 0.3 },
    ],
    vehicles: [
      {
        id: "v-1",
        make: "Yamaha",
        model: "MT-07",
        year: "2021",
        imageUrl:
          "https://api.a0.dev/assets/image?text=Yamaha%20MT-07&aspect=16:9",
        mileage: 12450,
        specs: { engine: "689cc", transmission: "6-speed" },
        maintenance: [
          {
            id: "m-1",
            date: Date.now() - 1000 * 60 * 60 * 24 * 30,
            title: "Oil change",
            cost: 45,
          },
          {
            id: "m-2",
            date: Date.now() - 1000 * 60 * 60 * 24 * 90,
            title: "Brake pads front",
            cost: 60,
          },
        ],
        reminders: [
          {
            id: "r-1",
            title: "Chain lube",
            dueAt: Date.now() + 1000 * 60 * 60 * 24 * 14,
          },
        ],
        modifications: [
          {
            id: "mod-1",
            beforeUrl:
              "https://api.a0.dev/assets/image?text=Before%20Exhaust&aspect=16:9",
            afterUrl:
              "https://api.a0.dev/assets/image?text=After%20Exhaust&aspect=16:9",
            note: "Installed Akrapovič slip-on",
          },
        ],
        documents: [
          {
            id: "d-1",
            type: "insurance",
            url: "https://api.a0.dev/assets/image?text=Insurance%20Card&aspect=16:9",
            name: "Progressive 2025",
          },
          {
            id: "d-2",
            type: "warranty",
            url: "https://api.a0.dev/assets/image?text=Warranty&aspect=16:9",
            name: "Dealer warranty",
          },
        ],
        valuation: [
          { date: Date.now() - 1000 * 60 * 60 * 24 * 365, value: 7600 },
          { date: Date.now() - 1000 * 60 * 60 * 24 * 180, value: 7200 },
          { date: Date.now(), value: 7000 },
        ],
      },
      {
        id: "v-2",
        make: "Honda",
        model: "CBR600RR",
        year: "2015",
        imageUrl:
          "https://api.a0.dev/assets/image?text=Honda%20CBR600RR&aspect=16:9",
        mileage: 28600,
      },
    ],
    services: {
      offerings: ["Diagnostics", "Brake service", "Suspension tuning"],
      availability: "Weekdays 6-9pm",
      pricing: [
        { service: "Basic diagnostics", price: "$25" },
        { service: "Full inspection", price: "$80" },
      ],
      portfolio: [
        "https://api.a0.dev/assets/image?text=Cafe%20Racer%20Build&aspect=16:9",
        "https://api.a0.dev/assets/image?text=Suspension%20Tune&aspect=16:9",
      ],
      testimonials: [
        {
          author: "Alex M",
          rating: 5,
          text: "Quick and accurate diagnosis. Highly recommend!",
        },
      ],
    },
    analytics: {
      views: 12840,
      interactions: 3560,
      solved: 212,
      earnings: 540.25,
      popularTags: ["#brakes", "#oilchange", "#diagnostics"],
      heatmap: Array.from({ length: 84 }, () => Math.floor(Math.random() * 5)),
    },
  },
  searchHistory: ["brake squeak", "P0300 misfire", "oil leak MT-07"],
  savedSearches: [],

  // Messaging initial
  conversations: [],
  messages: [],
  typing: {},

  setThemeMode: (mode) => set({ themeMode: mode }),
  setTextScale: (scale) => set({ textScale: scale }),
  toggleHighContrast: () => set({ highContrast: !get().highContrast }),
  setNotifications: (n) => set({ notifications: n }),
  toggleBookmark: (postId) => {
    const cur = get().bookmarks;
    set({
      bookmarks: cur.includes(postId)
        ? cur.filter((id) => id !== postId)
        : [...cur, postId],
    });
  },
  toggleLike: (postId) => {
    const cur = get().likes;
    set({
      likes: cur.includes(postId)
        ? cur.filter((id) => id !== postId)
        : [...cur, postId],
    });
  },
  addVehicle: (v) =>
    set((s) => ({ user: { ...s.user, vehicles: [...s.user.vehicles, v] } })),
  removeVehicle: (id) =>
    set((s) => ({
      user: { ...s.user, vehicles: s.user.vehicles.filter((v) => v.id !== id) },
    })),
  toggleProfilePrivacy: () =>
    set((s) => ({
      user: { ...s.user, privateProfile: !s.user.privateProfile },
    })),
  addMaintenance: (vehicleId, item) =>
    set((s) => ({
      user: {
        ...s.user,
        vehicles: s.user.vehicles.map((v) =>
          v.id === vehicleId
            ? { ...v, maintenance: [...(v.maintenance || []), item] }
            : v
        ),
      },
    })),
  addReminder: (vehicleId, item) =>
    set((s) => ({
      user: {
        ...s.user,
        vehicles: s.user.vehicles.map((v) =>
          v.id === vehicleId
            ? { ...v, reminders: [...(v.reminders || []), item] }
            : v
        ),
      },
    })),

  addSearchHistory: (q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const current = get().searchHistory;
    const next = [
      trimmed,
      ...current.filter((x) => x.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 20);
    set({ searchHistory: next });
  },
  clearSearchHistory: () => set({ searchHistory: [] }),
  saveSearch: ({ query, filters, notify }) => {
    const id = `ss-${Date.now()}`;
    const current = get().savedSearches;
    set({ savedSearches: [...current, { id, query, filters, notify }] });
  },
  removeSavedSearch: (id) =>
    set({ savedSearches: get().savedSearches.filter((s) => s.id !== id) }),
  toggleSavedSearchNotify: (id) =>
    set({
      savedSearches: get().savedSearches.map((s) =>
        s.id === id ? { ...s, notify: !s.notify } : s
      ),
    }),

  // Messaging actions
  seedConversations: () => {
    const convos: Conversation[] = [
      {
        id: "c1",
        title: "Alex (Mechanic)",
        members: ["Alex", "You"],
        unread: 2,
        lastMessage: "Send me the video of the noise",
        folder: "Active",
        expert: true,
      },
      {
        id: "c2",
        title: "Project Cafe Racer",
        members: ["You", "Nina", "Luis"],
        unread: 0,
        lastMessage: "Thanks for the help!",
        folder: "Completed",
      },
      {
        id: "c3",
        title: "Brake supplier",
        members: ["You", "PartsCo"],
        unread: 1,
        lastMessage: "ETA next Tuesday",
        folder: "Services",
      },
    ];
    const msgs: Message[] = [
      {
        id: "m1",
        convoId: "c1",
        from: "Alex",
        text: "Send me the video of the noise",
        createdAt: Date.now() - 60000,
        status: "read",
      },
      {
        id: "m2",
        convoId: "c1",
        from: "You",
        text: "Ok, one sec",
        createdAt: Date.now() - 30000,
        status: "delivered",
      },
      {
        id: "m3",
        convoId: "c2",
        from: "Nina",
        text: "Thanks for the help!",
        createdAt: Date.now() - 500000,
        status: "read",
      },
    ];
    set({ conversations: convos, messages: msgs });
  },
  sendMessage: (convoId, msg) => {
    const id = `m-${Date.now()}`;
    const createdAt = Date.now();
    const newMsg: Message = {
      id,
      convoId,
      createdAt,
      status: "sending",
      ...msg,
    } as Message;
    set({ messages: [...get().messages, newMsg] });
    // Simulate send
    setTimeout(() => {
      const ok = true;
      set({
        messages: get().messages.map((m) =>
          m.id === id ? { ...m, status: ok ? "sent" : "failed" } : m
        ),
        conversations: get().conversations.map((c) =>
          c.id === convoId
            ? {
                ...c,
                lastMessage: newMsg.text || "Attachment",
                unread: c.unread,
              }
            : c
        ),
      });
      // Auto-upgrade to delivered/read after a moment for demo
      setTimeout(() => {
        set({
          messages: get().messages.map((m) =>
            m.id === id ? { ...m, status: "delivered" } : m
          ),
        });
        setTimeout(
          () =>
            set({
              messages: get().messages.map((m) =>
                m.id === id ? { ...m, status: "read" } : m
              ),
            }),
          600
        );
      }, 500);
    }, 400);
  },
  setTyping: (convoId, isTyping) =>
    set({ typing: { ...get().typing, [convoId]: isTyping } }),
  setMessageStatus: (messageId, status) =>
    set({
      messages: get().messages.map((m) =>
        m.id === messageId ? { ...m, status } : m
      ),
    }),
  toggleConversationStar: (convoId) =>
    set({
      conversations: get().conversations.map((c) =>
        c.id === convoId ? { ...c, starred: !c.starred } : c
      ),
    }),
  toggleConversationArchive: (convoId) =>
    set({
      conversations: get().conversations.map((c) =>
        c.id === convoId ? { ...c, archived: !c.archived } : c
      ),
    }),
  moveConversationToFolder: (convoId, folder) =>
    set({
      conversations: get().conversations.map((c) =>
        c.id === convoId ? { ...c, folder } : c
      ),
    }),
  reactToMessage: (messageId, emoji, userId = "You") => {
    set({
      messages: get().messages.map((m) => {
        if (m.id !== messageId) return m;
        const reactions = { ...(m.reactions || {}) };
        const cur = new Set(reactions[emoji] || []);
        if (cur.has(userId)) cur.delete(userId);
        else cur.add(userId);
        reactions[emoji] = Array.from(cur);
        return { ...m, reactions };
      }),
    });
  },
}));
