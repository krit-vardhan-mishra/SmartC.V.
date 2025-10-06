export const dragDropUtils = {
  // Reorder array items
  reorderArray: (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  },

  // Check if device supports touch
  isTouchDevice: () => {
    return 'ontouchstart' in window || 
           navigator.maxTouchPoints > 0 || 
           navigator.msMaxTouchPoints > 0;
  },

  // Check if device is mobile
  isMobile: () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.innerWidth < 768;
  },

  // Get optimal drag threshold based on device
  getDragThreshold: () => {
    const isMobile = dragDropUtils.isMobile();
    const isTouch = dragDropUtils.isTouchDevice();
    
    if (isMobile && isTouch) {
      return 15; // Larger threshold for mobile
    } else if (isTouch) {
      return 12; // Medium threshold for tablets
    }
    return 8; // Smaller threshold for mouse
  },

  // Calculate distance between two points
  getDistance: (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  },

  // Get element center coordinates
  getElementCenter: (element) => {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  },

  // Check if point is inside element
  isPointInElement: (x, y, element) => {
    const rect = element.getBoundingClientRect();
    return x >= rect.left && 
           x <= rect.right && 
           y >= rect.top && 
           y <= rect.bottom;
  },

  // Get scroll parent of element
  getScrollParent: (element) => {
    if (!element) return document.body;

    const { overflow, overflowY } = getComputedStyle(element);
    if (/(auto|scroll)/.test(overflow + overflowY)) {
      return element;
    }

    return dragDropUtils.getScrollParent(element.parentElement);
  },

  // Smooth scroll element into view
  scrollIntoView: (element, options = {}) => {
    if (!element) return;

    const defaultOptions = {
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest'
    };

    element.scrollIntoView({ ...defaultOptions, ...options });
  },

  // Debounce function for performance
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for performance
  throttle: (func, limit) => {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Generate unique ID
  generateId: () => {
    return `drag-drop-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },

  // Animate element movement
  animateMove: (element, fromRect, toRect, duration = 300) => {
    const deltaX = fromRect.left - toRect.left;
    const deltaY = fromRect.top - toRect.top;

    element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    element.style.transition = 'none';

    requestAnimationFrame(() => {
      element.style.transition = `transform ${duration}ms ease-out`;
      element.style.transform = 'translate(0, 0)';
    });

    // Clean up after animation
    setTimeout(() => {
      element.style.transition = '';
      element.style.transform = '';
    }, duration);
  },

  // Get optimal insertion point
  getInsertionPoint: (mouseY, elements) => {
    let insertionIndex = elements.length;

    for (let i = 0; i < elements.length; i++) {
      const rect = elements[i].getBoundingClientRect();
      const elementMiddle = rect.top + rect.height / 2;

      if (mouseY < elementMiddle) {
        insertionIndex = i;
        break;
      }
    }

    return insertionIndex;
  },

  // Validate drag operation
  isValidDrop: (fromIndex, toIndex, maxIndex) => {
    return fromIndex !== toIndex && 
           fromIndex >= 0 && 
           fromIndex <= maxIndex && 
           toIndex >= 0 && 
           toIndex <= maxIndex;
  },

  // Get accessibility announcement
  getAccessibilityAnnouncement: (action, item, position, total) => {
    const announcements = {
      start: `Started dragging ${item}`,
      move: `${item} moved to position ${position} of ${total}`,
      end: `Finished dragging ${item}`,
      drop: `${item} dropped at position ${position} of ${total}`,
      cancel: 'Drag operation cancelled',
      invalid: 'Invalid drop location'
    };

    return announcements[action] || '';
  },

  // Focus management utilities
  focusManagement: {
    // Get next focusable element
    getNextFocusable: (current, elements) => {
      const currentIndex = Array.from(elements).indexOf(current);
      const nextIndex = (currentIndex + 1) % elements.length;
      return elements[nextIndex];
    },

    // Get previous focusable element  
    getPreviousFocusable: (current, elements) => {
      const currentIndex = Array.from(elements).indexOf(current);
      const prevIndex = currentIndex === 0 ? elements.length - 1 : currentIndex - 1;
      return elements[prevIndex];
    },

    // Trap focus within container
    trapFocus: (container) => {
      const focusableElements = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const handleTabKey = (e) => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      };

      container.addEventListener('keydown', handleTabKey);
      
      // Return cleanup function
      return () => container.removeEventListener('keydown', handleTabKey);
    }
  }
};
