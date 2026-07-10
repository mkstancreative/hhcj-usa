import axios from 'axios';
import type { EventRequestType, EventResponseType } from './types';
import { API_BASE_URL } from '@/lib/constant';

export const listEvents = async ({ limit, page }: EventRequestType) => {
  try {
    const { data } = await axios.get<EventResponseType>(
      `${API_BASE_URL}/events?page=${page}&limit=${limit}`,
    );
    return data;
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};
