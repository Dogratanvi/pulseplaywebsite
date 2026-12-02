import { FaceModel } from "../models/Face.js";

async function getDescriptorsFromDB(image: any) {
  const canvasModule: any = await import("canvas" as any);
  const faceapi: any = await import("face-api.js" as any);
  const { Canvas, Image } = canvasModule;
  faceapi.env.monkeyPatch({ Canvas, Image });

  const faces: any[] = await FaceModel.find();
  for (let i = 0; i < faces.length; i++) {
    for (let j = 0; j < faces[i].descriptions.length; j++) {
      faces[i].descriptions[j] = new Float32Array(
        Object.values(faces[i].descriptions[j])
      );
    }
    faces[i] = new faceapi.LabeledFaceDescriptors(
      faces[i].label,
      faces[i].descriptions
    );
  }

  const faceMatcher = new faceapi.FaceMatcher(faces, 0.6);
  const img = await canvasModule.loadImage(image);
  const temp = faceapi.createCanvasFromMedia(img);
  const displaySize = { width: img.width, height: img.height };
  faceapi.matchDimensions(temp, displaySize);

  const detections = await faceapi
    .detectAllFaces(img)
    .withFaceLandmarks()
    .withFaceDescriptors();
  const resizedDetections = faceapi.resizeResults(detections, displaySize);
  const results = resizedDetections.map((d: any) =>
    faceMatcher.findBestMatch(d.descriptor)
  );
  return results;
}

export default getDescriptorsFromDB;

