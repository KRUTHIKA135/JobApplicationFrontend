import api from './api';

function getLoggedInUserId() {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const user = JSON.parse(raw);
    return user?.id ?? null;
  } catch (_) {
    return null;
  }
}

async function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const resumeService = {
  async upload(file) {
    const seekerId = getLoggedInUserId();
    if (!seekerId) throw new Error('No user is logged in');
    const dataUrl = await fileToDataUrl(file);
    const payload = { seekerId, fileUrl: dataUrl };
    const { data } = await api.post('/resumes', payload);
    return data;
  },

  async listForCurrentUser() {
    const seekerId = getLoggedInUserId();
    if (!seekerId) throw new Error('No user is logged in');
    const { data } = await api.get(`/resumes/seeker/${seekerId}`);
    return data;
  },

  async delete(resumeId) {
    await api.delete(`/resumes/${resumeId}`);
    return true;
  }
};

export default resumeService;

