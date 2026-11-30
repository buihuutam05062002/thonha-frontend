import { useContext } from "react";
import { RequestNotificationContext } from "./requestNotificationStore";

export const useRequestNotification = () => useContext(RequestNotificationContext);
