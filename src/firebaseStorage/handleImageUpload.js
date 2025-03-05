import { v4 } from 'uuid';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { imageDb } from './config'

export const handleImageUpload = async (file) => {
    try {
      const imageRef = ref(imageDb, `goymarey/${v4()}`);
      const response = await uploadBytes(imageRef, file);
      
      const urlResponse = getDownloadURL(response.ref).then(async (url) => url )
      return urlResponse;
      
    } catch (error) {
      alert("Error Uploading File", error);
    }
  };