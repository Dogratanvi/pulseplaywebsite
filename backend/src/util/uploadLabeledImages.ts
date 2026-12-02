import { FaceModel } from "../models/Face.js";

async function uploadLabeledImages(images: any, label: any, id: any) {
  try {
    const canvasModule: any = await import("canvas" as any);
    const faceapi: any = await import("face-api.js" as any);
    const { Canvas, Image } = canvasModule;
    faceapi.env.monkeyPatch({ Canvas, Image });

    const descriptions = [];
    for (let i = 0; i < images.length; i++) {
      const img = await canvasModule.loadImage(images[i]);
      const counter = (i / images.length) * 100;
      console.log(`Progress = ${counter}%`);
      const detections = await faceapi
        .detectSingleFace(img)
        .withFaceLandmarks()
        .withFaceDescriptor();
      descriptions.push(detections.descriptor);
    }

    const createFace = new FaceModel({
      label: label,
      descriptions: descriptions,
      userID: id,
    });

    await createFace.save();
    return true;
  } catch (error) {
    console.log("uploadLabeledImages error:", error);
    return error;
  }
}

export default uploadLabeledImages;

