import toast from 'react-hot-toast';

// Keep track of recent toast messages to prevent duplicates
const recentToasts = new Set<string>();

const clearToastFromSet = (message: string) => {
  setTimeout(() => {
    recentToasts.delete(message);
  }, 1000); // Clear after 1 second
};

export const showToast = {
  success: (message: string) => {
    if (!recentToasts.has(message)) {
      recentToasts.add(message);
      toast.success(message);
      clearToastFromSet(message);
    }
  },
  
  error: (message: string) => {
    if (!recentToasts.has(message)) {
      recentToasts.add(message);
      toast.error(message);
      clearToastFromSet(message);
    }
  },
  
  loading: (message: string) => {
    if (!recentToasts.has(message)) {
      recentToasts.add(message);
      const toastId = toast.loading(message);
      clearToastFromSet(message);
      return toastId;
    }
  }
};