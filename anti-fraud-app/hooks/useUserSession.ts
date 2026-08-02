"use client";

import { useEffect, useState } from 'react';

export function useUserSession() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // 1. 嘗試從 localStorage 讀取已存在的識別碼
    let currentUserId = localStorage.getItem('fraud_test_user_id');

    // 2. 如果沒有找到（代表是第一次進入），就自動生成一組並存起來
    if (!currentUserId) {
      currentUserId = crypto.randomUUID(); 
      localStorage.setItem('fraud_test_user_id', currentUserId);
      localStorage.setItem('fraud_test_progress', '0'); // 初始化遊玩進度
    }

    // 3. 更新狀態
    setUserId(currentUserId);
  }, []);

  return userId;
}