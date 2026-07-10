import axios from 'axios';
import type { GalleryRequestType, GalleryResponseType } from './type';
import { url } from '@/lib/constant';

export const listGallery = async ({ limit, page }: GalleryRequestType) => {
  try {
    const { data } = await axios.get<GalleryResponseType>(
      `${url}/api/gallery?page=${page}&limit=${limit}`,
    );
    return data;
  } catch (error) {
    console.error('Error fetching gallery:', error);
    throw error;
  }
};
