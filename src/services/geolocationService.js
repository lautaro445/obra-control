/**
 * Geolocation Service
 * Uses Capacitor for native geolocation on mobile, falls back to browser API
 */

/**
 * Get current position
 * @returns {Promise<{lat: number, lng: number}>} Coordinates
 */
export const getCurrentPosition = async () => {
  try {
    // Try Capacitor first
    const { Geolocation } = await import("@capacitor/geolocation");
    const position = await Geolocation.getCurrentPosition();
    return {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
  } catch {
    // Fallback to browser API
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation not available"));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        reject,
        { enableHighAccuracy: true }
      );
    });
  }
};

/**
 * Watch position changes
 * @param {Function} callback - Called with new position
 * @returns {Promise<Function>} Stop watching function
 */
export const watchPosition = async (callback) => {
  try {
    const { Geolocation } = await import("@capacitor/geolocation");
    const watchId = await Geolocation.watchPosition(
      (position, err) => {
        if (err) {
          console.error("Watch error:", err);
          return;
        }
        callback({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      { enableHighAccuracy: true }
    );
    return () => Geolocation.clearWatch({ id: watchId });
  } catch {
    // Fallback to browser API
    const watchId = navigator.geolocation.watchPosition(
      (pos) => callback({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      console.error,
      { enableHighAccuracy: true }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }
};