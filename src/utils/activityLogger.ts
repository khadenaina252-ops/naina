import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";

export const logActivity = async (
  deviceId: string,
  deviceName: string,
  status: boolean,
) => {
  try {
    await addDoc(collection(db, "activityLogs"), {
      deviceId,
      deviceName,
      status,
      action: status ? "ON" : "OFF",
      timestamp: serverTimestamp(),
    });

    console.log("Activity logged:", deviceName, status ? "ON" : "OFF");
  } catch (error) {
    console.log("Activity logging error:", error);
  }
};
