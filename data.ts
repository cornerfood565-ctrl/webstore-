export interface Rank {
  id: string;
  name: string;
  price: number;
  color: string;
  icon: string;
  perks: string[];
  popular?: boolean;
}

export interface Crate {
  id: string;
  name: string;
  price: number;
  color: string;
  icon: string;
  items: string[];
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface StoreItem {
  id: string;
  name: string;
  price: number;
  category: string;
  icon: string;
  description: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  icon: string;
}

export const ranks: Rank[] = [
  {
    id: 'vip',
    name: 'VIP',
    price: 4.99,
    color: 'from-green-500 to-green-700',
    icon: '⭐',
    perks: ['Colored name in chat', 'Access to /fly in lobby', '2x McMMO XP', 'VIP Kit (daily)', '5 Home slots', 'Pet system access'],
  },
  {
    id: 'vip-plus',
    name: 'VIP+',
    price: 9.99,
    color: 'from-green-400 to-emerald-600',
    icon: '🌟',
    perks: ['All VIP perks', '/nick command', '3x McMMO XP', 'VIP+ Kit (daily)', '10 Home slots', 'Particle effects', 'Priority queue'],
    popular: true,
  },
  {
    id: 'mvp',
    name: 'MVP',
    price: 19.99,
    color: 'from-red-500 to-red-700',
    icon: '💎',
    perks: ['All VIP+ perks', '/fly in survival', '5x McMMO XP', 'MVP Kit (daily)', '20 Home slots', 'Custom join message', 'World edit access', 'Monthly crate key'],
  },
  {
    id: 'mvp-plus',
    name: 'MVP+',
    price: 29.99,
    color: 'from-red-400 to-rose-600',
    icon: '👑',
    perks: ['All MVP perks', 'Creative mode access', '10x McMMO XP', 'MVP+ Kit (daily)', 'Unlimited homes', 'Custom prefix', 'Ban appeal priority', 'Weekly crate key', 'Private server access'],
  },
  {
    id: 'legend',
    name: 'LEGEND',
    price: 49.99,
    color: 'from-yellow-400 to-amber-600',
    icon: '🏆',
    perks: ['All MVP+ perks', 'Staff chat access', 'Custom gadgets', 'Legend Kit (daily)', 'Server event host', 'Exclusive cosmetics', 'Daily crate key', 'Priority support', 'Beta access'],
  },
];

export const crates: Crate[] = [
  {
    id: 'common-crate',
    name: 'Common Crate',
    price: 1.99,
    color: 'from-gray-400 to-gray-600',
    icon: '📦',
    items: ['Iron Sword', 'Iron Armor Set', '16 Golden Apples', '32 Diamonds', '64 Iron Ingots', 'Random Enchant Book'],
    rarity: 'Common',
  },
  {
    id: 'rare-crate',
    name: 'Rare Crate',
    price: 4.99,
    color: 'from-blue-400 to-blue-600',
    icon: '🎁',
    items: ['Diamond Sword (Sharp III)', 'Diamond Armor Set', '32 Golden Apples', 'Elytra', '3 Enchant Books', 'Rare Pet Egg'],
    rarity: 'Rare',
  },
  {
    id: 'epic-crate',
    name: 'Epic Crate',
    price: 9.99,
    color: 'from-purple-400 to-purple-600',
    icon: '🎊',
    items: ['Netherite Sword (Sharp V)', 'Netherite Armor Set', '64 Enchanted Golden Apples', 'Custom Weapon', 'Rare Mount', 'Epic Pet'],
    rarity: 'Epic',
  },
  {
    id: 'legendary-crate',
    name: 'Legendary Crate',
    price: 19.99,
    color: 'from-yellow-400 to-orange-500',
    icon: '🌈',
    items: ['Custom Legendary Weapon', 'Full Enchanted Netherite Set', 'Legendary Pet', 'Exclusive Trail', 'Special Title', '$50k In-game Money', 'Rank Upgrade Token'],
    rarity: 'Legendary',
  },
];

export const storeItems: StoreItem[] = [
  { id: 'key-common', name: 'Common Key x3', price: 2.99, category: 'Keys', icon: '🗝️', description: '3 Common Crate Keys' },
  { id: 'key-rare', name: 'Rare Key x3', price: 5.99, category: 'Keys', icon: '🔑', description: '3 Rare Crate Keys' },
  { id: 'key-epic', name: 'Epic Key x3', price: 11.99, category: 'Keys', icon: '🔐', description: '3 Epic Crate Keys' },
  { id: 'key-legendary', name: 'Legendary Key', price: 9.99, category: 'Keys', icon: '✨', description: '1 Legendary Crate Key' },
  { id: 'coins-1000', name: '1,000 Coins', price: 1.99, category: 'Currency', icon: '🪙', description: '1,000 in-game coins' },
  { id: 'coins-5000', name: '5,000 Coins', price: 7.99, category: 'Currency', icon: '💰', description: '5,000 in-game coins' },
  { id: 'coins-10000', name: '10,000 Coins', price: 14.99, category: 'Currency', icon: '💎', description: '10,000 in-game coins + 1,000 bonus' },
  { id: 'coins-50000', name: '50,000 Coins', price: 49.99, category: 'Currency', icon: '🏦', description: '50,000 in-game coins + 10,000 bonus' },
  { id: 'kit-warrior', name: 'Warrior Kit', price: 3.99, category: 'Kits', icon: '⚔️', description: 'Full diamond gear with enchants' },
  { id: 'kit-builder', name: 'Builder Kit', price: 2.99, category: 'Kits', icon: '🏗️', description: '1000 blocks of each type' },
  { id: 'kit-miner', name: 'Miner Kit', price: 3.49, category: 'Kits', icon: '⛏️', description: 'Eff V pickaxe + Fortune III' },
  { id: 'cmd-fly', name: '/fly Command', price: 5.99, category: 'Commands', icon: '🦅', description: 'Permanent /fly access' },
  { id: 'cmd-heal', name: '/heal Command', price: 2.99, category: 'Commands', icon: '❤️', description: 'Permanent /heal access' },
  { id: 'cmd-feed', name: '/feed Command', price: 1.99, category: 'Commands', icon: '🍖', description: 'Permanent /feed access' },
  { id: 'cmd-nick', name: '/nick Command', price: 3.99, category: 'Commands', icon: '📝', description: 'Change your nickname' },
  { id: 'cosmetic-trail', name: 'Particle Trail', price: 2.99, category: 'Cosmetics', icon: '✨', description: 'Custom particle trail' },
  { id: 'cosmetic-hat', name: 'Custom Hat', price: 1.99, category: 'Cosmetics', icon: '🎩', description: 'Wear any block as hat' },
  { id: 'cosmetic-pet', name: 'Pet Bundle', price: 6.99, category: 'Cosmetics', icon: '🐾', description: '5 unique pets to follow you' },
  { id: 'cosmetic-emote', name: 'Emote Pack', price: 3.99, category: 'Cosmetics', icon: '💃', description: '10 custom emotes' },
  { id: 'protection-1', name: 'Chunk Claim (5)', price: 2.99, category: 'Protection', icon: '🛡️', description: 'Claim 5 additional chunks' },
  { id: 'protection-2', name: 'Chunk Claim (20)', price: 8.99, category: 'Protection', icon: '🏰', description: 'Claim 20 additional chunks' },
];

export const serverStats = {
  players: 1247,
  maxPlayers: 5000,
  uptime: '99.9%',
  discord: 3456,
  totalSales: 15678,
};
