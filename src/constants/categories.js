// src/constants/categories.js
export const CATEGORIES = [
  { id: 'food',          label: 'Food',          color: '#F0997B', icon: 'coffee'     },
  { id: 'transport',     label: 'Transport',      color: '#85B7EB', icon: 'navigation' },
  { id: 'shopping',      label: 'Shopping',       color: '#ED93B1', icon: 'shopping-bag'},
  { id: 'health',        label: 'Health',         color: '#5DCAA5', icon: 'heart'      },
  { id: 'bills',         label: 'Bills',          color: '#FAC775', icon: 'file-text'  },
  { id: 'entertainment', label: 'Fun',            color: '#AFA9EC', icon: 'music'      },
  { id: 'travel',        label: 'Travel',         color: '#97C459', icon: 'map-pin'    },
  { id: 'other',         label: 'Other',          color: '#B4B2A9', icon: 'more-horizontal'},
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
