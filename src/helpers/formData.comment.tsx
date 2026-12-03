export function buildCommentFormData(params: {
  content?: string;
  imageFile?: File | null;
}): FormData {
  const formData = new FormData();

  if (params.content && params.content.trim() !== "") {
    formData.append("content", params.content.trim());
  }

  if (params.imageFile) {
    formData.append("image", params.imageFile);
  }

  return formData;
}