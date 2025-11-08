import { create } from 'zustand';

export type ArkPreviewState = {
  arkId: string;
  title: string;
  preview: string;
};

export type UserProfile = {
  profileId?: string;
  profileSummary?: {
    type?: string;
    strengths?: string[];
    growthAreas?: string[];
  };
  arkPreview?: ArkPreviewState[];
  [key: string]: unknown;
};

export type UserState = {
  id?: string;
  profile?: UserProfile;
  setProfile: (profile: UserProfile) => void;
};

export const useUser = create<UserState>((set) => ({
  id: undefined,
  profile: undefined,
  setProfile: (profile) => set({ profile }),
}));

export default useUser;
