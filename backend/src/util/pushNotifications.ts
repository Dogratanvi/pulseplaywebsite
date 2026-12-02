const pushNotification = (title: any, message: any) => {
  try {
    console.log("Push notification queued:", { title, message });
  } catch (error) {
    console.warn(error);
  }
};

export { pushNotification };

