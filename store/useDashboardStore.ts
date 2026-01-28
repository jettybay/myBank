import { create } from 'zustand';

interface DashboardState {
  // State
  balance: number;
  walletBalance: number;
  totalFunds: number;
  isLoading: boolean;
  isRefreshing: boolean;
  isBalanceVisible: boolean;
  
  // Actions
  refresh: () => Promise<void>;
  updateBalances: (data: Partial<DashboardState>) => void;
  toggleBalanceVisibility: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  balance: 100000,
  walletBalance: 10000,
  totalFunds: 400000,
  isLoading: false,
  isRefreshing: false,
  isBalanceVisible: true,

  refresh: async () => {
    set({ isRefreshing: true });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Update with new data
      set({
        balance: 100000 + Math.floor(Math.random() * 10000),
        walletBalance: 10000 + Math.floor(Math.random() * 1000),
        totalFunds: 400000 + Math.floor(Math.random() * 20000),
      });
    } finally {
      set({ isRefreshing: false });
    }
  },

  updateBalances: (data: Partial<DashboardState>) => {
    set((state) => ({ ...state, ...data }));
  },

  toggleBalanceVisibility: () => {
    set((state) => ({ isBalanceVisible: !state.isBalanceVisible }));
  },
}));

