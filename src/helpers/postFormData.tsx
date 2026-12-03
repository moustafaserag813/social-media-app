export function buildPostFormData(params: {
  body?: string;
  imageFile?: File | null;
}): FormData {
  const formData = new FormData();

  if (params.body && params.body.trim() !== "") {
    formData.append("body", params.body.trim());
  }

  if (params.imageFile) {
    formData.append("image", params.imageFile);
  }

  return formData;
}