
import { useToast } from "react-native-toast-notifications";

type ToastType =
  | "normal"
  | "success"
  | "warning"
  | "danger"
  | "custom";

type ToastPlacement = "top" | "bottom" | "center";

const useToastShow = () => {
  const toast = useToast();

  const showToast = (
    message: string,
    type: ToastType = "normal",
    placement: ToastPlacement = "bottom"
  ) => {
    toast.show(message, {
      type,
      placement,
      duration: 4000,
      animationType: "slide-in",
    });
  };

  return showToast;
};

export default useToastShow;
