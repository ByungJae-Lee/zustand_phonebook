import { create } from 'zustand';

const usePhoneBookStore = create((set) => ({
  phoneBook: [],
  searchQuery: '', // [추가] 검색어 상태
  
  addContact: (name, phoneNumber) =>
    set((state) => ({
      phoneBook: [
        ...state.phoneBook,
        { id: Date.now(), name, phoneNumber },
      ],
    })),
    
  setSearchQuery: (query) => set({ searchQuery: query }), // [추가] 검색어 수정 함수
}));

export default usePhoneBookStore;