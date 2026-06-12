// Toast notifications are handled by react-hot-toast.
// Custom toast component for consistent styling.

import toast from 'react-hot-toast';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export function showSuccess(message) {
  toast.success(message, {
    icon: <CheckCircle size={16} className="text-gpt-green" />,
  });
}

export function showError(message) {
  toast.error(message, {
    icon: <AlertCircle size={16} className="text-red-400" />,
  });
}

export function showInfo(message) {
  toast(message, {
    icon: <Info size={16} className="text-blue-400" />,
  });
}
