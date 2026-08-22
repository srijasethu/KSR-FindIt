import React, { createContext, useContext, useState } from 'react';
import { initialItems } from '../data/mockData';

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState(initialItems);
  const [savedItemIds, setSavedItemIds] = useState(['item-1', 'item-5']);
  const [claims, setClaims] = useState([
    { id: 'c1', itemId: 'item-1', status: 'Pending', date: '2026-08-22' }
  ]);

  // Add a new item report
  const addItemReport = (newItemData) => {
    const createdItem = {
      id: `item-${Date.now()}`,
      ...newItemData,
      status: 'Active',
      reportedBy: 'Srija Sethu (You)',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: newItemData.image || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
      matchScore: Math.floor(Math.random() * 30) + 65, // simulated match score
    };
    setItems((prev) => [createdItem, ...prev]);
    return createdItem;
  };

  // Mark an item as resolved
  const resolveItem = (itemId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, status: 'Resolved' } : item
      )
    );
  };

  // Toggle saving an item
  const toggleSaveItem = (itemId) => {
    setSavedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  // Submit a claim for an item
  const submitClaim = (itemId, claimDetails) => {
    const newClaim = {
      id: `claim-${Date.now()}`,
      itemId,
      ...claimDetails,
      status: 'Submitted',
      date: new Date().toISOString().split('T')[0],
    };
    setClaims((prev) => [newClaim, ...prev]);
    return newClaim;
  };

  return (
    <ItemContext.Provider
      value={{
        items,
        addItemReport,
        resolveItem,
        savedItemIds,
        toggleSaveItem,
        claims,
        submitClaim,
      }}
    >
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => useContext(ItemContext);
