// src/utils/performance.js
import React from 'react';

// Debounce function for search inputs
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

// Throttle function for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Lazy loading helper
export const createLazyComponent = (importFunc) => {
  return React.lazy(() => 
    importFunc().catch(err => {
      console.error('Component loading failed:', err);
      return { default: () => <div>Error loading component</div> };
    })
  );
};

// Memory usage monitoring (development only)
export const logMemoryUsage = () => {
  if (process.env.NODE_ENV === 'development' && 'memory' in performance) {
    const memInfo = performance.memory;
    console.log('Memory Usage:', {
      used: Math.round(memInfo.usedJSHeapSize / 1024 / 1024) + ' MB',
      total: Math.round(memInfo.totalJSHeapSize / 1024 / 1024) + ' MB',
      limit: Math.round(memInfo.jsHeapSizeLimit / 1024 / 1024) + ' MB'
    });
  }
};

// Image optimization helper
export const optimizeImage = (src, width = 400, quality = 80) => {
  // For production, you might want to use a service like Cloudinary
  // For now, return original source
  return src;
};

// Cache management
export const CacheManager = {
  set: (key, data, ttl = 300000) => { // 5 minutes default
    const item = {
      data,
      timestamp: Date.now(),
      ttl
    };
    localStorage.setItem(`arogo_cache_${key}`, JSON.stringify(item));
  },
  
  get: (key) => {
    try {
      const item = JSON.parse(localStorage.getItem(`arogo_cache_${key}`));
      if (item && Date.now() - item.timestamp < item.ttl) {
        return item.data;
      }
      CacheManager.remove(key);
      return null;
    } catch {
      return null;
    }
  },
  
  remove: (key) => {
    localStorage.removeItem(`arogo_cache_${key}`);
  },
  
  clear: () => {
    Object.keys(localStorage)
      .filter(key => key.startsWith('arogo_cache_'))
      .forEach(key => localStorage.removeItem(key));
  }
};